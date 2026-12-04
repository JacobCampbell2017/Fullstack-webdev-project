// Register page (/register): form that creates a new account in the database.
import { useState } from "react";
import Navbar from "../components/Navbar";

// Renders the sign-up form and shows the server's reply below the button.
export default function Register() {
  // Text shown under the button: a success message or an error (e.g. email already used).
  const [message, setMessage] = useState("");

  // Sends the form to POST /api/register; the backend hashes the password before saving.
  async function handleSubmit(event) {
    // Stop the browser's default submit, which would reload the page with the password in the URL.
    event.preventDefault();
    // FormData reads each input by its `name` attribute.
    const { username, email, password } = Object.fromEntries(
      new FormData(event.currentTarget),
    );
    try {
      // `/api` is forwarded to the backend by the proxy in vite.config.js.
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      });
      const data = await res.json();
      // res.ok is true for 2xx statuses; otherwise the backend sends { error }.
      setMessage(
        res.ok
          ? `Account created for ${data.user.username}. Please log in.`
          : data.error,
      );
    } catch (err) {
      console.error(err);
      // fetch only throws on network failure (e.g. backend not running).
      setMessage("Could not reach the server.");
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className=" bg-[#FFF1DC] card w-full max-w-lg overflow-hidden border border-base-300 shadow-sm px-6 py-20 transition-shadow duration-200 hover:shadow-lg">
          <h1 className="card-title justify-center font-bold text-2xl -translate-y-8">
            Create Account
          </h1>
          <form className="card login-form" onSubmit={handleSubmit}>
            <label htmlFor="register-username">
              Username
              <input
                id="register-username"
                name="username"
                autoComplete="username"
                className="bg-white rounded-lg py-2 border border-gray-400"

                required
              />
            </label>
            <label htmlFor="register-email">
              Email
              <input
                id="register-email"
                name="email"
                type="email"
                autoComplete="email"
                className="bg-white rounded-lg py-2 border border-gray-400"

                required
              />
            </label>
            <label htmlFor="register-password">
              Password
              <input
                id="register-password"
                name="password"
                type="password"
                autoComplete="new-password"
                className="bg-white rounded-lg py-2 border border-gray-400"

                required
              />
            </label>
            <div>
              <button
                type="submit"
                className="font-bold bg-orange-500 transition-shadow duration-200 hover:shadow-lg hover:bg-orange-600 cursor-pointer py-2 rounded-xl"
              >
                Create account
              </button>
              {/* role="status" makes screen readers announce the message */}
              <p role="status">{message}</p>
            </div>
            <p className="text-center translate-y-1">
              Already have an account?
              {/* explicit space; the linter wants text and link on separate lines */}{" "}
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
