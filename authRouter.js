// authRouter.js — triggers: missing-rate-limiting-hint, insecure-cookie-flags, open-redirect
const express = require("express");
const router  = express.Router();
const { checkCredentials } = require("./userService");
const jwt = require("jsonwebtoken");

// No rateLimit/throttle middleware near this route — triggers: missing-rate-limiting-hint
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await checkCredentials(email, password);
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

  // Cookie set without secure or httpOnly — triggers: insecure-cookie-flags
  res.cookie("authToken", token, { maxAge: 86400000 });

  // Open redirect from user-supplied query param — triggers: open-redirect
  res.redirect(req.query.returnUrl);
});

// No rate limiting on password reset either — triggers: missing-rate-limiting-hint
app.post("/api/forgot-password", async (req, res) => {
  // ... send reset email ...
  res.json({ message: "If that email exists, a reset link was sent." });
});

module.exports = router;
