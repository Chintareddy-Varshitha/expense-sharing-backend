const express = require("express");
const db = require("../database");
const router = express.Router();

// Create group
router.post("/", (req, res) => {
  const { name, members } = req.body;

  db.run("INSERT INTO groups (name) VALUES (?)", [name], function () {
    const groupId = this.lastID;

    members.forEach((userId) => {
      db.run(
        "INSERT INTO group_members (group_id, user_id) VALUES (?, ?)",
        [groupId, userId]
      );
    });

    res.json({ groupId });
  });
});

module.exports = router;
