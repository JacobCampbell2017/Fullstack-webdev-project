// Login page (/login): email + password form that checks the account with the backend.
import { useState } from 'react';

// Renders the login form and shows the server's reply below the button.
export default function Login() {
  // Text shown under the button: a welcome message or an error.
  const [message, setMessage] = useState('');

  // Sends the form to POST /api/login and shows the result.
  async function handleSubmit(event) {
    // Stop the browser's default submit, which would reload the page with the password in the URL.
    event.preventDefault();
    // FormData reads each input by its `name` attribute.
    const { email, password } = Object.fromEntries(new FormData(event.currentTarget));
    try {
      // `/api` is forwarded to the backend by the proxy in vite.config.js.
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      // res.ok is true for 2xx statuses; otherwise the backend sends { error }.
      setMessage(res.ok ? `Welcome, ${data.user.username}!` : data.error);
    } catch (err) {
      console.error(err);
      // fetch only throws on network failure (e.g. backend not running).
      setMessage('Could not reach the server.');
    }
  }

  return (
    <main className="hero">
      <h1>Log in</h1>
      <form className="card login-form" onSubmit={handleSubmit}>
        <label htmlFor="login-email">
          Email
          <input id="login-email" name="email" type="email" autoComplete="username" required />
        </label>
        <label htmlFor="login-password">
          Password
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
          />
        </label>
        <div>
          <button type="submit">Log in</button>
          {/* role="status" makes screen readers announce the message */}
          <p role="status">
            {message}
          </p>
        </div>
        <p>
          No account?
          {/* explicit space; the linter wants text and link on separate lines */}
          {' '}
          <a href="/register">Create one</a>
        </p>
      </form>
    </main>
  );
}
