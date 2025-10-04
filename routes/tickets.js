const express = require("express");
const router = express.Router();
const db = require("../database");

// Get all tickets
router.get("/", (req, res) => {
  db.all("SELECT * FROM tickets", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Create new ticket
router.post("/", (req, res) => {
  const { title, description } = req.body;
  const created_at = new Date().toISOString();
  db.run(
    `INSERT INTO tickets (title, description, status, created_at) VALUES (?, ?, ?, ?)`,
    [title, description, "Open", created_at],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, title, description, status: "Open", created_at });
    }
  );
});

module.exports = router;
