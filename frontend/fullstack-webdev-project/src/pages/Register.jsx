// Register page (/register): form that creates a new account in the database.
import { useState } from 'react';

// Renders the sign-up form and shows the server's reply below the button.
export default function Register() {
  // Error shown under the button (e.g. email already used). Success redirects instead.
  const [message, setMessage] = useState('');
  // True while waiting for the server, so the button can't be clicked twice.
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sends the form to POST /api/register; the backend hashes the password before saving.
  async function handleSubmit(event) {
    // Stop the browser's default submit, which would reload the page with the password in the URL.
    event.preventDefault();
    // FormData reads each input by its `name` attribute.
    const { username, email, password } = Object.fromEntries(new FormData(event.currentTarget));
    setIsSubmitting(true);
    try {
      // `/api` is forwarded to the backend by the proxy in vite.config.js.
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password }),
      });
      const data = await res.json();
      // res.ok is true for 2xx statuses; otherwise the backend sends { error }.
      if (res.ok) {
        // The backend logs new accounts in, so go straight to their profile.
        window.location.href = `/users/${encodeURIComponent(data.user.username)}`;
        return;
      }
      setMessage(data.error);
    } catch (err) {
      console.error(err);
      // fetch only throws on network failure (e.g. backend not running).
      setMessage('Could not reach the server.');
    } finally {
      // Runs after success or failure, so the button always comes back.
      setIsSubmitting(false);
    }
  }

  return (
    <main className="hero auth-page">
      <h1>Create account</h1>
      <form className="card login-form" onSubmit={handleSubmit}>
        <label htmlFor="register-username">
          Username
          {/* Same rule as backend/src/validation.js; the browser checks it before sending */}
          <input
            id="register-username"
            name="username"
            autoComplete="username"
            pattern="[A-Za-z0-9_]{3,30}"
            title="3-30 characters: letters, numbers or underscores"
            required
          />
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
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Creating account…' : 'Create account'}
          </button>
          {/* "alert" makes screen readers announce errors right away; "status" waits politely */}
          <p role={message ? 'alert' : 'status'} className={message ? 'form-error' : undefined}>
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
