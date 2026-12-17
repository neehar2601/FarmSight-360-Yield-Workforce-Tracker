import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import RegisterPage from '../RegisterPage';
import { useAuth } from '../../../contexts/AuthContext';

vi.mock('../../../contexts/AuthContext', () => ({
  useAuth: vi.fn(),
}));

vi.mock('../../../utils/authUtils', () => ({
  isValidEmail: (e) => /\S+@\S+\.\S+/.test(e),
  isValidPassword: (p) => p.length >= 6,
  emailExists: () => false,
}));

describe('RegisterPage', () => {
  const register = vi.fn();
  const onRegisterSuccess = vi.fn();
  const onNavigateToLogin = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    useAuth.mockReturnValue({ register });
  });

  it('validates step 1 and proceeds to step 2 to submit registration', async () => {
    const user = userEvent.setup();
    register.mockResolvedValueOnce({ success: true });

    render(
      <RegisterPage
        onRegisterSuccess={onRegisterSuccess}
        onNavigateToLogin={onNavigateToLogin}
      />
    );

    await user.click(screen.getByRole('button', { name: /Next/i }));
    expect(screen.getByText('Name is required')).toBeInTheDocument();

    await user.type(screen.getByPlaceholderText('John Doe'), 'Sita Devi');
    await user.type(screen.getByPlaceholderText('you@example.com'), 'sita@farm.com');
    await user.type(screen.getByLabelText(/^Password/i), 'pass123');
    await user.type(screen.getByLabelText(/^Confirm Password/i), 'pass123');
    await user.click(screen.getByRole('button', { name: /Next/i }));

    expect(screen.getByLabelText(/Farm Name/i)).toBeInTheDocument();

    await user.type(screen.getByLabelText(/Farm Name/i), 'Lotus Farm');
    await user.type(screen.getByLabelText(/Location/i), 'Pune');
    await user.click(screen.getByRole('button', { name: /Create Account|Register|Complete/i }));

    await waitFor(() => {
      expect(register).toHaveBeenCalled();
      expect(onRegisterSuccess).toHaveBeenCalledTimes(1);
    });
  });
});
