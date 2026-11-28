// Profile page (/users/:username): public profile info. Logout lives in the navbar.
import { useEffect, useState } from 'react';

export default function Profile() {
  // "/users/jacob" -> "jacob". Left URL-encoded on purpose; it goes straight into a URL below.
  const username = window.location.pathname.split('/')[2];
  // { username, joinedAt } from the server, or null while loading.
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');

  // Runs once after the first render: load the profile.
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
      } catch (err) {
        console.error(err);
        setError('Could not reach the server.');
      }
    }
    load();
  }, [username]);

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
      </div>
    </main>
  );
}
