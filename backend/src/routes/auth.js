const router     = require("express").Router();
const { body, validationResult } = require("express-validator");
const authService    = require("../services/authService");
const { authenticate } = require("../middleware/auth");

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

router.post("/register",
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email required"),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
    body("orgName").optional().trim(),
  ],
  validate,
  async (req, res, next) => {
    try {
      const { name, email, password, phone, orgName } = req.body;
      const result = await authService.register({ name, email, password, phone, orgName });
      res.status(201).json({ message: "Account created successfully", ...result });
    } catch (err) { next(err); }
  }
);

router.post("/login",
  [
    body("email").isEmail().withMessage("Valid email required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  validate,
  async (req, res, next) => {
    try {
      const { email, password } = req.body;
      const result = await authService.login({ email, password });
      res.json({ message: "Login successful", ...result });
    } catch (err) { next(err); }
  }
);

router.post("/refresh", async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(400).json({ error: "Refresh token required" });
    const tokens = await authService.refreshAccessToken(refreshToken);
    res.json(tokens);
  } catch (err) { next(err); }
});

router.post("/logout", async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    await authService.logout(refreshToken);
    res.json({ message: "Logged out successfully" });
  } catch (err) { next(err); }
});

router.get("/me", authenticate, (req, res) => {
  res.json({ user: req.user });
});

router.put("/password",
  authenticate,
  [
    body("currentPassword").notEmpty(),
    body("newPassword").isLength({ min: 6 }),
  ],
  validate,
  async (req, res, next) => {
    try {
      const { currentPassword, newPassword } = req.body;
      await authService.changePassword(req.user.id, currentPassword, newPassword);
      res.json({ message: "Password changed successfully" });
    } catch (err) { next(err); }
  }
);

module.exports = router;