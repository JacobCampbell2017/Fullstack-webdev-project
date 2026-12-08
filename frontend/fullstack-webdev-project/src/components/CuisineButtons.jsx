import PropTypes from 'prop-types';

// Components are reusable UI blocks that you can use throughout your code
// Any time you alter the component here, it also alters all the components
// you use throughout the frontend.

// This component is for the buttons that show the different cuisine types
// on the homepage
function CuisineButtons({ cuisine }) {
  return (
    <button
      type="button"
      className="btn bg-orange-500 hover:bg-orange-600 rounded-3xl text-white
      font-medium py-5 px-5 m-1"
    >
      {cuisine}
    </button>
  );
}

CuisineButtons.propTypes = {
  cuisine: PropTypes.string.isRequired,
};

export default CuisineButtons;
