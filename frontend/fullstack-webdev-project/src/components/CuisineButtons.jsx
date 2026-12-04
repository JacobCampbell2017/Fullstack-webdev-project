function CuisineButtons({
  // These are props (properties)
  // They're very similar to function arguments/variables
  // Basically, they read data into the prop and display it
  // onto the component as shown below
  cuisine,
}) {
  return (
    <button type="button" className="btn bg-orange-500 rounded-3xl text-white font-medium py-5 px-5 m-1">
      {cuisine}
    </button>
  );
}

export default CuisineButtons;
