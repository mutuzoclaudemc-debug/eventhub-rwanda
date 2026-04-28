const router     = require("express").Router();
const { prisma } = require("../config/db");
const { authenticate, requireOrganiser } = require("../middleware/auth");

router.get("/stats", authenticate, requireOrganiser, async (req, res, next) => {
  try {
    const orgId      = req.user.organiserProfile.id;
    const now        = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    const [
      totalEvents,
      activeEvents,
      ticketsThisMonth,
      allTimeTickets,
      revenueThisMonth,
      allTimeRevenue,
      attendeesToday,
      upcomingEvents,
    ] = await Promise.all([
      prisma.event.count({ where: { organiserId: orgId } }),
      prisma.event.count({ where: { organiserId: orgId, status: "PUBLISHED", date: { gte: now } } }),
      prisma.ticket.aggregate({
        where: { event: { organiserId: orgId }, status: "CONFIRMED", createdAt: { gte: monthStart } },
        _sum:  { quantity: true },
      }),
      prisma.ticket.aggregate({
        where: { event: { organiserId: orgId }, status: { in: ["CONFIRMED", "CHECKED_IN"] } },
        _sum:  { quantity: true, netAmount: true, totalAmount: true },
      }),
      prisma.ticket.aggregate({
        where: { event: { organiserId: orgId }, status: "CONFIRMED", createdAt: { gte: monthStart } },
        _sum:  { netAmount: true, totalAmount: true }
      }),
      prisma.ticket.aggregate({
        where: { event: { organiserId: orgId }, status: { in: ["CONFIRMED", "CHECKED_IN"] } },
        _sum:  { netAmount: true, totalAmount: true, ehFee: true }
      }),
      prisma.ticket.count({
        where: {
          event:       { organiserId: orgId },
          status:      "CHECKED_IN",
          checkedInAt: { gte: new Date(now.setHours(0,0,0,0)) }
        }
      }),
      prisma.event.findMany({
        where:   { organiserId: orgId, status: "PUBLISHED", date: { gte: new Date() } },
        take:    3,
        orderBy: { date: "asc" },
        include: { _count: { select: { tickets: { where: { status: "CONFIRMED" } } } } }
      }),
    ]);

    res.json({
      totalEvents,
      activeEvents,
      ticketsThisMonth: ticketsThisMonth._sum.quantity  || 0,
      allTimeTickets:   allTimeTickets._sum.quantity    || 0,
      revenueThisMonth: revenueThisMonth._sum.netAmount || 0,
      grossThisMonth:   revenueThisMonth._sum.totalAmount || 0,
      allTimeRevenue:   allTimeRevenue._sum.netAmount   || 0,
      allTimeGross:     allTimeRevenue._sum.totalAmount || 0,
      totalFeesPaid:    allTimeRevenue._sum.ehFee       || 0,
      attendeesToday,
      upcomingEvents,
      feeRate: req.user.organiserProfile.feeRate,
    });
  } catch (err) { next(err); }
});

router.get("/attendees", authenticate, requireOrganiser, async (req, res, next) => {
  try {
    const { eventId, status, page = 1, limit = 50 } = req.query;
    const skip  = (Number(page) - 1) * Number(limit);
    const orgId = req.user.organiserProfile.id;

    const where = {
      event:  { organiserId: orgId },
      status: { not: "CANCELLED" },
      ...(eventId && { eventId }),
      ...(status  && { status }),
    };

    const [tickets, total] = await Promise.all([
      prisma.ticket.findMany({
        where,
        skip,
        take:    Number(limit),
        orderBy: { createdAt: "desc" },
        include: {
          event: { select: { title: true } },
          tier:  { select: { name: true } },
          user:  { select: { name: true, email: true } },
        }
      }),
      prisma.ticket.count({ where })
    ]);

    res.json({ tickets, total });
  } catch (err) { next(err); }
});

router.get("/revenue", authenticate, requireOrganiser, async (req, res, next) => {
  try {
    const orgId   = req.user.organiserProfile.id;
    const byEvent = await prisma.event.findMany({
      where:  { organiserId: orgId },
      select: {
        id: true, title: true, date: true,
        tickets: {
          where:  { status: { in: ["CONFIRMED", "CHECKED_IN"] } },
          select: { totalAmount: true, netAmount: true, ehFee: true, quantity: true }
        }
      }
    });

    const breakdown = byEvent.map(e => ({
      eventId:      e.id,
      eventTitle:   e.title,
      date:         e.date,
      grossRevenue: e.tickets.reduce((a, t) => a + t.totalAmount, 0),
      netRevenue:   e.tickets.reduce((a, t) => a + t.netAmount,   0),
      ehFee:        e.tickets.reduce((a, t) => a + t.ehFee,       0),
      ticketsSold:  e.tickets.reduce((a, t) => a + t.quantity,    0),
    }));

    res.json({ breakdown });
  } catch (err) { next(err); }
});

router.put("/profile", authenticate, requireOrganiser, async (req, res, next) => {
  try {
    const { orgName, description, website, payoutMethod, payoutNumber } = req.body;
    const updated = await prisma.organiserProfile.update({
      where: { id: req.user.organiserProfile.id },
      data:  { orgName, description, website, payoutMethod, payoutNumber }
    });
    res.json(updated);
  } catch (err) { next(err); }
});

module.exports = router;