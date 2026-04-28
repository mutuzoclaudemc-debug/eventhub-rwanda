const router       = require("express").Router();
const { prisma }   = require("../config/db");
const emailService = require("../services/emailService");

router.get("/", async (req, res, next) => {
  try {
    const { filter } = req.query;
    const where = {
      isActive: true,
      ...(filter && filter !== "All" && { tags: { has: filter } })
    };
    const venues = await prisma.venue.findMany({
      where,
      orderBy: { rating: "desc" }
    });
    res.json(venues);
  } catch (err) { next(err); }
});

router.get("/:id", async (req, res, next) => {
  try {
    const venue = await prisma.venue.findUnique({ where: { id: req.params.id } });
    if (!venue) return res.status(404).json({ error: "Venue not found" });
    res.json(venue);
  } catch (err) { next(err); }
});

router.post("/:id/enquiry", async (req, res, next) => {
  try {
    const venue = await prisma.venue.findUnique({ where: { id: req.params.id } });
    if (!venue) return res.status(404).json({ error: "Venue not found" });

    const { name, org, email, phone, date, eventType, guests, message } = req.body;
    if (!name || !email || !date || !guests) {
      return res.status(400).json({ error: "Name, email, date and guests are required" });
    }

    const enquiry = await prisma.venueEnquiry.create({
      data: {
        venueId:   req.params.id,
        name, org, email, phone,
        date:      new Date(date),
        eventType: eventType || "Event",
        guests:    parseInt(guests),
        message
      }
    });

    await emailService.sendVenueEnquiry({ venue, enquiry }).catch(console.error);
    res.status(201).json({ message: "Enquiry submitted successfully", enquiry });
  } catch (err) { next(err); }
});

module.exports = router;