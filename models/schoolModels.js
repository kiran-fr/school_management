const db = require("../config/db");

async function addSchool(name, address, latitude, longitude) {
  const query = `INSERT INTO schools (name,address,latitude,longitude) VALUES ($1,$2,$3,$4) RETURNING *`;
  const values = [name, address, latitude, longitude];
  const data = await db.query(query, values);
  return data?.rows;
}

async function getAllSchols() {
  const result = await db.query("SELECT * FROM schools");
  console.log("result_data", result);
  return result?.rows;
}

module.exports = { addSchool, getAllSchols };
