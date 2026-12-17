import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SPApp from '../SPApp';
import { useSPAuth } from '../../../contexts/SPAuthContext';
import { useTheme } from '../../../contexts/ThemeContext';

vi.mock('../../../contexts/SPAuthContext', () => ({ useSPAuth: vi.fn() }));
vi.mock('../../../contexts/ThemeContext', () => ({ useTheme: vi.fn() }));
vi.mock('../SPDashboard', () => ({ default: () => <div data-testid="sp-dashboard" /> }));
vi.mock('../SPProfilePage', () => ({ default: () => <div data-testid="sp-profile" /> }));
vi.mock('../../demo/DemoHeaderButton', () => ({ default: () => <div data-testid="demo-header-btn" /> }));

describe('SPApp', () => {
  const logout = vi.fn();
  const toggleTheme = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    window.history.pushState({}, '', '/sp/dashboard');
    useSPAuth.mockReturnValue({
      currentSP: { name: 'AgriPro', type: 'firm' },
      logout,
    });
    useTheme.mockReturnValue({ theme: 'light', toggleTheme });
  });

  it('renders SPDashboard by default and switches to SPProfilePage', async () => {
    const user = userEvent.setup();
    render(<SPApp />);

    expect(screen.getByText('Farm360 SP Portal')).toBeInTheDocument();
    expect(screen.getByTestId('sp-dashboard')).toBeInTheDocument();

    await user.click(screen.getAllByRole('button', { name: /Services & Profile/i })[0]);
    expect(screen.getByTestId('sp-profile')).toBeInTheDocument();
  });
});
