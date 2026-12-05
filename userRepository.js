// userRepository.js — triggers: unsafe-sql-construction, weak-hash-algorithm
const db   = require("./db");
const md5  = require("md5"); // triggers: weak-hash-algorithm

async function findUserByEmail(email) {
  // String interpolation in SQL — triggers: unsafe-sql-construction
  const query = `SELECT * FROM users WHERE email = '${email}'`;
  return db.raw(query);
}

async function createUser(username, password) {
  // MD5 password hashing — triggers: weak-hash-algorithm
  const hash = md5(password + username);

  const query =
    "INSERT INTO users (username, password_hash) VALUES ('" +
    username +
    "', '" +
    hash +
    "')"; // triggers: unsafe-sql-construction
  return db.raw(query);
}

module.exports = { findUserByEmail, createUser };
