// Feed page (/feed): recent reviews from the people the logged-in user follows.
import { useEffect, useState } from 'react';

// Tailwind classes, matching the cards and buttons on the home and login pages.
const CARD_CLASS = 'card border border-base-300 bg-[#FFF1DC] shadow-sm';
const LINK_CLASS = 'font-semibold text-orange-600 hover:underline';
const THUMB_CLASS = 'flex size-20 shrink-0 items-center justify-center overflow-hidden '
  + 'rounded-lg bg-white text-3xl';
const BUTTON_CLASS = 'mx-auto mt-6 block cursor-pointer rounded-xl bg-orange-500 px-4 py-2 '
  + 'font-bold text-white transition-colors hover:bg-orange-400';

function renderReview(review) {
  const profile = `/users/${encodeURIComponent(review.username)}`;
  const restaurant = `/restaurants/${review.restaurantId}`;
  const thumb = review.restaurantImage
    ? <img src={review.restaurantImage} alt="" className="size-full object-cover" />
    : '🍽️';
  return (
    <article key={review.id} className={`${CARD_CLASS} flex-row gap-4 p-4`}>
      {/* The name link right beside it is enough for screen readers, so the image is decorative */}
      <a href={restaurant} className={THUMB_CLASS} tabIndex={-1} aria-hidden="true">
        {thumb}
      </a>
      <div>
        <p>
          <a href={profile} className={LINK_CLASS}>{review.username}</a>
          {' reviewed '}
          <a href={restaurant} className={LINK_CLASS}>{review.restaurantName}</a>
        </p>
        <p aria-label={`${review.rating} out of 5 stars`}>{'⭐'.repeat(review.rating)}</p>
        {review.body && <p className="mt-1">{review.body}</p>}
        <p className="mt-1 text-xs font-extralight">
          {new Date(review.createdAt).toLocaleDateString()}
        </p>
      </div>
    </article>
  );
}

// Gets the page of the feed that starts at 'offset'
async function fetchFeed(offset) {
  try {
    const res = await fetch(`/api/feed?offset=${offset}`);
    const data = res.status === 401 ? {} : await res.json();
    return { status: res.status, data };
  } catch (err) {
    console.error(err);
    return { status: 0, data: { error: 'Could not reach the server.' } };
  }
}

export default function Feed() {
  const [reviews, setReviews] = useState([]);
  const [hasMore, setHasMore] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedOut, setIsLoggedOut] = useState(false);
  const [error, setError] = useState('');

  // Shows one result from fetchFeed adds its reviews below the ones already shown.
  // offset 0 replaces the list, so loading the first page twice
  // (React StrictMode runs effects twice in dev) can't show duplicates.
  function showPage(offset, { status, data }) {
    setIsLoading(false);
    if (status === 401) {
      setIsLoggedOut(true);
    } else if (status !== 200) {
      setError(data.error);
    } else {
      setReviews((shown) => [...shown.slice(0, offset), ...data.reviews]);
      setHasMore(data.hasMore);
    }
  }

  function loadReviews(offset) {
    fetchFeed(offset).then((result) => showPage(offset, result));
  }

  useEffect(() => {
    fetchFeed(0).then((result) => showPage(0, result));
  }, []);

  if (isLoggedOut) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-8">
        <h1 className="mb-6 text-center text-3xl font-bold">Your Feed</h1>
        <p>
          <a href="/login" className="font-semibold text-blue-500 underline">Log in</a>
          {' to see reviews from the people you follow.'}
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="mb-6 text-center text-3xl font-bold">Your Feed</h1>
      {error && <p role="alert" className="text-red-600">{error}</p>}

      {!isLoading && !error && reviews.length === 0 && (
        <div className={`${CARD_CLASS} gap-2 p-6 text-center`}>
          <h3 className="text-xl font-semibold">Your feed is empty</h3>
          <p>Follow other food lovers to see their reviews here.</p>
          <p>
            <a href="/#restaurants" className="font-semibold text-blue-500 underline">
              Browse restaurants
            </a>
            {' and write your first review.'}
          </p>
        </div>
      )}

      <div className="flex flex-col gap-4">
        {reviews.map(renderReview)}
      </div>

      {isLoading && <p role="status">Loading…</p>}
      {hasMore && !isLoading && (
        <button
          type="button"
          className={BUTTON_CLASS}
          onClick={() => {
            setIsLoading(true);
            loadReviews(reviews.length);
          }}
        >
          Load more
        </button>
      )}
    </main>
  );
}
