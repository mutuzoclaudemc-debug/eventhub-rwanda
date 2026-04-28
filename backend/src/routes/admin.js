const router     = require("express").Router();
const { prisma } = require("../config/db");
const { authenticate, requireAdmin } = require("../middleware/auth");

router.use(authenticate, requireAdmin);

router.get("/stats", async (req, res, next) => {
  try {
    const [
      totalOrganisers,
      pendingOrganisers,
      totalEvents,
      publishedEvents,
      revenueData,
      pendingNegotiations,
    ] = await Promise.all([
      prisma.organiserProfile.count(),
      prisma.organiserProfile.count({ where: { isApproved: false } }),
      prisma.event.count(),
      prisma.event.count({ where: { status: "PUBLISHED" } }),
      prisma.ticket.aggregate({
        where: { status: { in: ["CONFIRMED", "CHECKED_IN"] } },
        _sum:  { totalAmount: true, ehFee: true, netAmount: true, quantity: true }
      }),
      prisma.negotiation.count({ where: { status: "PENDING" } })
    ]);

    res.json({
      totalOrganisers,
      pendingOrganisers,
      totalEvents,
      publishedEvents,
      totalGross:       revenueData._sum.totalAmount || 0,
      totalEhFee:       revenueData._sum.ehFee       || 0,
      totalPaidOut:     revenueData._sum.netAmount   || 0,
      totalTicketsSold: revenueData._sum.quantity    || 0,
      pendingNegotiations,
    });
  } catch (err) { next(err); }
});

router.get("/organisers", async (req, res, next) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const skip  = (Number(page) - 1) * Number(limit);
    const where = {
      ...(status === "pending"   && { isApproved: false }),
      ...(status === "suspended" && { isSuspended: true }),
      ...(status === "active"    && { isApproved: true, isSuspended: false }),
    };

    const [organisers, total] = await Promise.all([
      prisma.organiserProfile.findMany({
        where,
        skip,
        take:    Number(limit),
        orderBy: { createdAt: "desc" },
        include: {
          user:   { select: { name: true, email: true, createdAt: true } },
          _count: { select: { events: true } }
        }
      }),
      prisma.organiserProfile.count({ where })
    ]);

    res.json({ organisers, total });
  } catch (err) { next(err); }
});

router.put("/organisers/:id", async (req, res, next) => {
  try {
    const { action, plan } = req.body;
    const id = req.params.id;

    if (action === "approve") {
      await prisma.organiserProfile.update({
        where: { id },
        data:  { isApproved: true, isSuspended: false }
      });
    } else if (action === "suspend") {
      await prisma.organiserProfile.update({
        where: { id },
        data:  { isSuspended: true }
      });
    } else if (action === "reactivate") {
      await prisma.organiserProfile.update({
        where: { id },
        data:  { isSuspended: false }
      });
    } else if (action === "remove") {
      await prisma.organiserProfile.update({
        where: { id },
        data:  { isApproved: false, isSuspended: true }
      });
    } else if (action === "set_plan" && plan) {
      await prisma.organiserProfile.update({
        where: { id },
        data:  { plan }
      });
    } else {
      return res.status(400).json({ error: "Invalid action" });
    }

    await prisma.auditLog.create({
      data: {
        userId:   req.user.id,
        action:   `admin.organiser.${action}`,
        entity:   "organiser_profile",
        entityId: id,
      }
    });

    res.json({ message: `Organiser ${action} successful` });
  } catch (err) { next(err); }
});

router.get("/events", async (req, res, next) => {
  try {
    const events = await prisma.event.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        organiser: { select: { orgName: true } },
        _count:    { select: { tickets: { where: { status: { in: ["CONFIRMED","CHECKED_IN"] } } } } }
      }
    });
    res.json(events);
  } catch (err) { next(err); }
});

router.get("/revenue", async (req, res, next) => {
  try {
    const byOrganiser = await prisma.organiserProfile.findMany({
      include: {
        events: {
          include: {
            tickets: {
              where:  { status: { in: ["CONFIRMED","CHECKED_IN"] } },
              select: { totalAmount: true, ehFee: true, netAmount: true }
            }
          }
        }
      }
    });

    const breakdown = byOrganiser.map(org => {
      const allTickets = org.events.flatMap(e => e.tickets);
      return {
        orgId:   org.id,
        orgName: org.orgName,
        plan:    org.plan,
        feeRate: org.feeRate,
        events:  org.events.length,
        gross:   allTickets.reduce((a,t) => a + t.totalAmount, 0),
        ehFee:   allTickets.reduce((a,t) => a + t.ehFee,       0),
        net:     allTickets.reduce((a,t) => a + t.netAmount,   0),
      };
    });

    res.json({ breakdown });
  } catch (err) { next(err); }
});

router.get("/audit", async (req, res, next) => {
  try {
    const logs = await prisma.auditLog.findMany({
      orderBy: { createdAt: "desc" },
      take:    100,
    });
    res.json(logs);
  } catch (err) { next(err); }
});

router.put("/settings/fee", async (req, res, next) => {
  try {
    const { feeRate } = req.body;
    if (!feeRate || feeRate <= 0) {
      return res.status(400).json({ error: "Invalid fee rate" });
    }
    await prisma.auditLog.create({
      data: {
        userId:   req.user.id,
        action:   "admin.settings.fee_updated",
        metadata: { newFeeRate: feeRate },
      }
    });
    res.json({ message: `Default fee rate updated to ${feeRate}%` });
  } catch (err) { next(err); }
});

module.exports = router;