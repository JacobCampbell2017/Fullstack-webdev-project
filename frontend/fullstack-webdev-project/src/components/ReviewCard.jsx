import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

function ReviewCard({ review }) {
  const [restaurant, setRestaurant] = useState(null);

  useEffect(() => {
    const getRestaurant = async () => {
      try {
        const response = await fetch(
          `/api/restaurants/${review.restaurant_id}`,
        );

        if (!response.ok) {
          console.error('Failed to get all reviews');
          return;
        }

        const data = await response.json();
        setRestaurant(data);
      } catch (err) {
        console.error(err);
      }
    };
    getRestaurant();
  }, [review.restaurant_id]);
  return (
    <article
      className="card h-full w-full overflow-hidden border border-base-300 bg-base-100
      shadow-sm transition-shadow duration-200 hover:shadow-lg"
    >
      <div className="card-body flex h-full flex-col gap-1 p-4 text-left">
        {restaurant && (
          <>
            <figure className="h-48 w-full shrink-0 overflow-hidden">
              <img
                src={restaurant.image_url || 'https://placehold.co/50'}
                alt={`${restaurant.name}`}
                className="
            h-full w-full object-cover object-center"
              />
            </figure>
            <h3 className="card-title text-xl mt-2">{restaurant.name}</h3>
            <p className="text-base-content/70">
              📍
              {restaurant.city}
              , OR
            </p>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-lg font-semibold badge bg-orange-400 badge-lg px-4 gap-1">
                {restaurant.cuisine}
              </span>
            </div>
          </>
        )}
        <div className="mt-3 border-t border-base-300 pt-3">
          <h4 className="text-lg font-semibold mb-2">Your Review</h4>
          <p className="badge bg-yellow-400 badge-lg gap-1 font-semibold">
            {review.rating}
            {' '}
            ⭐
          </p>
          <p className="mt-2 text-lg">{review.body}</p>
          <p className="mt-3 text-sm font-light">
            {new Date(review.created_at).toLocaleDateString()}
          </p>
        </div>
      </div>
    </article>
  );
}

ReviewCard.propTypes = {
  review: PropTypes.shape({
    restaurant_id: PropTypes.number,
    rating: PropTypes.number,
    body: PropTypes.string,
    created_at: PropTypes.string,
  }).isRequired,
};

export default ReviewCard;
