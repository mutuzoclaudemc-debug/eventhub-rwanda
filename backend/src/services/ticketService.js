const QRCode       = require("qrcode");
const { prisma }   = require("../config/db");
const emailService = require("./emailService");

const generateRef = () => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let ref = "EH-";
  for (let i = 0; i < 6; i++) {
    ref += chars[Math.floor(Math.random() * chars.length)];
  }
  return ref;
};

const assignSeat = (tierName) => {
  const sections = {
    VIP:     { section: "VIP LOUNGE",      row: "A", gate: "Gate 1 — VIP Entrance" },
    Group:   { section: "GROUP AREA",       row: "G", gate: "Gate 2 — Main Entrance" },
    General: { section: "GENERAL STANDING", row: "B", gate: "Gate 2 — Main Entrance" },
  };
  const tier = Object.keys(sections).find(k =>
    tierName.toUpperCase().includes(k.toUpperCase())
  ) || "General";
  const s    = sections[tier];
  const seat = tier === "Group"
    ? `${Math.floor(Math.random()*50)+1}–${Math.floor(Math.random()*50)+51}`
    : Math.floor(Math.random() * 200) + 1;
  return { ...s, seatNumber: String(seat) };
};

const initiateTicketPurchase = async ({ eventId, tierId, quantity, buyerInfo, userId }) => {
  const tier = await prisma.ticketTier.findFirst({
    where:   { id: tierId, eventId, isActive: true },
    include: { event: { include: { organiser: true } } }
  });
  if (!tier) {
    const err = new Error("Ticket tier not found");
    err.status = 404;
    throw err;
  }

  const available = tier.capacity - tier.sold;
  if (available < quantity) {
    const err = new Error(`Only ${available} tickets remaining`);
    err.status = 400;
    throw err;
  }

  let reference;
  while (true) {
    reference = generateRef();
    const exists = await prisma.ticket.findUnique({ where: { reference } });
    if (!exists) break;
  }

  const feeRate     = tier.event.organiser.feeRate;
  const totalAmount = tier.price * quantity;
  const ehFee       = Math.round(totalAmount * feeRate);
  const netAmount   = totalAmount - ehFee;
  const seat        = assignSeat(tier.name);

  const ticket = await prisma.ticket.create({
    data: {
      reference,
      eventId,
      tierId,
      userId:     userId || null,
      guestName:  buyerInfo?.name,
      guestEmail: buyerInfo?.email,
      guestPhone: buyerInfo?.phone,
      quantity,
      unitPrice:  tier.price,
      totalAmount,
      ehFee,
      netAmount,
      feeRate,
      section:    seat.section,
      row:        seat.row,
      seatNumber: seat.seatNumber,
      gate:       seat.gate,
      status:     "PENDING",
    }
  });

  return { ticket, tier, event: tier.event };
};

const confirmTicket = async (ticketId) => {
  const ticket = await prisma.ticket.findUnique({
    where:   { id: ticketId },
    include: {
      event: { include: { organiser: { include: { user: true } } } },
      tier:  true,
    }
  });
  if (!ticket) throw new Error("Ticket not found");

  const qrData = JSON.stringify({ ref: ticket.reference, eventId: ticket.eventId });
  const qrCode = await QRCode.toDataURL(qrData, {
    errorCorrectionLevel: "M",
    margin: 1,
    width:  300,
    color:  { dark: "#04080F", light: "#FFFFFF" }
  });

  const [confirmed] = await prisma.$transaction([
    prisma.ticket.update({
      where: { id: ticketId },
      data:  { status: "CONFIRMED", qrCode }
    }),
    prisma.ticketTier.update({
      where: { id: ticket.tierId },
      data:  { sold: { increment: ticket.quantity } }
    }),
    prisma.event.update({
      where: { id: ticket.eventId },
      data:  { soldCount: { increment: ticket.quantity } }
    })
  ]);

  const email = ticket.guestEmail || ticket.user?.email;
  if (email) {
    emailService.sendTicketConfirmation({
      to:     email,
      name:   ticket.guestName || ticket.user?.name,
      ticket: confirmed,
      event:  ticket.event,
      tier:   ticket.tier,
      qrCode,
    }).catch(err => console.error("Email send failed:", err));
  }

  await prisma.auditLog.create({
    data: {
      userId:   ticket.userId,
      action:   "ticket.confirmed",
      entity:   "ticket",
      entityId: ticket.id,
      metadata: { reference: ticket.reference, amount: ticket.totalAmount }
    }
  });

  return confirmed;
};

const checkInTicket = async (reference, organiserId) => {
  const ticket = await prisma.ticket.findUnique({
    where:   { reference },
    include: { event: { select: { organiserId: true } } }
  });

  if (!ticket) {
    const err = new Error("Ticket not found");
    err.status = 404;
    throw err;
  }
  if (ticket.event.organiserId !== organiserId) {
    const err = new Error("This ticket is not for your event");
    err.status = 403;
    throw err;
  }
  if (ticket.status === "CHECKED_IN") {
    return { ticket, alreadyCheckedIn: true };
  }
  if (ticket.status !== "CONFIRMED") {
    const err = new Error(`Cannot check in ticket with status: ${ticket.status}`);
    err.status = 400;
    throw err;
  }

  const updated = await prisma.ticket.update({
    where: { reference },
    data:  { status: "CHECKED_IN", checkedInAt: new Date() }
  });

  return { ticket: updated, alreadyCheckedIn: false };
};

const getTicketByRef = async (reference) => {
  const ticket = await prisma.ticket.findUnique({
    where:   { reference },
    include: {
      event: { select: { title: true, date: true, venue: true, image: true } },
      tier:  { select: { name: true } },
    }
  });
  if (!ticket) {
    const err = new Error("Ticket not found");
    err.status = 404;
    throw err;
  }
  return ticket;
};

module.exports = { initiateTicketPurchase, confirmTicket, checkInTicket, getTicketByRef };