const router       = require("express").Router();
const eventService = require("../services/eventService");
const { authenticate, requireOrganiser, requireApprovedOrganiser } = require("../middleware/auth");

router.get("/", async (req, res, next) => {
  try {
    const { page, limit, category, search, sort } = req.query;
    const data = await eventService.getPublicEvents({ page, limit, category, search, sort });
    res.json(data);
  } catch (err) { next(err); }
});

router.get("/organiser/mine", authenticate, requireOrganiser, async (req, res, next) => {
  try {
    const data = await eventService.getOrganiserEvents(
      req.user.organiserProfile.id,
      req.query
    );
    res.json(data);
  } catch (err) { next(err); }
});

router.get("/:id", async (req, res, next) => {
  try {
    const event = await eventService.getEventById(req.params.id);
    res.json(event);
  } catch (err) { next(err); }
});

router.post("/", authenticate, requireOrganiser, requireApprovedOrganiser, async (req, res, next) => {
  try {
    const event = await eventService.createEvent(
      req.user.organiserProfile.id,
      req.body
    );
    res.status(201).json(event);
  } catch (err) { next(err); }
});

router.put("/:id", authenticate, requireOrganiser, async (req, res, next) => {
  try {
    const event = await eventService.updateEvent(
      req.params.id,
      req.user.organiserProfile.id,
      req.body
    );
    res.json(event);
  } catch (err) { next(err); }
});

module.exports = router;