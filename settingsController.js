// settingsController.js — triggers: prototype-pollution
const merge   = require("lodash/merge");
const express = require("express");
const router  = express.Router();

// Merging raw req.body into an object — triggers: prototype-pollution
// Attacker can send { "__proto__": { "isAdmin": true } }
router.post("/api/settings", (req, res) => {
  const userSettings = merge({}, req.body.preferences);
  req.session.settings = userSettings;
  res.json({ saved: true });
});

// Extend variant — triggers: prototype-pollution
router.put("/api/profile", (req, res) => {
  const profile = extend({}, req.query.updates);
  res.json(profile);
});

module.exports = router;
