// Password hashing and checking with Node's built-in scrypt (no extra packages).
// Uses scrypt, randomBytes and timingSafeEqual from the Node.js crypto docs:
// https://nodejs.org/api/crypto.html
// scrypt is one of the password-hashing algorithms OWASP recommends:
// https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
const crypto = require('node:crypto');
const { promisify } = require('node:util');

// crypto.scrypt uses callbacks; promisify lets us `await` it instead.
const scrypt = promisify(crypto.scrypt);
// Length of the hash in bytes (128 hex characters once stored).
const KEY_LENGTH = 64;

// Returns "<salt>:<hash>" (both hex) to save in users.password_hash.
async function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const key = await scrypt(password, salt, KEY_LENGTH);
  return `${salt}:${key.toString('hex')}`;
}

// Returns true if `password` matches the "<salt>:<hash>" string from the database.
async function verifyPassword(password, stored) {
  const [salt, hashHex] = String(stored).split(':');
  if (!salt || !hashHex) return false;
  const key = await scrypt(password, salt, KEY_LENGTH);
  const storedKey = Buffer.from(hashHex, 'hex');
  // Constant-time compare; it throws on unequal lengths, hence the length check.
  return storedKey.length === key.length && crypto.timingSafeEqual(key, storedKey);
}

module.exports = { hashPassword, verifyPassword };
