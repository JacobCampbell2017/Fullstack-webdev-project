import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import { useState } from 'react';

import './App.css';
import pizza from './assets/pizza.jpg';
import burger from './assets/burger.jpg';
import sushi from './assets/sushi.jpg';

function App() {
  const [search, setSearch] = useState('');
  return (
    <div>
      <nav className="navbar">
        <h2>Restaurant Reviewer</h2>
        <ul>
          <nav>
            <ul>
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#restaurants">Restaurants</a>
              </li>
              <li>
                <a href="#reviews">Reviews</a>
              </li>
              <li>
                <a href="#login">Login</a>
              </li>
            </ul>
          </nav>
        </ul>
      </nav>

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
          ☕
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
    </>
  );
}

// Which component to show for each URL path; anything else shows Home.
const PAGES = { '/login': Login, '/register': Register };

function App() {
  // Current URL path without a trailing slash, so /login/ also matches '/login'.
  const path = window.location.pathname.replace(/\/+$/, '');
  // /users/<name> can't be an exact key in PAGES, so it's matched by its start.
  const Page = PAGES[path] || (path.startsWith('/users/') ? Profile : Home);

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
          <li>Restaurants</li>
          <li>Reviews</li>
          <li>
            <a href="/login" aria-current={Page === Login ? 'page' : undefined}>
              Login
            </a>
          </li>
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
