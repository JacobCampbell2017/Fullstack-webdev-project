import './App.css';

function App() {
  return (
    <div>
      <nav className= 'navbar'>
        <h2>Restaurant Reviewer</h2>
        <ul>
          <li>Home</li>
          <li>Restaurants</li>
          <li>Reviews</li>
          <li>Login</li>
        </ul>
      </nav>

      <section className='hero'>
        <h1>Find the Best Restaurants Near You</h1>
        <p>Search, explore, and review your favorite restaurants.</p>

        <input
          type='text'
          placeholder='Search restaurants...'
        />
        <button type='button'>Search</button>
      </section>

      <section className='featured'>
        <h2>Featured Restaurants</h2>

        <div className='cards'>
          <div className='card'>
            <h3>🍕 Mario&apos;s Pizza</h3>
            <p>Italian Cuisine</p>
          </div>

          <div className='card'>
            <h3>🍔 Burger House</h3>
            <p>American Cuisine</p>
          </div>

          <div className='card'>
            <h3>🍣 Sushi World</h3>
            <p>Japanese Cuisine</p>
          </div>
        </div>
      </section>

      <footer>
        <p>© 2026 Restaurant Reviewer. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
