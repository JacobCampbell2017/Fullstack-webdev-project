// Components are reusable UI blocks that you can use throughout your code
// Any time you alter the component here, it also alters all the components
// you use throughout the frontend.

import PropTypes from 'prop-types';

// This is for the footer placed on all pages
function Footer({ isHome = false }) {
  // Pins the footer to the bottom of the homepage
  // Otherwise, footer is relative to the page.
  return (
    <footer
      className={`${isHome ? 'fixed inset-x-0 bottom-0 z-50' : 'static'} flex h-10 
    items-center justify-center bg-orange-500 px-4 text-center text-white`}
    >
      <p>© 2026 Restaurant Reviewer. All rights reserved.</p>
    </footer>
  );
}

Footer.propTypes = {
  isHome: PropTypes.bool.isRequired,
};

export default Footer;
