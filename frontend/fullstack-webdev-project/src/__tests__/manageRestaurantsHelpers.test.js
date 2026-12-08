import { describe, expect, it } from 'vitest';
import { errorText, matchesSearch } from '../pages/ManageRestaurants';

describe('matchesSearch', () => {
  const restaurant = { name: 'Pizza Palace', city: 'Springfield', cuisine: 'Italian' };

  it('matches on name, city or cuisine', () => {
    expect(matchesSearch(restaurant, 'pizza')).toBe(true);
    expect(matchesSearch(restaurant, 'springfield')).toBe(true);
    expect(matchesSearch(restaurant, 'italian')).toBe(true);
  });

  it('ignores case and surrounding spaces', () => {
    expect(matchesSearch(restaurant, '  PALACE  ')).toBe(true);
  });

  it('returns false when nothing matches', () => {
    expect(matchesSearch(restaurant, 'sushi')).toBe(false);
  });

  it('does not crash when a field is missing', () => {
    expect(matchesSearch({ name: 'Taco Town', city: null }, 'taco')).toBe(true);
  });

  it('matches everything on an empty search', () => {
    expect(matchesSearch(restaurant, '')).toBe(true);
  });
});

describe('errorText', () => {
  it('prefers the error field', () => {
    expect(errorText({ error: 'Not allowed', message: 'other' })).toBe('Not allowed');
  });

  it('falls back to the message field', () => {
    expect(errorText({ message: 'Restaurant not found' })).toBe('Restaurant not found');
  });

  it('falls back to a default message', () => {
    expect(errorText({})).toBe('Something went wrong.');
  });
});
