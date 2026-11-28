require('dotenv').config(); // load backend/.env into process.env before anything reads it
const express = require('express');
const session = require('express-session');
const MySQLStore = require('express-mysql-session')(session);
const db = require('./db');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const restaurantRoutes = require('./routes/restaurants');

// Stop right away instead of running with no way to sign session cookies.
if (!process.env.SESSION_SECRET) {
  throw new Error('SESSION_SECRET is missing. Add it to backend/.env (see .env.example).');
}

const app = express();
const PORT = process.env.PORT || 5001;
const ONE_WEEK_MS = 7 * 24 * 60 * 60 * 1000;
const sessionStore = new MySQLStore({}, db); // reuses our connection pool

// Parse JSON request bodies into req.body (needed by the login/register routes).
app.use(express.json());
// Sessions: the browser keeps only a random ID in a cookie; the server remembers
// who that ID belongs to (req.session.userId). Must come before the routes.
// Sessions live in MySQL (a `sessions` table the store creates itself), so
// restarting the server doesn't log anyone out.
app.use(session({
  secret: process.env.SESSION_SECRET, // signs the cookie so it can't be forged
  store: sessionStore,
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

// Wait until the store has created its `sessions` table; on a fresh database,
// logins sent before then would fail.
sessionStore.onReady()
  .then(() => app.listen(PORT, () => {
    console.log('Server listening on port: ', PORT);
  }))
  .catch((err) => {
    // Rethrowing crashes the server on purpose: it can't log anyone in without the store.
    throw new Error('Session store could not start. Is MySQL running?', { cause: err });
  });
