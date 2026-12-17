import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AccountSettings from '../AccountSettings';
import { useAuth } from '../../../contexts/AuthContext';
import { useTheme } from '../../../contexts/ThemeContext';

vi.mock('../../../contexts/AuthContext', () => ({
  useAuth: vi.fn(),
}));

vi.mock('../../../contexts/ThemeContext', () => ({
  useTheme: vi.fn(),
}));

vi.mock('../../../utils/apiClient', () => ({
  default: { post: vi.fn(), delete: vi.fn() },
}));

vi.mock('../../../utils/farmApi', () => ({
  getArchivedFarms: vi.fn().mockResolvedValue({ data: [] }),
  getArchivedFarmData: vi.fn().mockResolvedValue({ data: { crops: [], inventory: [] } }),
}));

describe('AccountSettings', () => {
  const updateProfile = vi.fn();
  const setTheme = vi.fn();
  const onClose = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    useAuth.mockReturnValue({
      currentUser: {
        name: 'Kiran Patel',
        email: 'kiran@farm.com',
        farms: [{ id: 'f1', name: 'Main Farm', location: 'Surat', area: 10, areaUnit: 'acres' }],
      },
      currentFarm: { id: 'f1', name: 'Main Farm' },
      updateProfile,
      changePassword: vi.fn(),
      addFarm: vi.fn(),
      updateFarm: vi.fn(),
      deleteFarm: vi.fn(),
      switchFarm: vi.fn(),
      logout: vi.fn(),
    });
    useTheme.mockReturnValue({ theme: 'light', setTheme });
  });

  it('renders profile tab by default and switches tabs', async () => {
    const user = userEvent.setup();
    render(<AccountSettings onClose={onClose} />);

    expect(screen.getByDisplayValue('Kiran Patel')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Appearance/i }));
    expect(screen.getByText(/Light/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Farms' }));
    await waitFor(() => {
      expect(screen.getByText('Main Farm')).toBeInTheDocument();
    });
  });

  it('calls updateProfile when saving profile form', async () => {
    const user = userEvent.setup();
    updateProfile.mockResolvedValueOnce({ success: true });

    render(<AccountSettings onClose={onClose} />);
    await user.click(screen.getByRole('button', { name: /Update Profile/i }));

    await waitFor(() => {
      expect(updateProfile).toHaveBeenCalled();
    });
  });
});
