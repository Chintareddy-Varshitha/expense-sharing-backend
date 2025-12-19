const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./expenses.db", (err) => {
  if (err) console.error(err.message);
  else console.log("Connected to SQLite DB");
});

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS groups (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS group_members (
      group_id INTEGER,
      user_id INTEGER
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      group_id INTEGER,
      paid_by INTEGER,
      amount REAL,
      split_type TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS balances (
      from_user INTEGER,
      to_user INTEGER,
      amount REAL
    )
  `);
});

module.exports = db;
