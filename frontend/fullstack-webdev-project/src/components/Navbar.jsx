function Navbar() {
  return (
    <nav className="navbar bg-orange-500 px-4 text-white shadow-md sm:px-6">
      <div className="flex-1">
        <a className="px-0 text-lg sm:text-xl font-semibold cursor-pointer">
          Restaurant Reviewer
        </a>
      </div>
      {/* Mobile menu */}
      <div className="dropdown dropdown-end sm:hidden">
        <button tabIndex={0} role="button" className="btn btn-ghost text-white">
          ☰
        </button>
        <ul
          tabIndex={-1}
          className="dropdown-content menu bg-stone-100 rounded-box z-1 w-52 p-2 shadow-sm text-black"
        >
          <li>
            <a href="/" className="rounded-xl">
              Home
            </a>
          </li>
          <li>
            <a href="#restaurants" className="rounded-xl">
              Restaurants
            </a>
          </li>
          <li>
            <a href="#reviews" className="rounded-xl">
              Reviews
            </a>
          </li>
          <li>
            <a
              href="/login"
              className="text-orange-500 px-4 py-2 rounded-xl font-semibold hover:bg-orange-200 transition-colors"
            >
              Login
            </a>
          </li>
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
            <a href="#restaurants" className="rounded-xl">
              Restaurants
            </a>
          </li>
          <li>
            <a href="#reviews" className="rounded-xl">
              Reviews
            </a>
          </li>
          <li>
            <a
              href="/login"
              className="bg-white text-orange-500 px-4 py-2 rounded-xl font-semibold hover:bg-orange-200 transition-colors"
            >
              Login
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
