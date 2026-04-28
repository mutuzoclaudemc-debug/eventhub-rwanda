const { prisma } = require("../config/db");
const slugify    = require("../utils/slugify");

const getPublicEvents = async ({ page = 1, limit = 12, category, search, sort = "date" } = {}) => {
  const skip  = (page - 1) * limit;
  const where = {
    status: "PUBLISHED",
    ...(category && category !== "All" && { category }),
    ...(search && {
      OR: [
        { title:       { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
        { venue:       { contains: search, mode: "insensitive" } },
      ]
    })
  };

  const orderBy = sort === "popular"
    ? [{ soldCount: "desc" }]
    : [{ date: "asc" }];

  const [events, total] = await Promise.all([
    prisma.event.findMany({
      where,
      skip,
      take:    Number(limit),
      orderBy,
      include: {
        ticketTiers: { where: { isActive: true }, orderBy: { price: "asc" } },
        organiser:   { select: { orgName: true, logo: true, followersCount: true } },
        _count:      { select: { tickets: true } }
      }
    }),
    prisma.event.count({ where })
  ]);

  return {
    events,
    pagination: {
      page:  Number(page),
      limit: Number(limit),
      total,
      pages: Math.ceil(total / limit)
    }
  };
};

const getEventById = async (id) => {
  const event = await prisma.event.findFirst({
    where:   { OR: [{ id }, { slug: id }], status: "PUBLISHED" },
    include: {
      ticketTiers: { where: { isActive: true }, orderBy: { price: "asc" } },
      organiser:   {
        select: {
          orgName:        true,
          logo:           true,
          description:    true,
          followersCount: true,
          user:           { select: { email: true } }
        }
      }
    }
  });
  if (!event) {
    const err = new Error("Event not found");
    err.status = 404;
    throw err;
  }
  return event;
};

const createEvent = async (organiserId, data) => {
  const slug = await generateUniqueSlug(data.title);
  return prisma.event.create({
    data: {
      ...data,
      slug,
      organiserId,
      status: data.status || "DRAFT",
      ticketTiers: data.tiers ? {
        create: data.tiers.map(t => ({
          name:        t.name,
          price:       t.price,
          capacity:    t.capacity,
          description: t.description,
          perks:       t.perks || [],
        }))
      } : undefined
    },
    include: { ticketTiers: true }
  });
};

const updateEvent = async (eventId, organiserId, data) => {
  const event = await prisma.event.findFirst({
    where: { id: eventId, organiserId }
  });
  if (!event) {
    const err = new Error("Event not found or not yours");
    err.status = 404;
    throw err;
  }
  return prisma.event.update({
    where:   { id: eventId },
    data,
    include: { ticketTiers: true }
  });
};

const getOrganiserEvents = async (organiserId, { page = 1, limit = 20 } = {}) => {
  const skip = (page - 1) * limit;
  const [events, total] = await Promise.all([
    prisma.event.findMany({
      where:   { organiserId },
      skip,
      take:    Number(limit),
      orderBy: { createdAt: "desc" },
      include: {
        ticketTiers: true,
        _count:      { select: { tickets: { where: { status: { in: ["CONFIRMED", "CHECKED_IN"] } } } } }
      }
    }),
    prisma.event.count({ where: { organiserId } })
  ]);
  return { events, total };
};

const generateUniqueSlug = async (title) => {
  let slug  = slugify(title);
  let count = 0;
  while (true) {
    const candidate = count === 0 ? slug : `${slug}-${count}`;
    const existing  = await prisma.event.findUnique({ where: { slug: candidate } });
    if (!existing) return candidate;
    count++;
  }
};

module.exports = { getPublicEvents, getEventById, createEvent, updateEvent, getOrganiserEvents };