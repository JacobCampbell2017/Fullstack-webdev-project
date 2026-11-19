// Login page (/login): email + password form that checks the account with the backend.
import { useState } from 'react';

// Renders the login form and shows the server's reply below the button.
export default function Login() {
  // Text shown under the button: a welcome message or an error.
  const [message, setMessage] = useState('');
  // True when `message` is an error, so it can be shown in red.
  const [isError, setIsError] = useState(false);
  // True while waiting for the server, so the button can't be clicked twice.
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sends the form to POST /api/login and shows the result.
  async function handleSubmit(event) {
    // Stop the browser's default submit, which would reload the page with the password in the URL.
    event.preventDefault();
    // Save the form now: React sets event.currentTarget to null once we `await` below.
    const form = event.currentTarget;
    // FormData reads each input by its `name` attribute.
    const { email, password } = Object.fromEntries(new FormData(form));
    setIsSubmitting(true);
    try {
      // `/api` is forwarded to the backend by the proxy in vite.config.js.
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      // res.ok is true for 2xx statuses; otherwise the backend sends { error }.
      if (res.ok) {
        // Logged in: the session cookie is set, so go to their profile page.
        window.location.href = `/users/${encodeURIComponent(data.user.username)}`;
        return;
      }
      setMessage(data.error);
      setIsError(true);
      // Like most sites: keep the email, clear the password and put the cursor back in it.
      form.elements.password.value = '';
      form.elements.password.focus();
    } catch (err) {
      console.error(err);
      // fetch only throws on network failure (e.g. backend not running).
      setMessage('Could not reach the server.');
      setIsError(true);
    } finally {
      // Runs after success or failure, so the button always comes back.
      setIsSubmitting(false);
    }
  }

  return (
    <main className="hero auth-page">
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
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Logging in…' : 'Log in'}
          </button>
          {/* "alert" makes screen readers announce errors right away; "status" waits politely */}
          <p role={isError ? 'alert' : 'status'} className={isError ? 'form-error' : undefined}>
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
