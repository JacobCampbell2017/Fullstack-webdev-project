// Shared input rules for account routes.

// 3-30 letters, digits or underscores. No "@", so a login value containing "@"
// is always an email and anything else is always a username.
const USERNAME_PATTERN = /^[A-Za-z0-9_]{3,30}$/;

function isValidUsername(username) {
  return typeof username === 'string' && USERNAME_PATTERN.test(username);
}

module.exports = { isValidUsername };
