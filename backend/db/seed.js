// Fills an empty database with demo users, restaurants, reviews and follows.
// Run with `npm run seed` from backend/. Every demo user's password is "password123".

const db = require('../src/db');
const { hashPassword } = require('../src/passwords');

const DEMO_PASSWORD = 'password123';

const USERS = ['demo', 'alice', 'bob', 'carol', 'newbie'];
const FOLLOWS = [
  ['demo', 'alice'],
  ['demo', 'bob'],
  ['alice', 'demo'],
  ['bob', 'carol'],
];

// The last three have none, to show the placeholder.
const RESTAURANTS = [
  [
    2,
    "Mario's Pizza",
    'Hillsboro',
    '123 Main St',
    'Italian',
    '/images/pizza.jpg',
  ],
  [
    1,
    'Burger House',
    'Beaverton',
    '45 Canyon Rd',
    'American',
    '/images/burger.jpg',
  ],
  [
    3,
    'Sakura Sushi',
    'Hillsboro',
    '88 Baseline Rd',
    'Japanese',
    '/images/sushi.jpg',
  ],
  [1, 'Taco Loco', 'Portland', '900 Burnside St', 'Mexican', null],
  [2, 'Pho Real', 'Portland', '12 Division St', 'Vietnamese', null],
  [2, 'Green Bowl', 'Beaverton', '301 Murray Blvd', 'Healthy', null],
];

const COMMENTS = [
  'Great food and friendly staff.',
  'Portions were huge, will be back.',
  'A bit pricey but worth it.',
  'Service was slow tonight.',
  'Best in town, hands down.',
  null,
];

async function seed() {
  const [existing] = await db.query(
    'SELECT id FROM users WHERE username IN (?)',
    [USERS],
  );
  if (existing.length > 0) {
    console.log('Demo users already exist; nothing was changed.');
    return;
  }

  const passwordHash = await hashPassword(DEMO_PASSWORD);
  const userIds = {};
  await Promise.all(
    USERS.map(async (username) => {
      const [result] = await db.query(
        'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)',
        [username, `${username}@example.com`, passwordHash],
      );
      userIds[username] = result.insertId;
    }),
  );

  const [restaurantResult] = await db.query(
    'INSERT INTO restaurants (price, name, city, address, cuisine, image_url) VALUES ?',
    [RESTAURANTS],
  );

  const restaurantIds = RESTAURANTS.map(
    (_, i) => restaurantResult.insertId + i,
  );

  await db.query('INSERT INTO follows (follower_id, followee_id) VALUES ?', [
    FOLLOWS.map(([follower, followee]) => [
      userIds[follower],
      userIds[followee],
    ]),
  ]);

  const reviewers = ['demo', 'alice', 'bob', 'carol'];
  // Every reviewer reviews every restaurant once (schema allows one review per pair).
  const pairs = reviewers.flatMap((username) => restaurantIds.map((id) => [username, id]));
  const reviews = pairs.map(([username, restaurantId], i) => [
    userIds[username],
    username,
    restaurantId,
    (i % 5) + 1,
    COMMENTS[i % COMMENTS.length],
    new Date(Date.now() - i * 60 * 60 * 1000),
  ]);
  await db.query(
    'INSERT INTO reviews (user_id, username, restaurant_id, rating, body, created_at) VALUES ?',
    [reviews],
  );

  console.log(
    `Seeded ${USERS.length} users, ${RESTAURANTS.length} restaurants, `
      + `${reviews.length} reviews and ${FOLLOWS.length} follows.`,
  );
  console.log(
    `Log in as any of ${USERS.join(', ')} with password "${DEMO_PASSWORD}".`,
  );
}

seed()
  .catch((err) => {
    console.error(err.message);
    process.exitCode = 1;
  })
  .finally(() => db.end());
