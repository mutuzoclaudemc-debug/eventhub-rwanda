const router         = require("express").Router();
const paymentService = require("../services/paymentService");
const { logger }     = require("../utils/logger");

router.post("/flutterwave", async (req, res) => {
  try {
    const signature = req.headers["verif-hash"];
    const rawBody   = req.body;
    const bodyStr   = rawBody.toString("utf8");

    const valid = await paymentService.verifyFlutterwaveWebhook(bodyStr, signature);
    if (!valid) {
      logger.warn("Invalid Flutterwave webhook signature");
      return res.status(401).json({ error: "Invalid signature" });
    }

    const payload = JSON.parse(bodyStr);
    await paymentService.handleFlutterwaveWebhook(payload);
    res.json({ received: true });
  } catch (err) {
    logger.error("Webhook error:", err);
    res.status(500).json({ error: "Webhook processing failed" });
  }
});

router.post("/momo", async (req, res) => {
  try {
    logger.info("MTN MoMo webhook received:", req.body);
    res.json({ received: true });
  } catch (err) {
    logger.error("MoMo webhook error:", err);
    res.status(500).json({ error: "Webhook failed" });
  }
});

module.exports = router;