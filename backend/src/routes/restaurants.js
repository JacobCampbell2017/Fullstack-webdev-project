// Restaurant routes: handles queries and allows adding reviews to db
// ex. /api/restaurants will return all restaurants
const express = require('express');
const db = require('../db');
const authAdmin = require('../../middleware/authAdmin');

const router = express.Router();

// GET /api/restaurants with optional query parameters
// ex. /api/restaurants returns all restuarants
// ex. /api/restuarants?price=2 returns all restaurants with price level 2
router.get('/restaurants', async (req, res) => {
  try {
    // unpacks the query parameters that were sent in the URL
    const { cuisine, price, city } = req.query;

    // Regular expressions for string input validation
    const onlyLetters = /^[A-Za-z\s']+$/; // names, city, cuisine
    const onlyDigits = /^[1-3]$/; // price

    // Select all restaurants from restaurants table
    let sql = 'SELECT * FROM restaurants';
    // For parameters that were entered
    const params = [];
    // For placeholders in SQL command
    // ex. cuisine = ?
    const query = [];

    // Checks if query params are undefined or not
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

    // If params exist, add them to the sql command
    if (query.length > 0) {
      sql += ` WHERE ${query.join(' AND ')}`;
    }

    // Returns all restaurants that match the query
    const [restaurants] = await db.query(sql, params);
    return res.json(restaurants);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Error fetching restuarants' });
  }
});

// GET api/restaurants/:id
// ex. returns the restaurant info with the id '123'
router.get('/restaurants/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const sql = 'SELECT * FROM restaurants WHERE id = ?';
    const [restaurant] = await db.query(sql, [id]);

    // Handling if nothing was returned from the query
    if (restaurant.length === 0) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }
    return res.json(restaurant[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Error fetching restuarants' });
  }
});

// GET /api/cuisines returns all cuisine types in db
router.get('/cuisines', async (req, res) => {
  // Select all cuisine types from restaurant table
  const sql = 'SELECT DISTINCT cuisine FROM restaurants';
  try {
    const [cuisines] = await db.query(sql);
    return res.json(cuisines);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Error fetching cuisines' });
  }
});

// POST /api/restaurants adds one restaurant into the db
// only users with the 'admin' role are allowed to add restaurants
// authAdmin is middleware to authenticate if a user is an admin
// before allowing them to view the endpoint and add to the database
router.post('/restaurants', authAdmin, async (req, res) => {
  try {
    const {
      price, name, city, address, cuisine, imageUrl,
    } = req.body || {};
    const sql = 'INSERT INTO restaurants (price, name, city, address, cuisine, image_url) '
      + 'VALUES (?, ?, ?, ?, ?, ?)';
    const params = [];

    // Regular expressions for string input validation
    const onlyLetters = /^[A-Za-z\s']+$/; // name, city, cuisine
    const onlyDigits = /^[1-3]$/; // price
    const lettersAndDigits = /^[A-Za-z0-9\s.'#]+$/; // address

    // Validation for fields before they're entered into db
    if (!price || !name || !city || !address || !cuisine) {
      return res.status(400).json({ error: 'All fields must be filled out' });
    }
    // String() so a number like 2 is checked the same as "2"
    if (!String(price).match(onlyDigits)) {
      return res.status(400).json({ error: 'Price levels range from 1-3' });
    }
    if (
      !name.match(onlyLetters)
      || !city.match(onlyLetters)
      || !address.match(lettersAndDigits)
      || !cuisine.match(onlyLetters)
    ) {
      return res
        .status(400)
        .json({ error: 'No special characters or numbers allowed' });
    }
    // Optional image link (path or https)
    if (imageUrl && !/^(\/|https?:\/\/)\S{1,250}$/.test(imageUrl)) {
      return res.status(400).json({ error: 'Image must be a /path or an http(s) link' });
    }

    // Add fields into the params array
    params.push(price);
    params.push(name);
    params.push(city);
    params.push(address);
    params.push(cuisine);
    params.push(imageUrl || null);

    // Add restaurant into the db
    const [result] = await db.query(sql, params);
    return res
      .status(201)
      .json({ id: result.insertId, message: 'Successfully created restaurant' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Error adding restaurant' });
  }
});

// DELETE /api/restaurants/:id removes one restaurant (admins only).
// Its reviews are deleted with it (ON DELETE CASCADE in schema.sql).
router.delete('/restaurants/:id', authAdmin, async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM restaurants WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Restaurant not found' });
    }
    return res.json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Error removing restaurant' });
  }
});

module.exports = router;
