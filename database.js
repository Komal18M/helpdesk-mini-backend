const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./helpdesk.db", (err) => {
  if (err) {
    console.error("Error opening database:", err.message);
  } else {
    console.log("Connected to SQLite database.");
    db.run(`CREATE TABLE IF NOT EXISTS tickets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      description TEXT,
      status TEXT,
      created_at TEXT
    )`);
  }
});

module.exports = db;
