require('dotenv').config(); // load backend/.env into process.env before anything reads it
const cors = require('cors');
const express = require('express');
const session = require('express-session');
const db = require('./db');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const restaurantRoutes = require('./routes/restaurants');
const reviewRoutes = require('./routes/reviews');
const feedRoutes = require('./routes/feed');

// Stop right away instead of running with no way to sign session cookies.
if (!process.env.SESSION_SECRET) {
  throw new Error('SESSION_SECRET is missing. Add it to backend/.env (see .env.example).');
}

const app = express();
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));
const PORT = process.env.PORT || 5001;
const ONE_WEEK_MS = 7 * 24 * 60 * 60 * 1000;

// Parse JSON request bodies into req.body (needed by the login/register routes).
app.use(express.json());
// Sessions: the browser keeps only a random ID in a cookie; the server remembers
// who that ID belongs to (req.session.userId). Must come before the routes.
// restarting the server logs everyone out as memory is stored in server
app.use(session({
  secret: process.env.SESSION_SECRET, // signs the cookie so it can't be forged
  resave: false, // don't re-save sessions that didn't change
  saveUninitialized: false, // no cookie until someone actually logs in
  cookie: {
    httpOnly: true, // page JavaScript can't read the cookie
    sameSite: 'lax', // other sites can't send it along with their requests
    maxAge: ONE_WEEK_MS, // Value can change, I doubt we will use this long in practice
  },
}));
// Account routes, prefixed with /api (e.g. /api/login).
app.use('/api', authRoutes);
// Profile routes (e.g. /api/users/jacob).
app.use('/api/users', userRoutes);
// Connects api prefix with restaurant routes
app.use('/api', restaurantRoutes);
app.use('/api', reviewRoutes);
// Logged-in user's feed (/api/feed).
app.use('/api/feed', feedRoutes);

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
