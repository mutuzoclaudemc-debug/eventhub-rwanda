require("dotenv").config();
const express     = require("express");
const cors        = require("cors");
const helmet      = require("helmet");
const morgan      = require("morgan");
const compression = require("compression");
const rateLimit   = require("express-rate-limit");

const { logger }       = require("./utils/logger");
const { prisma }       = require("./config/db");
const errorHandler     = require("./middleware/errorHandler");

const authRoutes        = require("./routes/auth");
const eventRoutes       = require("./routes/events");
const ticketRoutes      = require("./routes/tickets");
const paymentRoutes     = require("./routes/payments");
const venueRoutes       = require("./routes/venues");
const negotiationRoutes = require("./routes/negotiations");
const dashboardRoutes   = require("./routes/dashboard");
const adminRoutes       = require("./routes/admin");
const webhookRoutes     = require("./routes/webhooks");

const app  = express();
const PORT = process.env.PORT || 4000;

app.use(helmet());
app.use(cors({
  origin:      process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true,
  methods:     ["GET","POST","PUT","PATCH","DELETE","OPTIONS"],
}));

const publicLimiter = rateLimit({
  windowMs: 60 * 1000,
  max:      100,
  message:  { error: "Too many requests, please try again later." },
});
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max:      20,
  message:  { error: "Too many auth attempts, please wait 15 minutes." },
});

app.use("/api/auth", authLimiter);
app.use("/api", publicLimiter);

app.use("/api/webhooks", express.raw({ type: "application/json" }));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(compression());

if (process.env.NODE_ENV !== "test") {
  app.use(morgan("combined", {
    stream: { write: (msg) => logger.http(msg.trim()) }
  }));
}

app.get("/health", async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({
      status:    "ok",
      version:   "1.0.0",
      db:        "connected",
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(503).json({ status: "error", db: "disconnected" });
  }
});

app.use("/api/auth",         authRoutes);
app.use("/api/events",       eventRoutes);
app.use("/api/tickets",      ticketRoutes);
app.use("/api/payments",     paymentRoutes);
app.use("/api/venues",       venueRoutes);
app.use("/api/negotiations", negotiationRoutes);
app.use("/api/dashboard",    dashboardRoutes);
app.use("/api/admin",        adminRoutes);
app.use("/api/webhooks",     webhookRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use(errorHandler);

async function start() {
  try {
    await prisma.$connect();
    logger.info("✅ Database connected");
    app.listen(PORT, () => {
      logger.info(`🚀 EventHub API running on port ${PORT}`);
      logger.info(`   Environment: ${process.env.NODE_ENV}`);
    });
  } catch (err) {
    logger.error("❌ Failed to start server:", err);
    process.exit(1);
  }
}

process.on("SIGTERM", async () => {
  logger.info("SIGTERM received, shutting down...");
  await prisma.$disconnect();
  process.exit(0);
});

start();