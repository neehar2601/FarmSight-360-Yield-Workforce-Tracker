import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginPage from '../LoginPage';
import { useAuth } from '../../../contexts/AuthContext';
import { useSPAuth } from '../../../contexts/SPAuthContext';

vi.mock('../../../contexts/AuthContext', () => ({
  useAuth: vi.fn(),
}));

vi.mock('../../../contexts/SPAuthContext', () => ({
  useSPAuth: vi.fn(),
}));

vi.mock('../../demo/DemoBanner', () => ({
  default: () => <div data-testid="demo-banner" />,
}));

describe('LoginPage', () => {
  const farmLogin = vi.fn();
  const spLogin = vi.fn();
  const onLoginSuccess = vi.fn();
  const onSPLoginSuccess = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    useAuth.mockReturnValue({ login: farmLogin });
    useSPAuth.mockReturnValue({ login: spLogin });
  });

  it('validates required email and password', async () => {
    const user = userEvent.setup();
    render(<LoginPage onLoginSuccess={onLoginSuccess} />);

    await user.click(screen.getByRole('button', { name: /Sign In/i }));
    expect(screen.getByText('Email is required')).toBeInTheDocument();
    expect(screen.getByText('Password is required')).toBeInTheDocument();
    expect(farmLogin).not.toHaveBeenCalled();
  });

  it('logs in as farmer and calls onLoginSuccess', async () => {
    const user = userEvent.setup();
    const res = { success: true, user: { id: 1 } };
    farmLogin.mockResolvedValueOnce(res);

    render(<LoginPage onLoginSuccess={onLoginSuccess} />);

    await user.type(screen.getByPlaceholderText('farmer@example.com'), 'farmer@farm.com');
    await user.type(screen.getByPlaceholderText('••••••••'), 'pass123');
    await user.click(screen.getByRole('button', { name: /Sign In/i }));

    await waitFor(() => {
      expect(farmLogin).toHaveBeenCalledWith('farmer@farm.com', 'pass123');
      expect(onLoginSuccess).toHaveBeenCalledWith(res);
    });
  });

  it('switches to Service Provider role and calls spLogin', async () => {
    const user = userEvent.setup();
    const res = { provider: { id: 'sp-1' } };
    spLogin.mockResolvedValueOnce(res);

    render(<LoginPage onLoginSuccess={onLoginSuccess} onSPLoginSuccess={onSPLoginSuccess} />);

    await user.click(screen.getByRole('button', { name: /Service Provider/i }));
    await user.type(screen.getByPlaceholderText('provider@example.com'), 'sp@farm.com');
    await user.type(screen.getByPlaceholderText('••••••••'), 'pass123');
    await user.click(screen.getByRole('button', { name: /Sign In/i }));

    await waitFor(() => {
      expect(spLogin).toHaveBeenCalledWith('sp@farm.com', 'pass123');
      expect(onSPLoginSuccess).toHaveBeenCalledWith(res);
    });
  });
});
