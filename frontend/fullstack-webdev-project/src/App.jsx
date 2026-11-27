import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import './App.css';

function Home() {
  return (
    <>
      <section className="hero">
        <h1>Find the Best Restaurants Near You</h1>
        <p>Search, explore, and review your favorite restaurants.</p>

        <input
          type="text"
          placeholder="Search restaurants..."
        />
        <button type="button">Search</button>
      </section>

      <section className="featured">
        <h2>Featured Restaurants</h2>

        <div className="cards">
          <div className="card">
            <h3>🍕 Mario&apos;s Pizza</h3>
            <p>Italian Cuisine</p>
          </div>

          <div className="card">
            <h3>🍔 Burger House</h3>
            <p>American Cuisine</p>
          </div>

          <div className="card">
            <h3>🍣 Sushi World</h3>
            <p>Japanese Cuisine</p>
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
