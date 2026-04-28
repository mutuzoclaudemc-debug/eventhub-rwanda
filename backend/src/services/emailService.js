const { Resend } = require("resend");
const { logger } = require("../utils/logger");

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM   = `${process.env.EMAIL_FROM_NAME || "EventHub Rwanda"} <${process.env.EMAIL_FROM || "tickets@iremecloud.com"}>`;

const sendTicketConfirmation = async ({ to, name, ticket, event, tier, qrCode }) => {
  try {
    const eventDate = new Date(event.date).toLocaleDateString("en-GB", {
      weekday: "long", year: "numeric", month: "long", day: "numeric"
    });

    const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    body { font-family: Arial, sans-serif; background: #04080F; color: #EEF2FA; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
    .header { text-align: center; margin-bottom: 32px; }
    .logo { font-size: 26px; font-weight: 800; color: #00E676; }
    .ticket { background: #090F1A; border: 1px solid rgba(255,255,255,0.1); border-radius: 20px; overflow: hidden; margin-bottom: 28px; }
    .green-bar { height: 4px; background: linear-gradient(90deg, #00E676, #FFC947); }
    .ticket-top { padding: 28px; border-bottom: 2px dashed rgba(255,255,255,0.1); }
    .ticket-bottom { padding: 24px 28px; display: flex; align-items: center; gap: 20px; }
    .event-title { font-size: 20px; font-weight: 800; margin: 0 0 8px; }
    .event-meta { color: #5A6B8A; font-size: 14px; line-height: 1.8; }
    .badge { display: inline-block; background: rgba(0,230,118,0.12); color: #00E676; border: 1px solid rgba(0,230,118,0.3); padding: 4px 12px; border-radius: 100px; font-size: 11px; font-weight: 700; text-transform: uppercase; margin-bottom: 14px; }
    .seat-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-top: 18px; }
    .seat-item { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.06); border-radius: 10px; padding: 10px 12px; }
    .seat-label { font-size: 10px; color: #5A6B8A; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 3px; }
    .seat-value { font-size: 14px; font-weight: 700; color: #00E676; }
    .ref { font-size: 26px; font-weight: 800; color: #00E676; letter-spacing: 4px; margin-bottom: 4px; }
    .ref-label { font-size: 11px; color: #5A6B8A; text-transform: uppercase; letter-spacing: 1.5px; }
    .qr-img { width: 110px; height: 110px; border-radius: 10px; }
    .footer { text-align: center; color: #5A6B8A; font-size: 12px; line-height: 1.8; margin-top: 24px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="logo">EventHub Rwanda</div>
      <div style="color:#5A6B8A;font-size:13px;margin-top:4px">By Ireme Cloud Ltd. 🇷🇼</div>
    </div>
    <div class="ticket">
      <div class="green-bar"></div>
      <div class="ticket-top">
        <div class="badge">${tier.name} Ticket</div>
        <div class="event-title">${event.title}</div>
        <div class="event-meta">
          📅 ${eventDate}<br>
          📍 ${event.venue}
        </div>
        <div class="seat-grid">
          <div class="seat-item">
            <div class="seat-label">Section</div>
            <div class="seat-value">${ticket.section || "General"}</div>
          </div>
          <div class="seat-item">
            <div class="seat-label">Gate</div>
            <div class="seat-value">${ticket.gate || "Main Gate"}</div>
          </div>
          <div class="seat-item">
            <div class="seat-label">Row</div>
            <div class="seat-value">${ticket.row || "—"}</div>
          </div>
          <div class="seat-item">
            <div class="seat-label">Seat</div>
            <div class="seat-value">${ticket.seatNumber || "—"}</div>
          </div>
        </div>
      </div>
      <div class="ticket-bottom">
        ${qrCode ? `<img src="${qrCode}" class="qr-img" alt="QR Code">` : ""}
        <div>
          <div class="ref-label">Booking Reference</div>
          <div class="ref">${ticket.reference}</div>
          <div style="font-size:12px;color:#5A6B8A;margin-top:8px;line-height:1.6">
            🔒 Valid for 1 entry only<br>
            📱 Show QR or reference at the gate
          </div>
        </div>
      </div>
    </div>
    <div style="text-align:center">
      <p style="color:#5A6B8A;font-size:14px">
        Total Paid: <strong style="color:#EEF2FA">RWF ${ticket.totalAmount.toLocaleString()}</strong>
      </p>
    </div>
    <div class="footer">
      <p>Questions? Email <a href="mailto:support@iremecloud.com" style="color:#00E676">support@iremecloud.com</a></p>
      <p style="margin-top:12px">© 2026 Ireme Cloud Ltd. · Kigali, Rwanda</p>
    </div>
  </div>
</body>
</html>`;

    await resend.emails.send({
      from:    FROM,
      to:      [to],
      subject: `🎟️ Your ticket for ${event.title} — ${ticket.reference}`,
      html,
    });
    logger.info(`✅ Ticket email sent to ${to}`);
  } catch (err) {
    logger.error("Failed to send ticket email:", err);
    throw err;
  }
};

const sendVenueEnquiry = async ({ venue, enquiry }) => {
  await resend.emails.send({
    from:    FROM,
    to:      [process.env.ADMIN_EMAIL || "admin@eventhub.rw"],
    subject: `New venue enquiry — ${venue.name}`,
    html: `
      <h2>New Venue Enquiry</h2>
      <p><strong>Venue:</strong> ${venue.name}</p>
      <p><strong>From:</strong> ${enquiry.name} (${enquiry.email})</p>
      <p><strong>Organisation:</strong> ${enquiry.org || "N/A"}</p>
      <p><strong>Event Date:</strong> ${new Date(enquiry.date).toLocaleDateString()}</p>
      <p><strong>Event Type:</strong> ${enquiry.eventType}</p>
      <p><strong>Expected Guests:</strong> ${enquiry.guests}</p>
      <p><strong>Message:</strong> ${enquiry.message || "None"}</p>
    `,
  });
};

module.exports = { sendTicketConfirmation, sendVenueEnquiry };