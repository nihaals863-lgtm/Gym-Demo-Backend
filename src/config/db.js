import mysql from "mysql2";
import dotenv from "dotenv";
dotenv.config();

const {
  DATABASE_URL,
  DB_HOST,
  DB_USER,
  DB_PASSWORD,
  DB_NAME,
  DB_PORT,
} = process.env;

let nativePool;
if (DATABASE_URL) {
  // Allow using a full connection string (Railway provides this)
  nativePool = mysql.createPool(DATABASE_URL, {
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });
} else {
  nativePool = mysql.createPool({
    host: DB_HOST || "localhost",
    user: DB_USER || "root",
    password: DB_PASSWORD || "",
    database: DB_NAME || "gym_db",
    port: DB_PORT ? parseInt(DB_PORT, 10) : 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });
}

export const pool = nativePool.promise(); // makes pool.query() return a Promise

// Test MySQL connection with richer logging
pool
  .getConnection()
  .then((connection) => {
    console.log("✅ MySQL connected successfully!");
    connection.release();
  })
  .catch((err) => {
    console.error("❌ MySQL connection failed:", {
      code: err?.code,
      message: err?.message,
    });
  });

// // live database
// import mysql from "mysql2";
// import dotenv from "dotenv";
// dotenv.config();

// // Create a **Promise Pool directly**
// export const pool = mysql
//   .createPool({
//     host: "switchback.proxy.rlwy.net",
//     user: "root",
//     password: "LYEPuGdFNazTUxSFwrZilcKIAOlztDYo",
//     database: "railway",
//     port: 35602,
//     waitForConnections: true,
//     connectionLimit: 10,
//     queueLimit: 0,
//   })
//   .promise(); // 🔥 THIS MAKES pool.query() RETURN A PROMISE

// // Test MySQL connection
// pool
//   .getConnection()
//   .then((connection) => {
//     console.log("✅ MySQL connected successfully!");
//     connection.release();
//   })
//   .catch((err) => {
//     console.error("❌ MySQL connection failed:", err.message);
//   });
