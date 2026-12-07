const express = require('express');
const db = require('../db');

const router = express.Router();

// GET all reviews
router.get('/reviews', async (req, res) => {
  try {
    const [reviews] = await db.query('SELECT * FROM reviews');
    res.json(reviews);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching reviews' });
  }
});
// POST a new review
router.post('/reviews', async (req, res) => {
  try {
    const {
      user_id,
      restaurant_id,
      rating,
      body,
    } = req.body;

    // Check required fields
    if (!user_id || !restaurant_id || !rating) {
      return res.status(400).json({
        message: 'user_id, restaurant_id, and rating are required',
      });
    }

    const sql = `
      INSERT INTO reviews (user_id, restaurant_id, rating, body)
      VALUES (?, ?, ?, ?)
    `;

    await db.query(sql, [
      user_id,
      restaurant_id,
      rating,
      body,
    ]);

    res.status(201).json({
      message: 'Review added successfully',
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: 'Error adding review',
    });
  }
});
module.exports = router;