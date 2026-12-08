const express = require("express");
const db = require("../db");

const router = express.Router();

// GET all reviews
router.get("/reviews", async (req, res) => {
  try {
    const [reviews] = await db.query("SELECT * FROM reviews");
    res.json(reviews);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching reviews" });
  }
});

// GET reviews from a specific user
router.get("/reviews/:user_id", async (req, res) => {
  try {
    const { user_id } = req.params;
    const sql = "SELECT * FROM reviews WHERE user_id = ?";
    const [reviews] = await db.query(sql, [user_id]);

    // Handling if nothing was returned from the query
    if (reviews.length === 0) {
      return res.status(404).json({ message: "No reviews posted yet" });
    }
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Error fetching reviews" });
  }
});

// GET reviews for a specific restaurant
router.get("/reviews/restaurant/:restaurant_id", async (req, res) => {
  try {
    const { restaurant_id } = req.params;
    const sql = "SELECT * FROM reviews WHERE restaurant_id = ?";
    const [reviews] = await db.query(sql, [restaurant_id]);
    
    return res.json(reviews);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Error fetching reviews" });
  }
});

// POST a new review
router.post("/reviews", async (req, res) => {
  try {
    const { user_id, restaurant_id, rating, body } = req.body;

    // Check required fields
    if (!user_id || !restaurant_id || !rating) {
      return res.status(400).json({
        message: "user_id, restaurant_id, and rating are required",
      });
    }

    const sql = `
      INSERT INTO reviews (user_id, restaurant_id, rating, body)
      VALUES (?, ?, ?, ?)
    `;

    await db.query(sql, [user_id, restaurant_id, rating, body]);

    res.status(201).json({
      message: "Review added successfully",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Error adding review",
    });
  }
});

module.exports = router;
