// app.js — triggers: missing-security-headers
const express = require("express");
const cors = require("cors");
const session = require("express-session");

const app = express(); // ← no helmet() — triggers missing-security-headers

// Permissive CORS — triggers: permissive-cors
app.use(cors({ origin: "*", credentials: true }));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: "hardcoded_session_secret_1234", // triggers: hardcoded-secret
    resave: false,
    saveUninitialized: true,
  })
);

const authRouter   = require("./authRouter");
const adminRouter  = require("./adminRouter");
const proxyRoute   = require("./proxyRoute");
const reportRoute  = require("./reportGenerator");

app.use(authRouter);
app.use(adminRouter);
app.use(proxyRoute);
app.use(reportRoute);

// Global error handler — triggers: verbose-error-disclosure
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.stack }); // ← sends raw stack trace to client
});

app.listen(3000, () => console.log("Server running on :3000"));
