import PropTypes from 'prop-types';

// Components are reusable UI blocks that you can use throughout your code
// Any time you alter the component here, it also alters all the components
// you use throughout the frontend.

// This component is for the restaurant cards that are displayed in the
// homepage (and temporarily the profile page).
function RestaurantCard({
  id,
  image,
  name,
  location,
  hours,
  rating,
  ratingStars,
  cuisine,
}) {
  // Function to handle what is displayed when 'View Details' button is pressed
  const handleViewDetails = () => {
    alert(`${name}

Location: ${location}
Rating: ${rating}
Cuisine: ${cuisine}
Open Until: ${hours}`);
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

        <div className="card-actions mt-auto w-full pt-4">
          <button
            type="button"
            className="btn btn-block border-0 bg-orange-500 text-white hover:bg-orange-600"
            onClick={handleViewDetails}
          >
            View Details
          </button>
        </div>
      </div>
    </article>
  );
}

RestaurantCard.propTypes = {
  id: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  location: PropTypes.string.isRequired,
  hours: PropTypes.string.isRequired,
  rating: PropTypes.string.isRequired,
  ratingStars: PropTypes.string.isRequired,
  cuisine: PropTypes.string.isRequired,
};

export default RestaurantCard;
