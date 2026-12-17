import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ForgotPasswordPage from '../ForgotPasswordPage';
import { sendOtp, verifyOtp, resetPassword } from '../../../utils/authUtils';

vi.mock('../../../utils/authUtils', () => ({
  sendOtp: vi.fn(),
  verifyOtp: vi.fn(),
  resetPassword: vi.fn(),
  isValidEmail: (e) => /\S+@\S+\.\S+/.test(e),
  isValidPassword: (p) => p.length >= 6,
}));

describe('ForgotPasswordPage', () => {
  const onBack = vi.fn();
  const onSuccess = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('validates email in step 1 and advances to step 2 on sendOtp success', async () => {
    const user = userEvent.setup();
    sendOtp.mockResolvedValueOnce({ success: true });

    render(<ForgotPasswordPage onBack={onBack} onSuccess={onSuccess} />);

    expect(screen.getByText('Forgot Password')).toBeInTheDocument();
    await user.type(screen.getByPlaceholderText('you@example.com'), 'user@farm.com');
    await user.click(screen.getByRole('button', { name: /Send Reset Code/i }));

    await waitFor(() => {
      expect(sendOtp).toHaveBeenCalledWith('user@farm.com');
      expect(screen.getByText(/Verify Code/i)).toBeInTheDocument();
    });
  });

  it('completes OTP verification and password reset', async () => {
    const user = userEvent.setup();
    sendOtp.mockResolvedValueOnce({ success: true });
    verifyOtp.mockResolvedValueOnce({ success: true, resetToken: 'tok-123' });
    resetPassword.mockResolvedValueOnce({ success: true });

    render(<ForgotPasswordPage onBack={onBack} onSuccess={onSuccess} />);

    await user.type(screen.getByPlaceholderText('you@example.com'), 'user@farm.com');
    await user.click(screen.getByRole('button', { name: /Send Reset Code/i }));

    const otpInputs = await screen.findAllByRole('textbox');
    for (let i = 0; i < 6; i++) {
      await user.type(otpInputs[i], String(i + 1));
    }
    await user.click(screen.getByRole('button', { name: /Verify Code/i }));

    expect(await screen.findByPlaceholderText('Minimum 6 characters')).toBeInTheDocument();
    await user.type(screen.getByPlaceholderText('Minimum 6 characters'), 'newpass123');
    await user.type(screen.getByPlaceholderText('Re-enter your password'), 'newpass123');
    await user.click(screen.getByRole('button', { name: /Set New Password/i }));

    await waitFor(() => {
      expect(resetPassword).toHaveBeenCalledWith('tok-123', 'newpass123');
      expect(onSuccess).toHaveBeenCalledTimes(1);
    });
  });
});
