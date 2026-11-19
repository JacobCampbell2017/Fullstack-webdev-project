const express = require('express');
const db = require('./db');
const authRoutes = require('./routes/auth');

const app = express();
const PORT = 5000;

// Parse JSON request bodies into req.body (needed by the login/register routes).
app.use(express.json());
// Login/register routes, prefixed with /api (e.g. /api/login).
app.use('/api', authRoutes);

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
