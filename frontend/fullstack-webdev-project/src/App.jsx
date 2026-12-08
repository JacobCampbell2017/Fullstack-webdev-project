import { useEffect, useState } from 'react';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Feed from './pages/Feed';
import ManageRestaurants from './pages/ManageRestaurants';

import pizza from './assets/pizza.jpg';
import burger from './assets/burger.jpg';
import sushi from './assets/sushi.jpg';
import CuisineButtons from './components/CuisineButtons';
import RestaurantCard from './components/RestaurantCard';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function Home() {
  const [search, setSearch] = useState('');
  const [restaurants, setRestaurants] = useState([]);

  // Runs when someone visits the homepage
  // Gets all the restaurants from the backend
  useEffect(() => {
    async function getRestaurants() {
      try {
        const response = await fetch('/api/restaurants');
        if (!response.ok) {
          alert('Failed to get restaurants');
        }

        const data = await response.json();
        setRestaurants(data);
      } catch (err) {
        console.error(err);
      }
    }
    getRestaurants();
  }, []);

  return (
    <div>
      <section
        id="home"
        className="flex flex-col items-center bg-[#FFF1DC] px-4 py-16 text-center"
      >
        <h1 className="my-3 text-3xl sm:text-4xl lg:text-5xl font-medium">
          Find the Best Restaurants Near You
        </h1>
        <p className="text-base sm:text-lg lg:text-2xl">
          Search, explore, and review your favorite restaurants.
        </p>

        <div
          className="mt-4 flex w-full max-w-xl flex-col items-stretch gap-2 sm:flex-row
        sm:items-center"
        >
          <input
            className="h-12 w-full rounded-md border px-4 sm:flex-1 bg-white"
            type="text"
            placeholder="Search restaurants..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            className="btn h-12 w-full rounded-xl bg-orange-500 font-semibold text-white
            transition-colors hover:bg-orange-400 sm:w-32"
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
                alert('Restaurant not found.');
              }
            }}
          >
            Search
          </button>
        </div>
      </section>

      <section className="flex flex-col flex-wrap justify-center px-4">
        <h2 className="text-center text-2xl font-medium my-4">
          Browse by Category
        </h2>

        <div className="category-list text-center">
          <CuisineButtons cuisine="🍕 Pizza" />
          <CuisineButtons cuisine="🍔 Burger" />
          <CuisineButtons cuisine="🍣 Sushi" />
          <CuisineButtons cuisine="☕ Cafe" />
          <CuisineButtons cuisine="🥗 Healthy" />
          <CuisineButtons cuisine="🍜 Asian" />
        </div>
      </section>
      <section
        id="restaurants"
        className="feature bg-base-200/40 px-4 py-4 sm:px-6 lg:pb-6"
      >
        <h2 className="text-center text-2xl font-medium pb-4">
          Featured Restaurants
        </h2>
        <div
          className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-6
        md:grid-cols-2 lg:grid-cols-3"
        >
          {/* Keep the hardcoded restaurants to have content on the homepage */}
          <RestaurantCard
            id="pizza-card"
            image={pizza}
            name="🍕 Mario's Pizza"
            location="Hillsboro, OR"
            hours="Open Until 10 PM"
            rating={4.8}
            ratingStars="⭐⭐⭐⭐⭐"
            cuisine="Italian Cuisine"
            mostRecentReview="Great pizza and friendly staff."
            username="Sarah"
          />

          <RestaurantCard
            id="burger-card"
            image={burger}
            name="🍔 Burger House"
            location="Beaverton, OR"
            hours="Open Now"
            rating={4.5}
            ratingStars="⭐⭐⭐⭐"
            cuisine="American Cuisine"
            mostRecentReview="One of the best burgers in town!"
            username="Mike"
          />

          <RestaurantCard
            id="sushi-card"
            image={sushi}
            name="🍣 Sushi World"
            location="Hillsboro, OR"
            hours="Open Until 10 PM"
            rating={4.9}
            ratingStars="⭐⭐⭐⭐⭐"
            cuisine="Japanese Cuisine"
            mostRecentReview="Amazing sushi! Fresh fish and excellent service."
            username="John"
          />
          {/* Displays all the restaurants fetched from the database (real restaurants) */}
          {restaurants.map((restaurant) => (
            <RestaurantCard
              id={`${restaurant.name}_card`}
              restaurantId={`${restaurant.id}`}
              image="https://placehold.co/50"
              name={restaurant.name}
              location={restaurant.city}
              hours="Open Until 10 PM"
              rating={4.9}
              ratingStars="⭐⭐⭐⭐⭐"
              cuisine="Japanese Cuisine"
              mostRecentReview="Amazing sushi! Fresh fish and excellent service."
              username="John"
            />
          ))}
        </div>
      </section>
    </div>
  );
}

// Which component to show for each URL path; anything else shows Home.
const PAGES = {
  '/login': Login,
  '/register': Register,
  '/feed': Feed,
  '/admin/restaurants': ManageRestaurants,
};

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
    <div className="flex min-h-screen flex-col">
      <main className="flex-1 pb-0">
        <Navbar me={me} myProfile={myProfile} onLogout={handleLogout} />
        <Page />
      </main>
      <Footer isHome={path === '/'} />
    </div>
  );
}

export default App;
