import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";

import "./App.css";
import pizza from "./assets/pizza.jpg";
import burger from "./assets/burger.jpg";
import sushi from "./assets/sushi.jpg";
import CuisineButtons from "./components/CuisineButtons";
import RestaurantCard from "./components/RestaurantCard";
import Navbar from "./components/Navbar";

function Home() {
  const [search, setSearch] = useState("");

  return (
    <div>
      <Navbar />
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

        <div className="mt-4 flex w-full max-w-xl flex-col items-stretch gap-2 sm:flex-row sm:items-center">
          <input
            className="h-12 w-full rounded-md border px-4 sm:flex-1 bg-white"
            type="text"
            placeholder="Search restaurants..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            className="btn h-12 w-full rounded-xl bg-orange-500 font-semibold text-white transition-colors hover:bg-orange-400 sm:w-32"
            type="button"
            onClick={() => {
              if (search.toLowerCase() === "pizza") {
                document.getElementById("pizza-card").scrollIntoView({
                  behavior: "smooth",
                });
              } else if (search.toLowerCase() === "burger") {
                document.getElementById("burger-card").scrollIntoView({
                  behavior: "smooth",
                });
              } else if (search.toLowerCase() === "sushi") {
                document.getElementById("sushi-card").scrollIntoView({
                  behavior: "smooth",
                });
              } else {
                alert("Restaurant not found.");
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
          <CuisineButtons cuisine="🍕 Pizza"></CuisineButtons>
          <CuisineButtons cuisine="🍔 Burger"></CuisineButtons>
          <CuisineButtons cuisine="🍣 Sushi"></CuisineButtons>
          <CuisineButtons cuisine="☕ Cafe"></CuisineButtons>
          <CuisineButtons cuisine="🥗 Healthy"></CuisineButtons>
          <CuisineButtons cuisine="🍜 Asian"></CuisineButtons>
        </div>
      </section>

      <section
        id="restaurants"
        className="feature bg-base-200/40 px-4 py-4 sm:px-6 lg:pb-16"
      >
        <h2 className="text-center text-2xl font-medium pb-4">
          Featured Restaurants
        </h2>

        <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          <RestaurantCard
            id="pizza-card"
            image={pizza}
            name="🍕 Mario's Pizza"
            location="Hillsboro, OR"
            hours="Open Until 10 PM"
            rating={4.8}
            ratingStars="⭐⭐⭐⭐⭐"
            cuisine="Italian Cuisine"
            detailsName="Mario's Pizza"
            detailsLocation="Hillsboro, OR"
            detailsRating={4.8}
            detailsCuisine="Italian"
            detailsHours="10 PM"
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
            detailsName="Classic Burger"
            detailsLocation="Hillsboro, OR"
            detailsRating={4.7}
            detailsCuisine="American"
            detailsHours="11 PM"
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
            detailsName="Sakura Sushi"
            detailsLocation="Hillsboro, OR"
            detailsRating={4.9}
            detailsCuisine="Japanese"
            detailsHours="9 PM"
          />
        </div>
      </section>
    </div>
  );
}

// Which component to show for each URL path; anything else shows Home.
const PAGES = { "/login": Login, "/register": Register };

function App() {
  // Current URL path without a trailing slash, so /login/ also matches '/login'.
  const path = window.location.pathname.replace(/\/+$/, "");
  // /users/<name> can't be an exact key in PAGES, so it's matched by its start.
  const Page = PAGES[path] || (path.startsWith("/users/") ? Profile : Home);

  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <Page />
      </main>
      <footer className="flex h-20 items-center justify-center bg-orange-500 px-4 text-center text-white">
        <p>© 2026 Restaurant Reviewer. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
