const router     = require("express").Router();
const { prisma } = require("../config/db");
const { authenticate, requireOrganiser, requireAdmin } = require("../middleware/auth");

router.get("/", authenticate, requireOrganiser, async (req, res, next) => {
  try {
    const negotiations = await prisma.negotiation.findMany({
      where:   { organiserId: req.user.organiserProfile.id },
      include: { messages: { orderBy: { createdAt: "asc" } } },
      orderBy: { createdAt: "desc" }
    });
    res.json(negotiations);
  } catch (err) { next(err); }
});

router.post("/", authenticate, requireOrganiser, async (req, res, next) => {
  try {
    const { eventName, eventGross, requestedRate, reason, eventId } = req.body;
    if (!requestedRate || requestedRate <= 0) {
      return res.status(400).json({ error: "Invalid rate" });
    }
    const neg = await prisma.negotiation.create({
      data: {
        organiserId:   req.user.organiserProfile.id,
        eventName,
        eventGross:    eventGross ? parseInt(eventGross) : null,
        requestedRate: parseFloat(requestedRate),
        reason,
        eventId:       eventId || null,
        status:        "PENDING",
        messages: {
          create: { from: "organiser", text: reason }
        }
      },
      include: { messages: true }
    });
    res.status(201).json(neg);
  } catch (err) { next(err); }
});

router.post("/:id/message", authenticate, requireOrganiser, async (req, res, next) => {
  try {
    const { text } = req.body;
    const neg = await prisma.negotiation.findFirst({
      where: { id: req.params.id, organiserId: req.user.organiserProfile.id }
    });
    if (!neg) return res.status(404).json({ error: "Negotiation not found" });
    const msg = await prisma.negotiationMessage.create({
      data: { negotiationId: req.params.id, from: "organiser", text }
    });
    await prisma.negotiation.update({
      where: { id: req.params.id },
      data:  { status: "PENDING", updatedAt: new Date() }
    });
    res.json(msg);
  } catch (err) { next(err); }
});

router.put("/:id/accept-counter", authenticate, requireOrganiser, async (req, res, next) => {
  try {
    const neg = await prisma.negotiation.findFirst({
      where: { id: req.params.id, organiserId: req.user.organiserProfile.id, status: "COUNTERED" }
    });
    if (!neg) return res.status(404).json({ error: "Negotiation not found or not countered" });

    const updated = await prisma.$transaction([
      prisma.negotiation.update({
        where: { id: req.params.id },
        data:  { status: "ACCEPTED", agreedRate: neg.counterRate }
      }),
      prisma.negotiationMessage.create({
        data: {
          negotiationId: req.params.id,
          from:          "organiser",
          text:          `✅ Counter-offer of ${neg.counterRate}% accepted.`,
        }
      }),
      prisma.organiserProfile.update({
        where: { id: req.user.organiserProfile.id },
        data:  { feeRate: neg.counterRate / 100 }
      })
    ]);
    res.json(updated[0]);
  } catch (err) { next(err); }
});

router.get("/admin/all", authenticate, requireAdmin, async (req, res, next) => {
  try {
    const { status } = req.query;
    const negotiations = await prisma.negotiation.findMany({
      where:   status && status !== "all" ? { status: status.toUpperCase() } : {},
      include: {
        messages:  { orderBy: { createdAt: "asc" } },
        organiser: { select: { orgName: true, plan: true, user: { select: { email: true } } } }
      },
      orderBy: { createdAt: "desc" }
    });
    res.json(negotiations);
  } catch (err) { next(err); }
});

router.put("/admin/:id", authenticate, requireAdmin, async (req, res, next) => {
  try {
    const { action, counterRate, counterNote, message } = req.body;
    const neg = await prisma.negotiation.findUnique({ where: { id: req.params.id } });
    if (!neg) return res.status(404).json({ error: "Negotiation not found" });

    let updateData = {};
    let msgText    = "";

    if (action === "accept") {
      updateData = { status: "ACCEPTED", agreedRate: neg.requestedRate };
      msgText    = `✅ Request approved. Your rate of ${neg.requestedRate}% is now active.`;
      await prisma.organiserProfile.update({
        where: { id: neg.organiserId },
        data:  { feeRate: neg.requestedRate / 100 }
      });
    } else if (action === "reject") {
      updateData = { status: "REJECTED" };
      msgText    = "❌ Request declined. Standard rate of 2.5% applies.";
    } else if (action === "counter") {
      if (!counterRate || counterRate <= 0) {
        return res.status(400).json({ error: "Counter rate required" });
      }
      updateData = {
        status:      "COUNTERED",
        counterRate: parseFloat(counterRate),
        counterNote: counterNote || "",
      };
      msgText = `💬 Counter-offer: ${counterRate}% — ${counterNote || ""}`;
    } else if (action === "message") {
      msgText    = message;
      updateData = { status: "ORGANISER_REVIEW" };
    } else {
      return res.status(400).json({ error: "Invalid action" });
    }

    const [updated] = await prisma.$transaction([
      prisma.negotiation.update({ where: { id: req.params.id }, data: updateData }),
      ...(msgText ? [prisma.negotiationMessage.create({
        data: { negotiationId: req.params.id, from: "admin", text: msgText }
      })] : [])
    ]);
    res.json(updated);
  } catch (err) { next(err); }
});

module.exports = router;