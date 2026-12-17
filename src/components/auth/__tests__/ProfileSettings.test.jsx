import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ProfileSettings from '../ProfileSettings';
import { useAuth } from '../../../contexts/AuthContext';
import { changePassword } from '../../../utils/authUtils';

vi.mock('../../../contexts/AuthContext', () => ({
  useAuth: vi.fn(),
}));

vi.mock('../../../utils/authUtils', () => ({
  uploadAvatar: vi.fn(),
  changePassword: vi.fn(),
}));

describe('ProfileSettings', () => {
  const onClose = vi.fn();
  const setCurrentUser = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    useAuth.mockReturnValue({
      currentUser: { name: 'Ramesh Kumar', email: 'ramesh@farm.com', avatarUrl: null },
      setCurrentUser,
    });
  });

  it('renders user email and initials', () => {
    render(<ProfileSettings onClose={onClose} />);
    expect(screen.getByText('Profile Settings')).toBeInTheDocument();
    expect(screen.getByText('ramesh@farm.com')).toBeInTheDocument();
    expect(screen.getByText('RK')).toBeInTheDocument();
  });

  it('validates and submits password change', async () => {
    const user = userEvent.setup();
    changePassword.mockResolvedValueOnce({ success: true });

    render(<ProfileSettings onClose={onClose} />);

    await user.type(screen.getByPlaceholderText('Your current password'), 'oldpass1');
    await user.type(screen.getByPlaceholderText('Minimum 6 characters'), 'newpass123');
    await user.type(screen.getByPlaceholderText('Re-enter new password'), 'newpass123');
    await user.click(screen.getByRole('button', { name: /Update Password/i }));

    await waitFor(() => {
      expect(changePassword).toHaveBeenCalledWith(null, 'oldpass1', 'newpass123');
      expect(screen.getByText(/Password changed successfully!/i)).toBeInTheDocument();
    });
  });
});
