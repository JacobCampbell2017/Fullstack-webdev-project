// Home feed recent reviews from the people the logged-in user follows.
const express = require('express');
const db = require('../db');
const requireAuth = require('../../middleware/requireAuth');

const router = express.Router();
const PAGE_SIZE = 10;

// GET /api/feed?offset=0  Returns { reviews, hasMore }. Their own reviews are included too.
router.get('/', requireAuth, async (req, res) => {
  const offset = Number(req.query.offset || 0);
  if (!Number.isInteger(offset) || offset < 0) {
    return res.status(400).json({ error: 'offset must be a whole number of 0 or more.' });
  }

  try {
    // Asks for one extra row; if it comes back, there is another page.
    const [rows] = await db.query(
      `SELECT r.id, r.rating, r.body, r.created_at AS createdAt,
              u.username, rest.id AS restaurantId, rest.name AS restaurantName,
              rest.image_url AS restaurantImage
       FROM reviews r
       JOIN users u ON u.id = r.user_id
       JOIN restaurants rest ON rest.id = r.restaurant_id
       WHERE r.user_id = ?
          OR r.user_id IN (SELECT followee_id FROM follows WHERE follower_id = ?)
       ORDER BY r.created_at DESC, r.id DESC
       LIMIT ? OFFSET ?`,
      [req.session.userId, req.session.userId, PAGE_SIZE + 1, offset],
    );
    return res.json({ reviews: rows.slice(0, PAGE_SIZE), hasMore: rows.length > PAGE_SIZE });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Something went wrong. Try again later.' });
  }
});

module.exports = router;
