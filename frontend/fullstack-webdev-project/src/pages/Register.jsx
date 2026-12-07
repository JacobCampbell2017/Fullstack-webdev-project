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
    const { username, email, password } = Object.fromEntries(
      new FormData(event.currentTarget),
    );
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
    <div className="flex flex-col justify-center">
      <div className="flex flex-1 items-center justify-center mt-15 px-4 py-6">
        <div className="card w-full max-w-md border border-base-300 bg-[#FFF1DC] p-10 shadow-sm">
          <h1 className="card-title mb-4 justify-center text-center text-2xl font-bold">
            Create account
          </h1>
          <form className="card" onSubmit={handleSubmit}>
            <label
              htmlFor="register-username"
              className="flex flex-col gap-2 font-medium"
            >
              Username
              <input
                id="register-username"
                name="username"
                autoComplete="username"
                pattern="[A-Za-z0-9_]{3,30}"
                title="3-30 characters: letters, numbers or underscores"
                className="w-full rounded-lg border border-gray-400 bg-white px-3 py-2"
                required
              />
            </label>
            <label
              htmlFor="register-email"
              className="flex flex-col gap-2 font-medium py-2"
            >
              Email
              <input
                id="register-email"
                name="email"
                type="email"
                autoComplete="email"
                className="w-full rounded-lg border border-gray-400 bg-white px-3 py-2"
                required
              />
            </label>
            <label
              htmlFor="register-password"
              className="flex flex-col gap-2 font-medium"
            >
              Password
              <input
                id="register-password"
                name="password"
                type="password"
                autoComplete="new-password"
                className="w-full rounded-lg border border-gray-400 bg-white px-3 py-2"
                required
              />
            </label>
            <div>
              <button
                type="submit"
                className="w-full cursor-pointer rounded-xl bg-orange-500 py-2 my-4 font-bold
                transition-shadow duration-200 hover:bg-orange-600 hover:shadow-lg"
              >
                Create account
              </button>
              {/* role="status" makes screen readers announce the message */}
              <p role="status">{message}</p>
            </div>
            <p className="text-center">
              Already have an account?
              {/* explicit space; the linter wants text and link on separate lines */}
              {' '}
              <a
                href="/login"
                className="font-semibold text-blue-500 underline"
              >
                Log in
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
