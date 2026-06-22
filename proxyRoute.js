// proxyRoute.js — triggers: ssrf-unvalidated-fetch
const express = require("express");
const router  = express.Router();

// Outbound fetch built directly from user query param — triggers: ssrf-unvalidated-fetch
router.get("/api/proxy", async (req, res) => {
  const response = await fetch(req.query.targetUrl);
  const body = await response.text();
  res.send(body);
});

// axios variant — also triggers: ssrf-unvalidated-fetch
router.post("/api/webhook-relay", async (req, res) => {
  const result = await axios.post(req.body.callbackUrl, { event: "ping" });
  res.json(result.data);
});

module.exports = router;
