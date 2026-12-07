import { useEffect, useState } from 'react';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';

import './App.css';
import pizza from './assets/pizza.jpg';
import burger from './assets/burger.jpg';
import sushi from './assets/sushi.jpg';

function Home() {
  const [search, setSearch] = useState('');
  const [name, setName] = useState('');
const [rating, setRating] = useState(5);
const [review, setReview] = useState('');

const handleSubmit = async () => {
  alert("Button clicked!");

  try {
    const response = await fetch("http://localhost:5001/api/reviews", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user_id: 1,
        restaurant_id: 1,
        rating,
        body: review,
      }),
    });

    const data = await response.json();
    alert(data.message);
  } catch (err) {
    console.error(err);
    alert(err.message);
  }
};

  return (
    <div>
      {/* The navbar is in App (below) so every page shares it and it knows who is logged in. */}
      <section id="home" className="hero">
        <h1>Find the Best Restaurants Near You</h1>
        <p>Search, explore, and review your favorite restaurants.</p>

        <input
          type="text"
          placeholder="Search restaurants..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          type="button"
          onClick={() => {
            if (search.toLowerCase() === 'pizza') {
              document.getElementById('pizza-card').scrollIntoView({
                behavior: 'smooth',
              });
            } else if (search.toLowerCase() === 'burger') {
              document.getElementById('burger-card').scrollIntoView({
                behavior: 'smooth',
              });
            } else if (search.toLowerCase() === 'sushi') {
              document.getElementById('sushi-card').scrollIntoView({
                behavior: 'smooth',
              });
            } else {
              // eslint-disable-next-line no-alert
              alert('Restaurant not found.');
            }
          }}
        >
          Search
        </button>
      </section>
      <section className="categories">
        <h2>Browse by Category</h2>

        <div className="category-list">
          <button type="button">🍕 Pizza</button>
          <button type="button">🍔 Burger</button>
          <button type="button">🍣 Sushi</button>
          <button type="button">☕ Cafe</button>
          <button type="button">🥗 Healthy</button>
          <button type="button">🍜 Asian</button>
        </div>
      </section>

      <section id="restaurants" className="featured">
        <h2>Featured Restaurants</h2>

        <div className="cards">
          <div className="card" id="pizza-card">
            <img src={pizza} alt="Mario's Pizza" />
            <h3>🍕 Mario&apos;s Pizza</h3>
            <p>📍 Hillsboro, OR</p>
            <p>⏰ Open Until 10 PM</p>
            <p>⭐⭐⭐⭐⭐ 4.8</p>
            <p>Italian Cuisine</p>
            <button
              type="button"
              onClick={() => {
                // eslint-disable-next-line no-alert
                alert(
                  `Mario's Pizza
    
    Location: Hillsboro, OR
    Rating: 4.8
    Cuisine: Italian
    Open Until 10 PM`,
                );
              }}
            >
              View Details
            </button>
          </div>

          <div className="card">
            <img src={burger} alt="Burger House" id="burger-card" />
            <h3>🍔 Burger House</h3>
            <p>📍 Beaverton, OR</p>
            <p>⏰ Open Now</p>
            <p>⭐⭐⭐⭐ 4.5</p>
            <p>American Cuisine</p>
            <button
              type="button"
              onClick={() => {
                // eslint-disable-next-line no-alert
                alert(
                  `Classic Burger
    
    Location: Hillsboro, OR
    Rating: 4.7
    Cuisine: American
    Open Until 11 PM`,
                );
              }}
            >
              View Details
            </button>
          </div>

          <div className="card">
            <img src={sushi} alt="Sushi World" id="sushi-card" />
            <h3>🍣 Sushi World</h3>
            <p>📍 Hillsboro, OR</p>
            <p>⏰ Open Until 10 PM</p>
            <p>⭐⭐⭐⭐⭐ 4.9</p>
            <p>Japanese Cuisine</p>
            <button
              type="button"
              onClick={() => {
                // eslint-disable-next-line no-alert
                alert(
                  `Sakura Sushi
    
    Location: Hillsboro, OR
    Rating: 4.9
    Cuisine: Japanese
    Open Until 9 PM`,
                );
              }}
            >
              View Details
            </button>
          </div>
        </div>
      </section>

   <section id="reviews" className="reviews">
  <h2>Latest Reviews</h2>
<h3>Add a Review</h3>

<input
  type="text"
  placeholder="Your name"
  value={name}
  onChange={(e) => setName(e.target.value)}
/>


<select
  value={rating}
  onChange={(e) => setRating(e.target.value)}
>
  <option value="5">5 ⭐</option>
  <option value="4">4 ⭐</option>
  <option value="3">3 ⭐</option>
  <option value="2">2 ⭐</option>
  <option value="1">1 ⭐</option>
</select>

<textarea
  placeholder="Write your review..."
  value={review}
  onChange={(e) => setReview(e.target.value)}
></textarea>

<button onClick={handleSubmit}>
  Submit Review
</button>

  <div className="cards">
    <div className="card">
      <h3>🍣 Sushi World</h3>
      <p>⭐⭐⭐⭐⭐</p>
      <p>"Amazing sushi! Fresh fish and excellent service."</p>
      <p><strong>- John</strong></p>
    </div>

    <div className="card">
      <h3>🍕 Mario's Pizza</h3>
      <p>⭐⭐⭐⭐</p>
      <p>"Great pizza and friendly staff."</p>
      <p><strong>- Sarah</strong></p>
    </div>

    <div className="card">
      <h3>🍔 Burger House</h3>
      <p>⭐⭐⭐⭐⭐</p>
      <p>"One of the best burgers in town!"</p>
      <p><strong>- Mike</strong></p>
    </div>
  </div>
</section>

</div>
);
}




// Which component to show for each URL path; anything else shows Home.
const PAGES = { '/login': Login, '/register': Register };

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
    // eslint-disable-next-line no-alert
    alert('Could not log out. Try again.');
  }
}

function App() {
  // Current URL path without a trailing slash, so /login/ also matches '/login'.
  const path = window.location.pathname.replace(/\/+$/, '');
  // /users/<name> can't be an exact key in PAGES, so it's matched by its start.
  const Page = PAGES[path] || (path.startsWith('/users/') ? Profile : Home);
  // Who is logged in: undefined while checking, null if nobody, else { id, username, user_role }.
  const [me, setMe] = useState(undefined);
  const myProfile = me && `/users/${encodeURIComponent(me.username)}`;

  // Runs once on page load. The browser sends the session cookie, so a login survives reloads.
  useEffect(() => {
    fetch('/api/me')
      .then((res) => (res.ok ? res.json() : { user: null })) // 401 just means "not logged in"
      .then((data) => setMe(data.user))
      .catch((err) => {
        console.error(err);
        setMe(null); // backend unreachable: show the Login link
      });
  }, []);

  // Logged-in users have no reason to see the login/register forms send them home.
  // replace() keeps /login out of history, so Back doesn't bounce them here again.
  useEffect(() => {
    if (me && (Page === Login || Page === Register)) {
      window.location.replace('/');
    }
  }, [me, Page]);

  return (
   

    <div>
      <nav className="navbar">
        <h2>Restaurant Reviewer</h2>
        <ul>
          <li>
            {/* aria-current tells screen readers which page is open */}
            <a href="/" aria-current={Page === Home ? 'page' : undefined}>
              Home
            </a>
          </li>
          {/* "/#..." instead of "#..." so these also work from /login or a profile page */}
          <li>
            <a href="/#restaurants">Restaurants</a>
          </li>
          <li>
            <a href="/#reviews">Reviews</a>
          </li>
          {/* Nothing until /api/me answers, so a logged-in user never sees "Login" flash */}
          {me === null && (
            <li>
              <a href="/login" aria-current={Page === Login ? 'page' : undefined}>
                Login
              </a>
            </li>
          )}
          {me && (
            <>
              <li>
                <a href={myProfile} aria-current={path === myProfile ? 'page' : undefined}>
                  Profile
                </a>
              </li>
              <li>
                <button type="button" className="nav-button" onClick={handleLogout}>
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>
      </nav>

      <Page />
      <footer>
        <p>© 2026 Restaurant Reviewer. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
