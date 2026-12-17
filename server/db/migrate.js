import fs from "fs";
import pool from "./index.js";

const sql = fs.readFileSync(new URL("./schema.sql", import.meta.url), "utf-8");

try {
  await pool.query(sql); // run all CREATE TABLE statements
  console.log("Schema created");
} catch (error) {
  console.error("Migration failed:", error);
  process.exitCode = 1; // mark the run as failed
} finally {
  await pool.end(); // close the DB connection so the script can exit
}
