import PropTypes from 'prop-types';

// Components are reusable UI blocks that you can use throughout your code
// Any time you alter the component here, it also alters all the components
// you use throughout the frontend.

// This component is for the navbar that is displayed on all pages
// Its built to be responsive depending on the screen size the website is being
// viewed on.
function Navbar({ me, myProfile, onLogout }) {
  return (
    <nav className="navbar bg-orange-500 px-4 py-0.5 text-white shadow-md sm:px-6">
      {/* Navbar Brand/Icon */}
      <div className="flex-1">
        <h1 className="px-0 text-lg sm:text-xl font-semibold cursor-pointer">
          Restaurant Reviewer
        </h1>
      </div>
      {/* Mobile menu */}
      <div className="dropdown dropdown-end sm:hidden">
        {/* Dropdown menu icon */}
        <button type="button" tabIndex={0} className="btn btn-ghost text-white">
          ☰
        </button>
        {/* Menu buttons in dropdown menu */}
        <ul
          tabIndex={-1}
          className="dropdown-content menu bg-stone-100 rounded-box z-1 w-52 p-2
          shadow-sm text-black"
        >
          <li>
            <a href="/" className="rounded-xl">
              Home
            </a>
          </li>
          <li>
            <a href="/#restaurants" className="rounded-xl">
              Restaurants
            </a>
          </li>
          {/* Render login button if user isn't logged in */}
          {me === null && (
            <li>
              <a
                href="/login"
                className="text-orange-500 px-4 py-2 rounded-xl font-semibold hover:bg-orange-200
                transition-colors"
              >
                Login
              </a>
            </li>
          )}
          {/* Render profile and logout buttons if user is logged in */}
          {me && (
            <>
              <li>
                <a href="/feed" className="rounded-xl">
                  Feed
                </a>
              </li>
              {me.user_role === 'admin' && (
                <li>
                  <a href="/admin/restaurants" className="rounded-xl">
                    Manage Restaurants
                  </a>
                </li>
              )}
              <li>
                <a href={myProfile} className="rounded-xl">
                  Profile
                </a>
              </li>
              <li>
                <button
                  type="button"
                  className="text-orange-500 py-2 rounded-xl font-semibold hover:bg-orange-200
                  transition-colors"
                  onClick={onLogout}
                >
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>
      </div>

      {/* Desktop menu */}
      <div className="hidden sm:flex">
        <ul className="menu menu-horizontal justify-center px-0 sm:justify-end">
          <li>
            <a href="/" className="rounded-xl">
              Home
            </a>
          </li>
          <li>
            <a href="/#restaurants" className="rounded-xl">
              Restaurants
            </a>
          </li>
          {/* Render login button if user isn't logged in */}
          {me === null && (
            <li>
              <a
                href="/login"
                className="bg-white text-orange-500 px-4 py-1.5 rounded-xl font-semibold
                 hover:bg-orange-200 transition-colors"
              >
                Login
              </a>
            </li>
          )}
          {/* Render profile and logout buttons if user is logged in */}
          {me && (
            <>
              <li>
                <a href="/feed" className="rounded-xl">
                  Feed
                </a>
              </li>
              {me.user_role === 'admin' && (
                <li>
                  <a href="/admin/restaurants" className="rounded-xl">
                    Manage Restaurants
                  </a>
                </li>
              )}
              <li>
                <a
                  href={myProfile}
                  className="rounded-xl aria-current:border-none aria-current:bg-transparent"
                >
                  Profile
                </a>
              </li>
              <li>
                <button
                  type="button"
                  className="bg-white text-orange-500 px-4 py-1.5 rounded-xl font-semibold
                   hover:bg-orange-200 transition-colors"
                  onClick={onLogout}
                >
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

Navbar.propTypes = {
  me: PropTypes.shape({
    id: PropTypes.number,
    username: PropTypes.string,
    user_role: PropTypes.oneOf(['user', 'admin']),
  }).isRequired,
  myProfile: PropTypes.string.isRequired,
  onLogout: PropTypes.func.isRequired,
};

export default Navbar;
