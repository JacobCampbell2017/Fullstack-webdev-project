// Restaurant routes: handles queries and allows adding reviews to db
// ex. /api/restaurants will return all restaurants
const express = require('express');
const db = require('../src/db');

const router = express.Router();

// GET /api/restaurants with optional query parameters
// ex. /api/restaurants returns all restuarants
// ex. /api/restuarants?price=2 returns all restaurants with price level 2
router.get('/restaurants', async (req, res) => {
  try {
    // unpacks the query parameters that were sent in the URL
    const { cuisine, price, city } = req.query;

    // regular expressions for string input validation
    const onlyLetters = /^[A-Za-z]+$/;
    const onlyDigits = /^[1-3]$/;

    // select all restaurants from restaurants table
    let sql = 'SELECT * FROM restaurants';
    // for parameters that were entered
    const params = [];
    // for placeholders in SQL command
    // ex. cuisine = ?
    const query = [];

    // checks if query params are undefined or not with data validation
    if (cuisine) {
      if (!cuisine.match(onlyLetters)) {
        return res
          .status(400)
          .json({ error: 'No special characters or numbers allowed' });
      }
      query.push('cuisine = ?');
      params.push(cuisine);
    }

    if (price) {
      if (!price.match(onlyDigits)) {
        return res.status(400).json({ error: 'Price levels range from 1-3' });
      }
      query.push('price = ?');
      params.push(price);
    }

    if (city) {
      if (!city.match(onlyLetters)) {
        return res
          .status(400)
          .json({ error: 'No special characters or numbers allowed' });
      }
      query.push('city = ?');
      params.push(city);
    }

    // if params exist, add them to the sql command
    if (query.length > 0) {
      sql += ` WHERE ${query.join(' AND ')}`;
    }

    // returns all restaurants that match the query
    const [restaurants] = await db.query(sql, params);
    return res.json(restaurants);
  } catch (err) {
    return res.status(500).json({ message: `Error: ${err}` });
  }
});

// GET api/restaurants/:id
// ex. returns the restaurant info with the id '123'
router.get('/restaurants/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const sql = 'SELECT * FROM restaurants WHERE id = ?';
    const [restaurant] = await db.query(sql, [id]);

    // handling if nothing was returned from the query
    if (restaurant.length === 0) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }
    return res.json(restaurant[0]);
  } catch (err) {
    return res.status(500).json({ message: `Error: ${err}` });
  }
});

// GET /api/cuisines returns all cuisine types in db
router.get('/cuisines', async (req, res) => {
  // select all cuisine types from restaurant table
  const sql = 'SELECT cuisine FROM restaurants';
  try {
    const [cuisines] = await db.query(sql);
    return res.json(cuisines);
  } catch (err) {
    return res.status(500).json({ message: `Error: ${err}` });
  }
});

module.exports = router;
