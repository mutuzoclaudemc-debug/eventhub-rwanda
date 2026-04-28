const router        = require("express").Router();
const ticketService = require("../services/ticketService");
const { authenticate, optionalAuth, requireOrganiser } = require("../middleware/auth");

router.post("/initiate", optionalAuth, async (req, res, next) => {
  try {
    const { eventId, tierId, quantity, buyerInfo } = req.body;
    const result = await ticketService.initiateTicketPurchase({
      eventId,
      tierId,
      quantity:  Number(quantity) || 1,
      buyerInfo,
      userId:    req.user?.id,
    });
    res.status(201).json(result);
  } catch (err) { next(err); }
});

router.get("/event/:eventId", authenticate, requireOrganiser, async (req, res, next) => {
  try {
    const { prisma } = require("../config/db");
    const tickets = await prisma.ticket.findMany({
      where:   { eventId: req.params.eventId, status: { not: "CANCELLED" } },
      include: { tier: { select: { name: true } } },
      orderBy: { createdAt: "desc" }
    });
    res.json(tickets);
  } catch (err) { next(err); }
});

router.get("/:reference", async (req, res, next) => {
  try {
    const ticket = await ticketService.getTicketByRef(req.params.reference);
    res.json(ticket);
  } catch (err) { next(err); }
});

router.post("/:reference/checkin", authenticate, requireOrganiser, async (req, res, next) => {
  try {
    const result = await ticketService.checkInTicket(
      req.params.reference,
      req.user.organiserProfile.id
    );
    res.json(result);
  } catch (err) { next(err); }
});

module.exports = router;