const mysql = require("mysql2");

const db = mysql.createPool({
  host: "db4free.net",
  user: "mada123",
  password: "Mada@123",
  database: "testqwe"
});

module.exports = db;
