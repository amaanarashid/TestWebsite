const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// Add Todo
app.post("/add", (req, res) => {
  const { text } = req.body;
  db.query("INSERT INTO todos (text) VALUES (?)", [text], (err) => {
    if (err) return res.status(500).json({ error: "DB error" });
    res.json({ message: "Todo added" });
  });
});

// Get Todos
app.get("/todos", (req, res) => {
  db.query("SELECT * FROM todos", (err, rows) => {
    if (err) return res.status(500).json({ error: "DB error" });
    res.json(rows);
  });
});

app.listen(5000, () => console.log("Backend running on 5000"));
