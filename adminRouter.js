// adminRouter.js — triggers: missing-authentication-hint
const express = require("express");
const router  = express.Router();
const db      = require("./db");

// No auth middleware applied — triggers: missing-authentication-hint
router.delete("/api/admin/users/:id", async (req, res) => {
  await db.query("DELETE FROM users WHERE id = ?", [req.params.id]);
  res.json({ deleted: req.params.id });
});

router.get("/api/admin/logs", async (req, res) => {
  const logs = await db.query("SELECT * FROM audit_logs");
  res.json(logs);
});

module.exports = router;
