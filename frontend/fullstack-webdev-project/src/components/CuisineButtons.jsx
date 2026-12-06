// Components are reusable UI blocks that you can use throughout your code
// Any time you alter the component here, it also alters all the components
// you use throughout the frontend.

// This component is for the buttons that show the different cuisine types
// on the homepage
function CuisineButtons({
  // These are props (properties)
  // They're similar to function arguments
  // They allow a parent component to pass data into a child component
  cuisine,
}) {
  return (
    <button
      type="button"
      className="btn bg-orange-500 rounded-3xl text-white font-medium py-5 px-5 m-1"
    >
      {cuisine}
    </button>
  );
}

export default CuisineButtons;
