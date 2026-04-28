const jwt        = require("jsonwebtoken");
const { prisma } = require("../config/db");

const authenticate = async (req, res, next) => {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer ")) {
      return res.status(401).json({ error: "No token provided" });
    }
    const token   = header.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: {
        id:         true,
        email:      true,
        name:       true,
        role:       true,
        isActive:   true,
        isVerified: true,
        organiserProfile: {
          select: {
            id:          true,
            orgName:     true,
            plan:        true,
            feeRate:     true,
            isApproved:  true,
            isSuspended: true,
          }
        }
      }
    });

    if (!user || !user.isActive) {
      return res.status(401).json({ error: "User not found or deactivated" });
    }

    req.user = user;
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({ error: "Token expired", code: "TOKEN_EXPIRED" });
    }
    return res.status(401).json({ error: "Invalid token" });
  }
};

const optionalAuth = async (req, res, next) => {
  try {
    const header = req.headers.authorization;
    if (header && header.startsWith("Bearer ")) {
      const token   = header.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
      const user    = await prisma.user.findUnique({ where: { id: decoded.userId } });
      req.user = user;
    }
  } catch (_) {}
  next();
};

const requireRole = (...roles) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ error: "Not authenticated" });
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ error: "Insufficient permissions" });
  }
  next();
};

const requireAdmin     = requireRole("ADMIN");
const requireOrganiser = requireRole("ORGANISER", "ADMIN");

const requireApprovedOrganiser = (req, res, next) => {
  const profile = req.user?.organiserProfile;
  if (!profile) {
    return res.status(403).json({ error: "Organiser profile not found" });
  }
  if (!profile.isApproved) {
    return res.status(403).json({ error: "Organiser account pending approval" });
  }
  if (profile.isSuspended) {
    return res.status(403).json({ error: "Organiser account suspended" });
  }
  next();
};

module.exports = {
  authenticate,
  optionalAuth,
  requireAdmin,
  requireOrganiser,
  requireApprovedOrganiser,
};