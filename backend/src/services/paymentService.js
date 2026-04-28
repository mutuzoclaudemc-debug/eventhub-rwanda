const { prisma }    = require("../config/db");
const ticketService = require("./ticketService");
const { logger }    = require("../utils/logger");

const initFlutterwavePayment = async ({ ticket, email, name, phone, redirectUrl }) => {
  const payload = {
    tx_ref:       ticket.reference,
    amount:       ticket.totalAmount,
    currency:     "RWF",
    redirect_url: redirectUrl || `${process.env.FRONTEND_URL}/checkout/confirm`,
    customer:     { email, name, phone_number: phone },
    customizations: {
      title:       "EventHub Rwanda",
      description: `Ticket — ${ticket.reference}`,
    },
    meta: { ticketId: ticket.id, reference: ticket.reference }
  };

  const res = await fetch("https://api.flutterwave.com/v3/payments", {
    method:  "POST",
    headers: {
      "Content-Type":  "application/json",
      "Authorization": `Bearer ${process.env.FLW_SECRET_KEY}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (data.status !== "success") {
    const err = new Error(data.message || "Flutterwave payment init failed");
    err.status = 502;
    throw err;
  }

  await prisma.payment.create({
    data: {
      ticketId:    ticket.id,
      method:      "CARD",
      status:      "PENDING",
      amount:      ticket.totalAmount,
      provider:    "flutterwave",
      providerRef: data.data.id?.toString(),
    }
  });

  return { paymentUrl: data.data.link, provider: "flutterwave" };
};

const getMoMoToken = async () => {
  const credentials = Buffer.from(
    `${process.env.MTN_MOMO_USER_ID}:${process.env.MTN_MOMO_API_KEY}`
  ).toString("base64");

  const res = await fetch(
    "https://sandbox.momodeveloper.mtn.com/collection/token/",
    {
      method:  "POST",
      headers: {
        "Authorization": `Basic ${credentials}`,
        "Ocp-Apim-Subscription-Key": process.env.MTN_MOMO_SUBSCRIPTION_KEY,
      },
    }
  );
  const data = await res.json();
  return data.access_token;
};

const initMoMoPayment = async ({ ticket, phone }) => {
  const accessToken = await getMoMoToken();

  const res = await fetch(
    "https://sandbox.momodeveloper.mtn.com/collection/v1_0/requesttopay",
    {
      method:  "POST",
      headers: {
        "Authorization":             `Bearer ${accessToken}`,
        "X-Reference-Id":            ticket.reference,
        "X-Target-Environment":      process.env.MTN_MOMO_ENV || "sandbox",
        "Ocp-Apim-Subscription-Key": process.env.MTN_MOMO_SUBSCRIPTION_KEY,
        "Content-Type":              "application/json",
      },
      body: JSON.stringify({
        amount:       ticket.totalAmount.toString(),
        currency:     "RWF",
        externalId:   ticket.reference,
        payer:        { partyIdType: "MSISDN", partyId: phone.replace(/\s/g, "") },
        payerMessage: "EventHub Rwanda Ticket",
        payeeNote:    ticket.reference,
      }),
    }
  );

  if (res.status !== 202) {
    const err = new Error("MTN MoMo payment initiation failed");
    err.status = 502;
    throw err;
  }

  await prisma.payment.create({
    data: {
      ticketId:    ticket.id,
      method:      "MTN_MOMO",
      status:      "PROCESSING",
      amount:      ticket.totalAmount,
      provider:    "mtn_momo",
      providerRef: ticket.reference,
      phone,
    }
  });

  return { message: "Push notification sent to your MTN number", providerRef: ticket.reference };
};

const pollMoMoStatus = async (providerRef) => {
  const accessToken = await getMoMoToken();
  const res = await fetch(
    `https://sandbox.momodeveloper.mtn.com/collection/v1_0/requesttopay/${providerRef}`,
    {
      headers: {
        "Authorization":             `Bearer ${accessToken}`,
        "X-Target-Environment":      process.env.MTN_MOMO_ENV || "sandbox",
        "Ocp-Apim-Subscription-Key": process.env.MTN_MOMO_SUBSCRIPTION_KEY,
      }
    }
  );
  const data = await res.json();

  if (data.status === "SUCCESSFUL") {
    const payment = await prisma.payment.findFirst({ where: { providerRef } });
    if (payment && payment.status !== "COMPLETED") {
      await prisma.payment.update({
        where: { id: payment.id },
        data:  { status: "COMPLETED", paidAt: new Date() }
      });
      await ticketService.confirmTicket(payment.ticketId);
    }
    return "SUCCESSFUL";
  }
  return data.status;
};

const getAirtelToken = async () => {
  const res = await fetch("https://openapi.airtel.africa/auth/oauth2/token", {
    method:  "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      client_id:     process.env.AIRTEL_CLIENT_ID,
      client_secret: process.env.AIRTEL_CLIENT_SECRET,
      grant_type:    "client_credentials",
    }),
  });
  const data = await res.json();
  return data.access_token;
};

const initAirtelPayment = async ({ ticket, phone }) => {
  const token = await getAirtelToken();

  await fetch("https://openapi.airtel.africa/merchant/v1/payments/", {
    method:  "POST",
    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type":  "application/json",
      "X-Country":     "RW",
      "X-Currency":    "RWF",
    },
    body: JSON.stringify({
      reference:   ticket.reference,
      subscriber:  { country: "RW", currency: "RWF", msisdn: phone },
      transaction: { amount: ticket.totalAmount, country: "RW", currency: "RWF", id: ticket.reference }
    }),
  });

  await prisma.payment.create({
    data: {
      ticketId:    ticket.id,
      method:      "AIRTEL_MONEY",
      status:      "PROCESSING",
      amount:      ticket.totalAmount,
      provider:    "airtel",
      providerRef: ticket.reference,
      phone,
    }
  });

  return { message: "Push notification sent to your Airtel number", providerRef: ticket.reference };
};

const verifyFlutterwaveWebhook = async (rawBody, signature) => {
  const crypto = require("crypto");
  const hash   = crypto
    .createHmac("sha256", process.env.FLW_WEBHOOK_SECRET)
    .update(rawBody)
    .digest("hex");
  return hash === signature;
};

const handleFlutterwaveWebhook = async (payload) => {
  const { event, data } = payload;
  if (event !== "charge.completed") return;
  if (data.status !== "successful") return;

  const payment = await prisma.payment.findFirst({
    where: { providerRef: data.id?.toString() }
  });
  if (!payment || payment.status === "COMPLETED") return;

  await prisma.payment.update({
    where: { id: payment.id },
    data:  { status: "COMPLETED", paidAt: new Date(), metadata: data }
  });

  await ticketService.confirmTicket(payment.ticketId);
  logger.info(`✅ Payment confirmed: ${payment.ticketId}`);
};

module.exports = {
  initFlutterwavePayment,
  initMoMoPayment,
  pollMoMoStatus,
  initAirtelPayment,
  verifyFlutterwaveWebhook,
  handleFlutterwaveWebhook,
};