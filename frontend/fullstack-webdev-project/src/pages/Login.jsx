// Login page (/login): username-or-email + password form that checks the account with the backend.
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
    const { login, password } = Object.fromEntries(new FormData(form));
    setIsSubmitting(true);
    try {
      // `/api` is forwarded to the backend by the proxy in vite.config.js.
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ login, password }),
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
      // Resets password box like most sites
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
    <div className="flex flex-col justify-center">
      <div className="flex flex-1 items-center justify-center mt-15 px-4 py-8">
        <div className="card w-full max-w-md border border-base-300 bg-[#FFF1DC] p-10 shadow-sm">
          <h1 className="card-title mb-4 justify-center text-center text-2xl font-bold">
            Log in
          </h1>
          <form className="flex flex-col gap-4 mt-4" onSubmit={handleSubmit}>
            <label
              htmlFor="login-id"
              className="flex flex-col gap-2 font-medium"
            >
              Username or email
              <input
                id="login-id"
                name="login"
                autoComplete="username"
                className="w-full rounded-lg border border-gray-400 bg-white px-3 py-2"
                required
              />
            </label>
            <label
              htmlFor="login-password"
              className="flex flex-col gap-2 font-medium"
            >
              Password
              <input
                id="login-password"
                name="password"
                type="password"
                autoComplete="current-password"
                className="w-full rounded-lg border border-gray-400 bg-white px-3 py-2"
                required
              />
            </label>
            <div className="flex flex-col gap-2">
              <button
                type="submit"
                className="w-full cursor-pointer rounded-xl bg-orange-500 py-2 font-bold
                transition-shadow duration-200 hover:bg-orange-600 hover:shadow-lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Logging in…' : 'Log in'}
              </button>
              {/* "alert" makes screen readers announce errors right away; "status" waits politely
               */}
              <p
                role={isError ? 'alert' : 'status'}
                className={isError ? 'form-error' : undefined}
              >
                {message}
              </p>
            </div>
            <p className="text-center">
              No account?
              {/* explicit space; the linter wants text and link on separate lines */}
              {' '}
              <a
                href="/register"
                className="font-semibold text-blue-500 underline"
              >
                Create one
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
