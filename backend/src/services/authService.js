const bcrypt             = require("bcryptjs");
const jwt                = require("jsonwebtoken");
const { v4: uuidv4 }     = require("uuid");
const { prisma }         = require("../config/db");

const SALT_ROUNDS = 12;

const generateTokens = (userId, role) => {
  const accessToken = jwt.sign(
    { userId, role },
    process.env.JWT_ACCESS_SECRET,
    { expiresIn: process.env.JWT_ACCESS_EXPIRES || "15m" }
  );
  const refreshToken = jwt.sign(
    { userId, tokenId: uuidv4() },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: process.env.JWT_REFRESH_EXPIRES || "7d" }
  );
  return { accessToken, refreshToken };
};

const register = async ({ name, email, password, phone, orgName }) => {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    const err = new Error("Email already registered");
    err.status = 409;
    throw err;
  }

  const hashed = await bcrypt.hash(password, SALT_ROUNDS);

  const user = await prisma.user.create({
    data: {
      name,
      email:    email.toLowerCase().trim(),
      password: hashed,
      phone,
      role:     orgName ? "ORGANISER" : "ATTENDEE",
      ...(orgName && {
        organiserProfile: {
          create: {
            orgName,
            isApproved: false,
            plan:       "STARTER",
            feeRate:    parseFloat(process.env.DEFAULT_FEE_RATE || "0.025"),
          }
        }
      })
    },
    select: {
      id:    true,
      name:  true,
      email: true,
      role:  true,
      organiserProfile: { select: { id: true, orgName: true, isApproved: true } }
    }
  });

  const { accessToken, refreshToken } = generateTokens(user.id, user.role);

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7);
  await prisma.refreshToken.create({
    data: { token: refreshToken, userId: user.id, expiresAt }
  });

  return { user, accessToken, refreshToken };
};

const login = async ({ email, password }) => {
  const user = await prisma.user.findUnique({
    where: { email: email.toLowerCase().trim() },
    include: {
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
    const err = new Error("Invalid email or password");
    err.status = 401;
    throw err;
  }

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    const err = new Error("Invalid email or password");
    err.status = 401;
    throw err;
  }

  const { accessToken, refreshToken } = generateTokens(user.id, user.role);

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7);
  await prisma.refreshToken.create({
    data: { token: refreshToken, userId: user.id, expiresAt }
  });

  const { password: _, ...safeUser } = user;
  return { user: safeUser, accessToken, refreshToken };
};

const refreshAccessToken = async (refreshToken) => {
  let decoded;
  try {
    decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
  } catch {
    const err = new Error("Invalid refresh token");
    err.status = 401;
    throw err;
  }

  const stored = await prisma.refreshToken.findUnique({
    where:   { token: refreshToken },
    include: { user: { select: { id: true, role: true, isActive: true } } }
  });

  if (!stored || stored.expiresAt < new Date() || !stored.user.isActive) {
    const err = new Error("Refresh token expired or invalid");
    err.status = 401;
    throw err;
  }

  await prisma.refreshToken.delete({ where: { id: stored.id } });

  const { accessToken, refreshToken: newRefreshToken } = generateTokens(
    stored.user.id,
    stored.user.role
  );

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7);
  await prisma.refreshToken.create({
    data: { token: newRefreshToken, userId: stored.user.id, expiresAt }
  });

  return { accessToken, refreshToken: newRefreshToken };
};

const logout = async (refreshToken) => {
  if (refreshToken) {
    await prisma.refreshToken.deleteMany({ where: { token: refreshToken } });
  }
};

const changePassword = async (userId, currentPassword, newPassword) => {
  const user  = await prisma.user.findUnique({ where: { id: userId } });
  const valid = await bcrypt.compare(currentPassword, user.password);
  if (!valid) {
    const err = new Error("Current password is incorrect");
    err.status = 400;
    throw err;
  }
  const hashed = await bcrypt.hash(newPassword, SALT_ROUNDS);
  await prisma.user.update({ where: { id: userId }, data: { password: hashed } });
  await prisma.refreshToken.deleteMany({ where: { userId } });
};

module.exports = { register, login, refreshAccessToken, logout, changePassword };