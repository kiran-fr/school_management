const { Pool } = require("pg");
const dotenv = require("dotenv");
dotenv.config();

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  ssl: {
    rejectUnauthorized: false, // <== THIS IS CRITICAL FOR Neon
  },
});

pool.connect((err) => {
  if (err) {
    console.error("Failed to connect to PostgreSQL:", err.message);
  } else {
    console.log("Connected to PostgreSQL successfully!");
  }
});

module.exports = pool;
