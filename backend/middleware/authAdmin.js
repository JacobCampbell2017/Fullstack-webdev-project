const db = require('../src/db');

// Function to check whether a user has the admin role or not
// this is for the POST /restaurants endpoint to guarantee only
// admins can add restaurants into the database
const authAdmin = async function authUserIsAnAdmin(req, res, next) {
  try {
    // Checks if a user is logged in
    if (!req.session.userId) {
      return res.status(401).json({ message: 'You are not logged in.' });
    }

    // Retrives role of user with a specific id
    const sql = 'SELECT user_role FROM users WHERE id = ?';
    const [user] = await db.query(sql, req.session.userId);

    // Checks if the user id stored in the session correlates to an existing user
    if (user.length === 0) {
      return res.status(403).json({ message: 'Invalid session' });
    }

    // Checks if the user is an admin
    if (user[0].user_role !== 'admin') {
      return res
        .status(403)
        .json({ message: 'You are not authorized to view this page' });
    }

    return next();
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: 'Error: unable to verify user role' });
  } 
};

module.exports = authAdmin;
