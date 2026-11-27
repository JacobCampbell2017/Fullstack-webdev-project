// Register page (/register): form that creates a new account in the database.
import { useState } from 'react';

// Renders the sign-up form and shows the server's reply below the button.
export default function Register() {
  // Text shown under the button: a success message or an error (e.g. email already used).
  const [message, setMessage] = useState('');

  // Sends the form to POST /api/register; the backend hashes the password before saving.
  async function handleSubmit(event) {
    // Stop the browser's default submit, which would reload the page with the password in the URL.
    event.preventDefault();
    // FormData reads each input by its `name` attribute.
    const { username, email, password } = Object.fromEntries(new FormData(event.currentTarget));
    try {
      // `/api` is forwarded to the backend by the proxy in vite.config.js.
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password }),
      });
      const data = await res.json();
      // res.ok is true for 2xx statuses; otherwise the backend sends { error }.
      setMessage(res.ok ? `Account created for ${data.user.username}. Please log in.` : data.error);
    } catch (err) {
      console.error(err);
      // fetch only throws on network failure (e.g. backend not running).
      setMessage('Could not reach the server.');
    }
  }

  return (
    <main className="hero auth-page">
      <h1>Create account</h1>
      <form className="card login-form" onSubmit={handleSubmit}>
        <label htmlFor="register-username">
          Username
          <input id="register-username" name="username" autoComplete="username" required />
        </label>
        <label htmlFor="register-email">
          Email
          <input id="register-email" name="email" type="email" autoComplete="email" required />
        </label>
        <label htmlFor="register-password">
          Password
          <input
            id="register-password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
          />
        </label>
        <div>
          <button type="submit">Create account</button>
          {/* role="status" makes screen readers announce the message */}
          <p role="status">
            {message}
          </p>
        </div>
        <p>
          Already have an account?
          {/* explicit space; the linter wants text and link on separate lines */}
          {' '}
          <a href="/login">Log in</a>
        </p>
      </form>
    </main>
  );
}
