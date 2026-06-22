// authMiddleware.js — triggers: jwt-decode-without-verify, jwt-none-algorithm
const jwt = require("jsonwebtoken");

function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "No token" });

  // Using decode instead of verify — signature is NEVER checked
  // triggers: jwt-decode-without-verify
  const payload = jwt.decode(token);
  req.user = payload;
  next();
}

function verifyToken(token) {
  // 'none' is explicitly allowed — triggers: jwt-none-algorithm
  return jwt.verify(token, process.env.JWT_SECRET, {
    algorithms: ["none", "HS256"],
  });
}

module.exports = { authenticate, verifyToken };
