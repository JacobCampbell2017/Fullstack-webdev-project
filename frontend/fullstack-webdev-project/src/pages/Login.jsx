// Login page (/login): email + password form that checks the account with the backend.
import { useState } from "react";
import Navbar from "../components/Navbar";

// Renders the login form and shows the server's reply below the button.
export default function Login() {
  // Text shown under the button: a welcome message or an error.
  const [message, setMessage] = useState("");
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
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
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
      form.elements.password.value = "";
      form.elements.password.focus();
    } catch (err) {
      console.error(err);
      // fetch only throws on network failure (e.g. backend not running).
      setMessage("Could not reach the server.");
      setIsError(true);
    } finally {
      // Runs after success or failure, so the button always comes back.
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className=" bg-[#FFF1DC] card w-full max-w-lg overflow-hidden border border-base-300 shadow-sm px-6 py-20 transition-shadow duration-200 hover:shadow-lg">
          <h1 className="card-title justify-center font-bold text-2xl -translate-y-8">
            Discover. Dine. Review.
          </h1>
          <form
            className="card login-form translate-y-1.5"
            onSubmit={handleSubmit}
          >
            <label htmlFor="login-email" className="font-medium">
              Email
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="username"
                className="bg-white rounded-lg py-2 border border-gray-400"
                required
              />
            </label>
            <label htmlFor="login-password" className="font-medium">
              Password
              <input
                id="login-password"
                name="password"
                type="password"
                autoComplete="current-password"
                className="bg-white rounded-lg py-2 border border-gray-400"
                required
              />
            </label>
            <div>
              <button
                type="submit"
                className="font-bold bg-orange-500 transition-shadow duration-200 hover:shadow-lg hover:bg-orange-600 cursor-pointer py-2 rounded-xl"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Logging in…" : "Log in"}
              </button>
              {/* "alert" makes screen readers announce errors right away; "status" waits politely */}
              <p
                role={isError ? "alert" : "status"}
                className={isError ? "form-error" : undefined}
              >
                {message}
              </p>
            </div>
            <p className="text-center translate-y-1">
              No account?
              {/* explicit space; the linter wants text and link on separate lines */}{" "}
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
