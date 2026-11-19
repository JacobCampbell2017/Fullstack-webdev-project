const express = require('express');
const db = require('./db');
const restaurantRoutes = require('../routes/restaurants')

const app = express();
const PORT = 5001;

// Connects api prefix with restaurant routes 
app.use('/api', restaurantRoutes);

// Check database connection
app.get('/api/health', async (req, res) => {
  try {
    await db.query('SELECT 1');
    res.json({ db: 'ok' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ db: 'down' });
  }
});

app.listen(PORT, () => {
  console.log('Server listening on port: ', PORT);
});
