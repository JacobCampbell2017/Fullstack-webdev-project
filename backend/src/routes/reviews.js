const express = require('express');
const db = require('../db');

const router = express.Router();

// GET all reviews
router.get('/reviews', async (req, res) => {
  try {
    const [reviews] = await db.query('SELECT * FROM reviews');
    return res.json(reviews);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Error fetching reviews' });
  }
});

// GET reviews from a specific user
router.get('/reviews/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const sql = 'SELECT * FROM reviews WHERE user_id = ?';
    const [reviews] = await db.query(sql, [userId]);

    // Handling if nothing was returned from the query
    if (reviews.length === 0) {
      return res.status(404).json({ message: 'No reviews posted yet' });
    }
    return res.json(reviews);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Error fetching reviews' });
  }
});

// GET reviews for a specific restaurant
router.get('/reviews/restaurant/:restaurantId', async (req, res) => {
  try {
    const { restaurantId } = req.params;
    const sql = 'SELECT * FROM reviews WHERE restaurant_id = ?';
    const [reviews] = await db.query(sql, [restaurantId]);

    return res.json(reviews);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Error fetching reviews' });
  }
});

// POST a new review
router.post('/reviews', async (req, res) => {
  try {
    // The homepage card sends restaurant_id
    const { restaurant_id: restaurantId, rating, body } = req.body || {};
    // Get the logged in user from the session
    const { userId } = req.session;

    // Get the username of the logged in user
    const sqlUsername = 'SELECT username FROM users WHERE id = ?';
    const [users] = await db.query(sqlUsername, [userId]);

    // Check if user is logged in
    if (!userId || users.length === 0) {
      return res.status(401).json({
        message: 'You must be logged in to post a review',
      });
    }
    // Check required fields
    if (!restaurantId || !rating) {
      return res.status(400).json({
        message: 'restaurant_id and rating are required',
      });
    }
    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        message: 'Rating must be between 1 and 5',
      });
    }

    const sql = `
      INSERT INTO reviews (user_id, username, restaurant_id, rating, body)
      VALUES (?, ?, ?, ?, ?)
    `;

    await db.query(sql, [
      userId,
      users[0].username,
      restaurantId,
      rating,
      body,
    ]);

    return res.status(201).json({
      message: 'Review added successfully',
    });
  } catch (err) {
    // UNIQUE (user_id, restaurant_id) in schema.sql
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'You already reviewed this restaurant' });
    }
    console.error(err);
    return res.status(500).json({
      message: 'Error adding review',
    });
  }
});

module.exports = router;
