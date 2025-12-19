const express = require("express");
const db = require("../database");
const router = express.Router();

// Get balances
router.get("/:userId", (req, res) => {
  const userId = req.params.userId;

  db.all(
    "SELECT * FROM balances WHERE from_user = ? OR to_user = ?",
    [userId, userId],
    (err, rows) => {
      res.json(rows);
    }
  );
});

module.exports = router;
