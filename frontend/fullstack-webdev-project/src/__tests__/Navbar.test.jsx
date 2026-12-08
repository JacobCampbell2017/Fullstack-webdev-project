import {
  describe, expect, it, vi,
} from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Navbar from '../components/Navbar';

describe('<Navbar />', () => {
  it('shows Login and hides user links when logged out', () => {
    render(<Navbar me={null} myProfile="" onLogout={() => {}} />);

    expect(screen.getAllByText('Login')).toHaveLength(2);
    expect(screen.queryAllByText('Feed')).toHaveLength(0);
    expect(screen.queryAllByText('Logout')).toHaveLength(0);
  });

  it('shows Feed, Profile and Logout for a regular user, but not Manage Restaurants', () => {
    const me = { id: 1, username: 'jacob', user_role: 'user' };
    render(<Navbar me={me} myProfile="/users/jacob" onLogout={() => {}} />);

    expect(screen.queryAllByText('Login')).toHaveLength(0);
    expect(screen.getAllByText('Feed')).toHaveLength(2);
    expect(screen.getAllByText('Profile')[0]).toHaveAttribute('href', '/users/jacob');
    expect(screen.queryAllByText('Manage Restaurants')).toHaveLength(0);
  });

  it('shows Manage Restaurants for an admin', () => {
    const me = { id: 2, username: 'boss', user_role: 'admin' };
    render(<Navbar me={me} myProfile="/users/boss" onLogout={() => {}} />);

    expect(screen.getAllByText('Manage Restaurants')[0])
      .toHaveAttribute('href', '/admin/restaurants');
  });

  it('calls onLogout when Logout is clicked', async () => {
    const onLogout = vi.fn();
    const me = { id: 1, username: 'jacob', user_role: 'user' };
    render(<Navbar me={me} myProfile="/users/jacob" onLogout={onLogout} />);

    await userEvent.click(screen.getAllByText('Logout')[0]);

    expect(onLogout).toHaveBeenCalledTimes(1);
  });
});
