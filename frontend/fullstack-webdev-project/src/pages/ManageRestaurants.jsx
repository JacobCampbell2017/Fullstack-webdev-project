// Manage restaurants page (/admin/restaurants): admins search, add and remove restaurants.
import { useEffect, useState } from 'react';

const PRICES = { 1: '$', 2: '$$', 3: '$$$' };

// Tailwind classes shared by the form, matching the Login/Register pages.
const BUTTON_CLASS = 'cursor-pointer rounded-xl bg-orange-500 px-4 py-2 font-bold text-white '
  + 'transition-colors hover:bg-orange-400 disabled:opacity-60';
const INPUT_CLASS = 'w-full rounded-lg border border-gray-400 bg-white px-3 py-2';
const LABEL_CLASS = 'flex flex-col gap-2 font-medium';
const FORM_CLASS = 'card mx-auto mb-4 flex max-w-md flex-col gap-4 border border-base-300 '
  + 'bg-[#FFF1DC] p-8 shadow-sm';

async function request(url, options) {
  try {
    const res = await fetch(url, options);
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, data };
  } catch (err) {
    console.error(err);
    return { ok: false, data: { error: 'Could not reach the server.' } };
  }
}

// The restaurant routes send errors as either { error } or { message }.
export function errorText(data) {
  return data.error || data.message || 'Something went wrong.';
}

export function matchesSearch(restaurant, search) {
  const query = search.trim().toLowerCase();
  return [restaurant.name, restaurant.city, restaurant.cuisine]
    .some((value) => value && value.toLowerCase().includes(query));
}

export default function ManageRestaurants() {
  const [isAdmin, setIsAdmin] = useState(undefined);
  const [restaurants, setRestaurants] = useState([]);
  const [search, setSearch] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  function showMessage(text, error) {
    setMessage(text);
    setIsError(error);
  }

  useEffect(() => {
    request('/api/me').then(({ data }) => {
      setIsAdmin(Boolean(data.user && data.user.user_role === 'admin'));
    });
    request('/api/restaurants').then(({ ok, data }) => {
      if (ok) {
        setRestaurants(data);
      } else {
        setMessage(errorText(data));
        setIsError(true);
      }
    });
  }, []);

  async function handleAdd(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const restaurant = Object.fromEntries(new FormData(form));
    setIsSubmitting(true);
    const { ok, data } = await request('/api/restaurants', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(restaurant),
    });
    setIsSubmitting(false);
    if (!ok) {
      showMessage(errorText(data), true);
      return;
    }
    form.reset();
    setIsAdding(false);
    const added = { ...restaurant, id: data.id, price: Number(restaurant.price) };
    setRestaurants((shown) => [...shown, added]);
    showMessage(`Added ${restaurant.name}.`, false);
  }

  async function handleRemove(restaurant) {
    if (!window.confirm(`Remove ${restaurant.name}? Its reviews will be deleted too.`)) {
      return;
    }
    const { ok, data } = await request(`/api/restaurants/${restaurant.id}`, { method: 'DELETE' });
    if (!ok) {
      showMessage(errorText(data), true);
      return;
    }
    setRestaurants((shown) => shown.filter((r) => r.id !== restaurant.id));
    showMessage(`Removed ${restaurant.name}.`, false);
  }

  if (isAdmin === undefined) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-8">
        <p role="status">Loading…</p>
      </main>
    );
  }

  if (!isAdmin) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-8">
        <h1 className="mb-6 text-center text-3xl font-bold">Manage Restaurants</h1>
        <p role="alert" className="text-center text-red-600">Only admins can view this page.</p>
      </main>
    );
  }

  const shown = restaurants.filter((restaurant) => matchesSearch(restaurant, search));

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="mb-6 text-center text-3xl font-bold">Manage Restaurants</h1>

      <div className="mb-4 flex flex-col gap-2 sm:flex-row">
        <input
          type="search"
          className={`h-12 sm:flex-1 ${INPUT_CLASS}`}
          aria-label="Search restaurants"
          placeholder="Search by name, city or cuisine..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="button" className={BUTTON_CLASS} onClick={() => setIsAdding(!isAdding)}>
          {isAdding ? 'Cancel' : 'Add restaurant'}
        </button>
      </div>

      {isAdding && (
        <form className={FORM_CLASS} onSubmit={handleAdd}>
          <h3 className="text-center text-xl font-bold">New restaurant</h3>
          <label className={LABEL_CLASS} htmlFor="restaurant-name">
            Name
            <input className={INPUT_CLASS} id="restaurant-name" name="name" required />
          </label>
          <label className={LABEL_CLASS} htmlFor="restaurant-cuisine">
            Cuisine
            <input className={INPUT_CLASS} id="restaurant-cuisine" name="cuisine" required />
          </label>
          <label className={LABEL_CLASS} htmlFor="restaurant-city">
            City
            <input className={INPUT_CLASS} id="restaurant-city" name="city" required />
          </label>
          <label className={LABEL_CLASS} htmlFor="restaurant-address">
            Address
            <input className={INPUT_CLASS} id="restaurant-address" name="address" required />
          </label>
          <label className={LABEL_CLASS} htmlFor="restaurant-price">
            Price
            <select className={INPUT_CLASS} id="restaurant-price" name="price" defaultValue="2">
              <option value="1">$</option>
              <option value="2">$$</option>
              <option value="3">$$$</option>
            </select>
          </label>
          <label className={LABEL_CLASS} htmlFor="restaurant-image">
            Image URL (optional)
            <input
              className={INPUT_CLASS}
              id="restaurant-image"
              name="imageUrl"
              placeholder="https://example.com/photo.jpg"
            />
          </label>
          <button type="submit" className={BUTTON_CLASS} disabled={isSubmitting}>
            {isSubmitting ? 'Adding…' : 'Add restaurant'}
          </button>
        </form>
      )}

      {/* "alert" makes screen readers announce errors right away; "status" waits politely */}
      <p role={isError ? 'alert' : 'status'} className={isError ? 'mb-4 text-red-600' : 'mb-4'}>
        {message}
      </p>

      <div className="overflow-x-auto rounded-box border border-base-300 bg-white">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Cuisine</th>
              <th>City</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((restaurant) => (
              <tr key={restaurant.id}>
                <td>{restaurant.name}</td>
                <td>{restaurant.cuisine}</td>
                <td>{restaurant.city}</td>
                <td>{PRICES[restaurant.price]}</td>
                <td>
                  <button
                    type="button"
                    className="btn btn-sm btn-error btn-outline"
                    onClick={() => handleRemove(restaurant)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
            {shown.length === 0 && (
              <tr>
                <td colSpan={5}>No restaurants match your search.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}
