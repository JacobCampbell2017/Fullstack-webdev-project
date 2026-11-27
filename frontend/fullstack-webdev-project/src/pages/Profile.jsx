// Profile page (/users/:username): public profile info, plus a log-out button
// when you're looking at your own profile.
import { useEffect, useState } from 'react';

export default function Profile() {
  // "/users/jacob" -> "jacob". Left URL-encoded on purpose; it goes straight into a URL below.
  const username = window.location.pathname.split('/')[2];
  // { username, joinedAt } from the server, or null while loading.
  const [profile, setProfile] = useState(null);
  // True when the logged-in user is the owner of this profile.
  const [isMe, setIsMe] = useState(false);
  const [error, setError] = useState('');

  // Runs once after the first render: load the profile, then check who is logged in.
  useEffect(() => {
    async function load() {
      try {
        const profileRes = await fetch(`/api/users/${username}`);
        const profileData = await profileRes.json();
        if (!profileRes.ok) {
          setError(profileData.error); // e.g. "User not found."
          return;
        }
        setProfile(profileData.user);

        // The browser sends the login cookie automatically; 401 just means "not logged in".
        const meRes = await fetch('/api/me');
        if (meRes.ok) {
          const meData = await meRes.json();
          setIsMe(meData.user.username === profileData.user.username);
        }
      } catch (err) {
        console.error(err);
        setError('Could not reach the server.');
      }
    }
    load();
  }, [username]);

  // Ends the session on the server, then sends the user back to the login page.
  async function handleLogout() {
    try {
      const res = await fetch('/api/logout', { method: 'POST' });
      if (!res.ok) {
        throw new Error(`Logout failed with status ${res.status}`);
      }
      window.location.href = '/login';
    } catch (err) {
      console.error(err);
      setError('Could not log out. Try again.');
    }
  }

  if (error) {
    return (
      <main className="hero auth-page">
        <h1>Profile</h1>
        <p role="alert" className="form-error">{error}</p>
      </main>
    );
  }

  if (!profile) {
    return (
      <main className="hero auth-page">
        <p role="status">Loading…</p>
      </main>
    );
  }

  return (
    <main className="hero auth-page">
      <h1>{profile.username}</h1>
      {/* Same card + layout as the login form, so the pages match */}
      <div className="card login-form">
        <p>
          Member since
          {' '}
          {new Date(profile.joinedAt).toLocaleDateString()}
        </p>
        {isMe && (
          <>
            <p>You are logged in.</p>
            <button type="button" onClick={handleLogout}>Log out</button>
          </>
        )}
      </div>
    </main>
  );
}
