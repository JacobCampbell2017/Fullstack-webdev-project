// Profile page (/users/:username): public profile info. Logout lives in the navbar.
import { useEffect, useState } from 'react';
import { Style, Avatar } from '@dicebear/core';
import definition from '@dicebear/styles/line-face.json';
import ReviewCard from '../components/ReviewCard';
// Served from public/images
const sushi = '/images/sushi.jpg';

export default function Profile() {
  // "/users/jacob" -> "jacob". Left URL-encoded on purpose; it goes straight into a URL below.
  const username = window.location.pathname.split('/')[2];
  // { username, joinedAt } from the server, or null while loading.
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);

  // Randomized avatar depending on the user's username
  const style = new Style(definition);
  const avatar = new Avatar(style, {
    backgroundColor: ['ffe3ea', 'e3edff', 'e2f5e9', 'fdf1d4', 'efe6ff'],
    borderRadius: 50,
    seed: username,
  });
  // Creates an encoded image URL to display as the profile picture
  const svg = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(avatar.toString())}`;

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

  useEffect(() => {
    const getReviews = async () => {
      try {
        setLoading(true);

        const response = await fetch(`/api/reviews/${username}`);

        if (!response.ok) {
          console.error('Failed to get all reviews');
          return;
        }

        const data = await response.json();
        setReviews(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    getReviews();
  }, [username]);

  // Executes if profile loading fails
  if (error) {
    return (
      <main>
        <h1>Profile</h1>
        <p role="alert">{error}</p>
      </main>
    );
  }

  if (!profile) {
    return (
      <main>
        <p role="status">Loading…</p>
      </main>
    );
  }

  return (
    <main className="">
      <div
        className="my-4 flex h-[calc(100vh-8.5rem)] min-h-0 flex-col px-4 md:flex-row
      md:items-start md:px-8"
      >
        {/* Desktop view */}
        {/* This is the profile information
         * Profile picture
         * Reviews
         * Member since ...
         */}
        <aside
          className="mb-4 hidden w-full shrink-0 flex-col items-center md:flex
        md:h-full md:w-40"
        >
          <img
            src={svg}
            alt={`${profile.username}'s avatar`}
            className="size-50 rounded-lg"
          />
          <h1 className="text-center text-2xl font-bold">{profile.username}</h1>
          <div className="mt-2 h-px w-32 bg-neutral-300 opacity-60" />
          {reviews.length === 1 ? (
            <p className="my-6 -translate-x-6">
              {reviews.length}
              {' '}
              Review
            </p>
          ) : (
            <p className="my-6 -translate-x-6">
              {reviews.length}
              {' '}
              Reviews
            </p>
          )}
          <p className="mt-auto text-center font-extralight text-xs">
            Member since
            <br />
            {new Date(profile.joinedAt).toLocaleDateString()}
          </p>
        </aside>

        {/* Vertical divider for desktop view */}
        <div className="hidden h-full w-px shrink-0 bg-neutral-300 opacity-25 md:ml-8 md:block" />

        {/* Only the review list scrolls. The profile sidebar stays in place */}
        <div className="min-h-0 min-w-0 flex-1 overflow-y-auto pr-2 md:ml-10 md:h-full">
          {/* Mobile view */}
          {/* Page flow changed. Profile information is displayed at the top of the page and as you
              scroll the reviews move up normally and profile information goes out of view.
           */}
          <div className="flex w-full shrink-0 flex-col items-center text-center md:hidden">
            <img
              src={svg}
              alt={`${profile.username}'s avatar`}
              className="size-55 rounded-lg"
            />
            <h1 className="mt-3 text-center text-3xl font-bold">
              {profile.username}
            </h1>
            <div className="mt-2 h-px w-[30vh] bg-neutral-300 opacity-50" />
            {reviews.length === 1 ? (
              <p className="my-6 text-lg">
                {reviews.length}
                {' '}
                Review
              </p>
            ) : (
              <p className="my-6 text-lg">
                {reviews.length}
                {' '}
                Reviews
              </p>
            )}
            <p className="mt-6 my-4 text-center text-xs font-extralight">
              Member since
              <br />
              {new Date(profile.joinedAt).toLocaleDateString()}
            </p>
          </div>
          {/* These should be all the reviews that the user has written */}
          <div className="flex flex-col gap-4">
            {/* eslint-disable-next-line no-nested-ternary */}
            {loading ? (
              <p>Loading reviews...</p>
            ) : reviews.length > 0 ? (
              reviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))
            ) : (
              <p
                className="text-xl text-center lg:translate-y-85 md:translate-y-85
              sm:translate-y-10"
              >
                You haven&apos;t written any reviews yet
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
