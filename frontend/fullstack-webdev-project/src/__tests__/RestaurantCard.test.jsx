import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import RestaurantCard from '../components/RestaurantCard';

const baseProps = {
  id: 'card-1',
  restaurantId: 1,
  image: 'https://example.com/pizza.jpg',
  name: 'Pizza Palace',
  location: 'Springfield',
  hours: '11am - 10pm',
  rating: '4.5',
  ratingStars: '⭐⭐⭐⭐',
  cuisine: 'Italian',
  mostRecentReview: '',
  username: '',
};

describe('<RestaurantCard />', () => {
  it('renders the restaurant details from its props', () => {
    render(<RestaurantCard {...baseProps} />);

    expect(screen.getByRole('heading', { name: 'Pizza Palace' })).toBeInTheDocument();
    expect(screen.getByText(/Springfield/)).toBeInTheDocument();
    expect(screen.getByText(/11am - 10pm/)).toBeInTheDocument();
    expect(screen.getByText('Italian')).toBeInTheDocument();
    expect(screen.getByAltText('Pizza Palace')).toHaveAttribute('src', baseProps.image);
  });

  it('shows "No reviews yet" when there is no recent review', () => {
    render(<RestaurantCard {...baseProps} />);

    expect(screen.getByText('No reviews yet')).toBeInTheDocument();
    expect(screen.queryByText('Most recent review')).not.toBeInTheDocument();
  });

  it('shows the most recent review and its author when there is one', () => {
    render(
      <RestaurantCard {...baseProps} mostRecentReview="Best crust in town!" username="jacob" />,
    );

    expect(screen.getByText('Most recent review')).toBeInTheDocument();
    expect(screen.getByText('Best crust in town!')).toBeInTheDocument();
    expect(screen.getByText('jacob')).toBeInTheDocument();
    expect(screen.queryByText('No reviews yet')).not.toBeInTheDocument();
  });
});
