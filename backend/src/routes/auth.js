// Account routes: login and register. server.js mounts these under /api,
// so '/login' here is reached at /api/login.
const express = require('express');
const db = require('../db');
const { hashPassword, verifyPassword } = require('../passwords');
const { isValidUsername } = require('../validation');

const router = express.Router();

// Logs this browser in as `userId`. A fresh session ID on login means an ID
// someone planted before login can't be reused.
async function startSession(req, userId) {
  await new Promise((resolve, reject) => {
    req.session.regenerate((err) => (err ? reject(err) : resolve()));
  });
  // Remember who this browser is; express-session saves it when the response is sent.
  req.session.userId = userId;
}

// POST /api/login  body: { login, password }  `login` is a username or an email.
router.post('/login', async (req, res) => {
  // req.body is undefined when the request isn't JSON, hence `|| {}`.
  const { login, password } = req.body || {};
  // typeof checks reject non-text values (numbers, objects) sent by a hand-made request.
  if (typeof login !== 'string' || typeof password !== 'string' || !login || !password) {
    return res.status(400).json({ error: 'Username or email and password are required.' });
  }
  // Usernames can't contain "@" (see validation.js), so this picks the right column.
  const column = login.includes('@') ? 'email' : 'username';

  try {
    // `?` placeholders let mysql2 escape the value, which prevents SQL injection.
    // db.query returns [rows, fields]; we only need the rows.
    const [rows] = await db.query(
      // `column` is one of two fixed names above, never user input, so it's safe in the SQL.
      `SELECT id, username, user_role, password_hash FROM users WHERE ${column} = ?`,
      [login],
    );
    const user = rows[0]; // undefined if no account matches
    // Same message for unknown account and wrong password, so attackers can't probe for accounts.
    if (!user || !(await verifyPassword(password, user.password_hash))) {
      return res.status(401).json({ error: 'Invalid username/email or password.' });
    }
    await startSession(req, user.id);
    // Only send back safe fields, never password_hash.
    return res.json({ user: { id: user.id, username: user.username, user_role: user.user_role } });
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
  if (!isValidUsername(username)) {
    return res.status(400).json({
      error: 'Username must be 3-30 characters: letters, numbers or underscores.',
    });
  }

  try {
    const passwordHash = await hashPassword(password);
    const [result] = await db.query(
      'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)',
      [username, email, passwordHash],
    );
    // Log the new account in right away. insertId is the new row's AUTO_INCREMENT id.
    await startSession(req, result.insertId);
    // 201 = "created". New accounts always get the schema's default role.
    return res.status(201).json({ user: { id: result.insertId, username, user_role: 'user' } });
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

// POST /api/logout  Ends the session on the server and deletes the browser's cookie.
router.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Could not log out. Try again.' });
    }
    // 'connect.sid' is express-session's default cookie name.
    res.clearCookie('connect.sid');
    return res.json({ ok: true });
  });
});

// GET /api/me  Who is logged in on this browser? 401 if nobody.
router.get('/me', async (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Not logged in.' });
  }
  try {
    const [rows] = await db.query(
      'SELECT id, username, user_role FROM users WHERE id = ?',
      [req.session.userId],
    );
    // The account may have been deleted since they logged in.
    if (!rows[0]) {
      return res.status(401).json({ error: 'Not logged in.' });
    }
    return res.json({ user: rows[0] });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Something went wrong. Try again later.' });
  }
});

module.exports = router;
