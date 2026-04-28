const { logger } = require("../utils/logger");

const errorHandler = (err, req, res, next) => {
  logger.error(`${req.method} ${req.path} — ${err.message}`, {
    stack:  err.stack,
    userId: req.user?.id,
  });

  if (err.code === "P2002") {
    const field = err.meta?.target?.[0] || "field";
    return res.status(409).json({ error: `${field} already exists` });
  }
  if (err.code === "P2025") {
    return res.status(404).json({ error: "Record not found" });
  }

  if (err.name === "ValidationError") {
    return res.status(400).json({ error: err.message, details: err.details });
  }

  if (err.name === "JsonWebTokenError") {
    return res.status(401).json({ error: "Invalid token" });
  }

  const status  = err.status || err.statusCode || 500;
  const message = status < 500 ? err.message : "Internal server error";

  res.status(status).json({
    error: message,
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
};

module.exports = errorHandler;