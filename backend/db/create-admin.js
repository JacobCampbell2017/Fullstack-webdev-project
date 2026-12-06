// Creates the admin account from ADMIN_USERNAME / ADMIN_EMAIL / ADMIN_PASSWORD in backend/.env.
// Run with `npm run create-admin` from backend/. Safe to run again: an existing account keeps
// its password and is just made an admin.
const db = require('../src/db');
const { hashPassword } = require('../src/passwords');
const { isValidUsername } = require('../src/validation');

async function createAdmin() {
  const { ADMIN_USERNAME: username, ADMIN_EMAIL: email, ADMIN_PASSWORD: password } = process.env;
  if (!username || !email || !password) {
    throw new Error('Set ADMIN_USERNAME, ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env.');
  }
  if (!isValidUsername(username)) {
    throw new Error('ADMIN_USERNAME must be 3-30 letters, numbers or underscores.');
  }

  const [rows] = await db.query('SELECT id FROM users WHERE username = ?', [username]);
  if (rows[0]) {
    await db.query("UPDATE users SET user_role = 'admin' WHERE id = ?", [rows[0].id]);
    console.log(`"${username}" already exists; it is an admin and its password is unchanged.`);
    return;
  }
  await db.query(
    "INSERT INTO users (username, email, password_hash, user_role) VALUES (?, ?, ?, 'admin')",
    [username, email, await hashPassword(password)],
  );
  console.log(`Created admin "${username}".`);
}

createAdmin()
  .catch((err) => {
    console.error(err.message);
    process.exitCode = 1;
  })
  .finally(() => db.end()); // close the pool so the script can exit
