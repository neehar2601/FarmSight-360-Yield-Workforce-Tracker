import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SPRegisterPage from '../SPRegisterPage';
import { useSPAuth } from '../../../contexts/SPAuthContext';

vi.mock('../../../contexts/SPAuthContext', () => ({ useSPAuth: vi.fn() }));

describe('SPRegisterPage', () => {
  const register = vi.fn();
  const onRegisterSuccess = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    useSPAuth.mockReturnValue({ register });
  });

  it('validates required fields and submits registration', async () => {
    const user = userEvent.setup();
    register.mockResolvedValueOnce({ provider: { id: 'sp-1' } });

    const { container } = render(<SPRegisterPage onNavigateToLogin={vi.fn()} onRegisterSuccess={onRegisterSuccess} />);

    await user.click(screen.getByRole('button', { name: /Register as Service Provider/i }));
    expect(screen.getByText('Name or Firm Name is required')).toBeInTheDocument();

    await user.type(container.querySelector('input[name="name"]'), 'AgriCrew');
    await user.type(container.querySelector('input[name="email"]'), 'crew@farm.com');
    await user.type(container.querySelector('input[name="password"]'), 'password123');
    await user.click(screen.getByRole('button', { name: /Register as Service Provider/i }));

    await waitFor(() => {
      expect(register).toHaveBeenCalled();
      expect(onRegisterSuccess).toHaveBeenCalled();
    });
  });
});
