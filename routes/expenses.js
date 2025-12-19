const express = require("express");
const db = require("../database");
const router = express.Router();

router.post("/", (req, res) => {
  const { group_id, paid_by, amount, split_type, splits } = req.body;

  if (!group_id || !paid_by || !amount || !split_type || !splits) {
    return res.status(400).json({ error: "Invalid input" });
  }

  // Save expense
  db.run(
    "INSERT INTO expenses (group_id, paid_by, amount, split_type) VALUES (?, ?, ?, ?)",
    [group_id, paid_by, amount, split_type]
  );

  splits.forEach((split) => {
    let share = 0;

    // 1️⃣ Equal Split
    if (split_type === "equal") {
      share = amount / splits.length;
    }

    // 2️⃣ Exact Split
    if (split_type === "exact") {
      share = split.amount;
    }

    // 3️⃣ Percentage Split
    if (split_type === "percentage") {
      share = (amount * split.percentage) / 100;
    }

    // Store balance (ignore payer)
    if (split.user_id !== paid_by && share > 0) {
      db.run(
        "INSERT INTO balances (from_user, to_user, amount) VALUES (?, ?, ?)",
        [split.user_id, paid_by, share]
      );
    }
  });

  res.json({
    message: "Expense added successfully",
    split_type
  });
});

module.exports = router;
