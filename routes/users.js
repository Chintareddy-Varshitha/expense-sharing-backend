const express = require("express");
const db = require("../database");
const router = express.Router();

// Create user
router.post("/", (req, res) => {
  const { name } = req.body;
  db.run("INSERT INTO users (name) VALUES (?)", [name], function () {
    res.json({ userId: this.lastID });
  });
});

// Get all users
router.get("/", (req, res) => {
  db.all("SELECT * FROM users", [], (err, rows) => {
    res.json(rows);
  });
});

module.exports = router;
