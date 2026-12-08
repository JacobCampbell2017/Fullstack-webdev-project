import { useState } from 'react';
import PropTypes from 'prop-types';

// Components are reusable UI blocks that you can use throughout your code
// Any time you alter the component here, it also alters all the components
// you use throughout the frontend.

// This component is for the restaurant cards that are displayed in the
// homepage (and temporarily the profile page).
function RestaurantCard({
  id,
  restaurantId,
  image,
  name,
  location,
  hours,
  rating,
  ratingStars,
  cuisine,
  mostRecentReview,
  username,
}) {
  const [reviews, setReviews] = useState([]);
  const [ratingValue, setRatingValue] = useState(5);
  const [review, setReview] = useState('');
  const [loading, setLoading] = useState(false);

  // Get all reviews
  const getReviews = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `http://localhost:5001/api/reviews/restaurant/${restaurantId}`,
      );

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

  // Handles users posting reviews
  const handleSubmit = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          restaurant_id: restaurantId,
          rating: ratingValue,
          body: review,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        // e.g. "You already reviewed this restaurant"
        alert(data.message || 'Failed to post your review');
        return;
      }

      await getReviews();
      setReview('');
      alert(data.message);
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  return (
    <article
      id={id}
      className="card h-full w-full overflow-hidden border border-base-300 bg-base-100
      shadow-sm transition-shadow duration-200 hover:shadow-lg"
    >
      <figure className="h-48 w-full shrink-0 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover object-center"
        />
      </figure>

      <div className="card-body flex h-full flex-col gap-1 p-4 text-left">
        <h3 className="card-title text-lg">{name}</h3>

        <p className="text-sm text-base-content/70">
          📍
          {location}
        </p>
        <p className="text-sm text-base-content/70">
          ⏰
          {hours}
        </p>

        <div className="mt-2 flex items-center justify-between">
          <span className="badge bg-yellow-400 badge-sm gap-1">
            {ratingStars}
          </span>
          <span className="text-sm font-semibold">{rating}</span>
        </div>

        <p className="mt-1 text-sm text-base-content/70">{cuisine}</p>
        {mostRecentReview ? (
          <section className="border-t border-base-300 pt-3">
            <h4 className="font-semibold badge bg-yellow-400 badge-sm gap-1">
              Most recent review
            </h4>
            <p className="mt-2 text-sm text-base-content/70 mx-1">
              {mostRecentReview}
            </p>
            <p className="mt-2 text-xs text-base-content/50 mx-1">{username}</p>
          </section>
        ) : (
          <section className="border-t border-base-300 pt-3">
            <h4 className="font-semibold ">No reviews yet</h4>
          </section>
        )}
        <div className="card-actions mt-auto w-full pt-4">
          <button
            type="button"
            className="btn btn-block border-0 bg-orange-500 text-white hover:bg-orange-600"
            onClick={() => {
              getReviews();
              document.getElementById(`reviews_modal_${id}`).showModal();
            }}
          >
            View All Reviews
          </button>
          <dialog id={`reviews_modal_${id}`} className="modal">
            <div className="modal-box">
              {/* Loads reviews cards for restaurants */}
              {/* eslint-disable-next-line no-nested-ternary */}
              {loading ? (
                <p>Loading reviews...</p>
              ) : reviews.length > 0 ? (
                reviews.map((rw) => (
                  <div
                    className="card bg-[#FFF1DC] border border-base-300 rounded-xl
                   shadow-sm my-3"
                  >
                    <div className="card-body gap-3 p-5">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-lg">
                          {rw.rating}
                          {' '}
                          ⭐
                        </p>
                      </div>
                      <p className="text-lg">{rw.body}</p>
                      <p className="font-light">{rw.username}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="flex flex-col text-lg font-medium mb-8 mt-2">
                  No reviews left yet for
                  {' '}
                  {name}
                  ...
                </p>
              )}
              <div className="card gap-2">
                <select
                  className="select my-1 rounded-lg w-full"
                  value={ratingValue}
                  onChange={(e) => setRatingValue(Number(e.target.value))}
                >
                  <option value="5">5 ⭐</option>
                  <option value="4">4 ⭐</option>
                  <option value="3">3 ⭐</option>
                  <option value="2">2 ⭐</option>
                  <option value="1">1 ⭐</option>
                </select>
                <fieldset className="fieldset">
                  <legend className="fieldset-legend font-medium text-lg">
                    Your Review
                  </legend>
                  <textarea
                    className="textarea rounded-xl w-full h-50"
                    placeholder="Write your review..."
                    value={review}
                    onChange={(e) => setReview(e.target.value)}
                  />
                </fieldset>
                <button
                  type="button"
                  onClick={() => handleSubmit()}
                  className="btn btn-block border-0 bg-orange-500 text-white hover:bg-orange-600"
                >
                  Submit Review
                </button>
              </div>
              <div className="modal-action">
                <form method="dialog">
                  {/* eslint-disable-next-line react/button-has-type */}
                  <button className="btn btn-ghost -mt-2">Close</button>
                </form>
              </div>
            </div>
          </dialog>
        </div>
      </div>
    </article>
  );
}

RestaurantCard.propTypes = {
  restaurantId: PropTypes.number.isRequired,
  id: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  location: PropTypes.string.isRequired,
  hours: PropTypes.string.isRequired,
  rating: PropTypes.string.isRequired,
  ratingStars: PropTypes.string.isRequired,
  cuisine: PropTypes.string.isRequired,
  mostRecentReview: PropTypes.string.isRequired,
  username: PropTypes.string.isRequired,
};

export default RestaurantCard;
