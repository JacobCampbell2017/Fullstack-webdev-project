// Profile routes. server.js mounts these under /api/users,
// so '/:username' here is reached at /api/users/jacob.
const express = require('express');
const db = require('../db');

const router = express.Router();

// GET /api/users/:username  Public profile info. Anyone can view it, logged in or not.
router.get('/:username', async (req, res) => {
  try {
    // This data is public, no sensitive info
    const [rows] = await db.query(
      'SELECT username, created_at FROM users WHERE username = ?',
      [req.params.username],
    );
    if (!rows[0]) {
      return res.status(404).json({ error: 'User not found.' });
    }
    return res.json({ user: { username: rows[0].username, joinedAt: rows[0].created_at } });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Something went wrong. Try again later.' });
  }
});

module.exports = router;
