const router         = require("express").Router();
const paymentService = require("../services/paymentService");
const { optionalAuth } = require("../middleware/auth");

router.post("/flutterwave", optionalAuth, async (req, res, next) => {
  try {
    const { ticket, email, name, phone, redirectUrl } = req.body;
    const result = await paymentService.initFlutterwavePayment({
      ticket, email, name, phone, redirectUrl
    });
    res.json(result);
  } catch (err) { next(err); }
});

router.post("/momo", optionalAuth, async (req, res, next) => {
  try {
    const { ticket, phone } = req.body;
    const result = await paymentService.initMoMoPayment({ ticket, phone });
    res.json(result);
  } catch (err) { next(err); }
});

router.post("/airtel", optionalAuth, async (req, res, next) => {
  try {
    const { ticket, phone } = req.body;
    const result = await paymentService.initAirtelPayment({ ticket, phone });
    res.json(result);
  } catch (err) { next(err); }
});

router.get("/momo/status/:ref", async (req, res, next) => {
  try {
    const status = await paymentService.pollMoMoStatus(req.params.ref);
    res.json({ status });
  } catch (err) { next(err); }
});

module.exports = router;