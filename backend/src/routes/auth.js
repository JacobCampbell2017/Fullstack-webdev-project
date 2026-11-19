// Account routes: login and register. server.js mounts these under /api,
// so '/login' here is reached at /api/login.
const express = require('express');
const db = require('../db');
const { hashPassword, verifyPassword } = require('../passwords');

const router = express.Router();

// POST /api/login  body: { email, password }
router.post('/login', async (req, res) => {
  // req.body is undefined when the request isn't JSON, hence `|| {}`.
  const { email, password } = req.body || {};
  // typeof checks reject non-text values (numbers, objects) sent by a hand-made request.
  if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  try {
    // `?` placeholders let mysql2 escape the value, which prevents SQL injection.
    // db.query returns [rows, fields]; we only need the rows.
    const [rows] = await db.query(
      'SELECT id, username, password_hash FROM users WHERE email = ?',
      [email],
    );
    const user = rows[0]; // undefined if no account has this email
    // Same message for unknown email and wrong password, so attackers can't probe for accounts.
    if (!user || !(await verifyPassword(password, user.password_hash))) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }
    // Only send back safe fields, never password_hash.
    return res.json({ user: { id: user.id, username: user.username } });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Something went wrong. Try again later.' });
  }
});

// POST /api/register  body: { username, email, password }
router.post('/register', async (req, res) => {
  const { username, email, password } = req.body || {};
  const fields = [username, email, password];
  if (fields.some((field) => typeof field !== 'string' || !field)) {
    return res.status(400).json({ error: 'Username, email and password are required.' });
  }

  try {
    const passwordHash = await hashPassword(password);
    const [result] = await db.query(
      'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)',
      [username, email, passwordHash],
    );
    // 201 = "created". insertId is the new row's AUTO_INCREMENT id.
    return res.status(201).json({ user: { id: result.insertId, username } });
  } catch (err) {
    // username and email are UNIQUE in the schema, so MySQL rejects duplicates.
    // Its message ends with the column that clashed: "... for key 'users.email'".
    // Error codes: https://dev.mysql.com/doc/mysql-errors/8.4/en/server-error-reference.html
    if (err.code === 'ER_DUP_ENTRY') {
      const error = err.sqlMessage.endsWith("email'")
        ? 'An account with that email already exists.'
        : 'That username is already taken.';
      return res.status(409).json({ error });
    }
    console.error(err);
    return res.status(500).json({ error: 'Something went wrong. Try again later.' });
  }
});

module.exports = router;
