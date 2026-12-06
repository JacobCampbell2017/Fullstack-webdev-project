// Profile page (/users/:username): public profile info. Logout lives in the navbar.
import { useEffect, useState } from "react";
import RestaurantCard from "../components/RestaurantCard";
import sushi from "../assets/sushi.jpg";

// For the avatars on the profile page
import { Style, Avatar } from "@dicebear/core";
import definition from "@dicebear/styles/line-face.json" with { type: "json" };

export default function Profile() {
  // "/users/jacob" -> "jacob". Left URL-encoded on purpose; it goes straight into a URL below.
  const username = window.location.pathname.split("/")[2];
  // { username, joinedAt } from the server, or null while loading.
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  // Randomized avatar depending on the user's username
  const style = new Style(definition);
  const avatar = new Avatar(style, {
    backgroundColor: ["ffe3ea", "e3edff", "e2f5e9", "fdf1d4", "efe6ff"],
    borderRadius: 50,
    // Chaining operator
    // If username is undefined or null, evaluates to undefined 
    // instead of throwing an error and stopping the rendering 
    // of the page. 
    seed: `${profile?.username}`,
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
        setError("Could not reach the server.");
      }
    }
    load();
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
      <div className="my-4 flex h-[calc(100vh-8.5rem)] min-h-0 flex-col px-4 md:flex-row md:items-start md:px-8">
        {/* Desktop view */}
        {/* This is the profile information
            * Profile picture
            * Reviews
            * Likes
            * Member since ...
        */}
        <aside className="mb-4 hidden w-full shrink-0 flex-col items-center md:flex md:h-full md:w-40">
          <img
            src={svg}
            alt={`${profile.username}'s avatar`}
            className="size-50 rounded-lg"
          />
          <h1 className="text-center text-2xl font-bold">
            {profile.username}
          </h1>
          <div className="mt-2 h-px w-32 bg-neutral-300 opacity-60" />
          <p className="my-6 -translate-x-6">* Reviews</p>
          <p className="-mt-4 -translate-x-8.5">* Likes</p>
          <p className="mt-auto text-center font-extralight text-xs">
            Member since<br></br>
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
            <p className="my-6 text-lg">* Reviews</p>
            <p className="-mt-5 -translate-x-2.5 text-lg">* Likes</p>
            <p className="mt-6 my-4 text-center text-xs font-extralight">
              Member since<br></br>
              {new Date(profile.joinedAt).toLocaleDateString()}
            </p>
          </div>
          {/* These should be all the reviews that the user has written */}
          <div className="flex flex-col gap-4">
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
            />{" "}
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
            />{" "}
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
            />{" "}
          </div>
        </div>
      </div>
    </main>
  );
}
