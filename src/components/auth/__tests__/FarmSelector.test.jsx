import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FarmSelector from '../FarmSelector';
import { useAuth } from '../../../contexts/AuthContext';

vi.mock('../../../contexts/AuthContext', () => ({
  useAuth: vi.fn(),
}));

describe('FarmSelector', () => {
  const switchFarm = vi.fn();
  const onFarmSelected = vi.fn();
  const onAddFarm = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    useAuth.mockReturnValue({
      currentUser: {
        name: 'Farmer Raj',
        farms: [
          { id: 'f1', name: 'North Plot', location: 'Nashik', area: 5, areaUnit: 'acres' },
          { id: 'f2', name: 'South Plot', location: 'Pune', area: 3, areaUnit: 'hectares' },
        ],
      },
      switchFarm,
    });
  });

  it('returns null when currentUser or farms is missing', () => {
    useAuth.mockReturnValue({ currentUser: null, switchFarm });
    const { container } = render(<FarmSelector onFarmSelected={onFarmSelected} onAddFarm={onAddFarm} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders farm cards and calls onFarmSelected on click', async () => {
    const user = userEvent.setup();
    const selectedFarm = { id: 'f1', name: 'North Plot' };
    switchFarm.mockResolvedValueOnce({ success: true, farm: selectedFarm });

    render(<FarmSelector onFarmSelected={onFarmSelected} onAddFarm={onAddFarm} />);

    expect(screen.getByText('North Plot')).toBeInTheDocument();
    expect(screen.getByText('South Plot')).toBeInTheDocument();
    expect(screen.getByText('Farmer Raj')).toBeInTheDocument();

    await user.click(screen.getByText('North Plot'));

    await waitFor(() => {
      expect(switchFarm).toHaveBeenCalledWith('f1');
      expect(onFarmSelected).toHaveBeenCalledWith(selectedFarm);
    });
  });

  it('calls onAddFarm when Add New Farm card is clicked', async () => {
    const user = userEvent.setup();
    render(<FarmSelector onFarmSelected={onFarmSelected} onAddFarm={onAddFarm} />);

    await user.click(screen.getByText('Add New Farm'));
    expect(onAddFarm).toHaveBeenCalledTimes(1);
  });

  it('shows error if switchFarm fails', async () => {
    const user = userEvent.setup();
    switchFarm.mockResolvedValueOnce({ success: false, error: 'Access denied' });

    render(<FarmSelector onFarmSelected={onFarmSelected} onAddFarm={onAddFarm} />);
    await user.click(screen.getByText('North Plot'));

    expect(await screen.findByText('Access denied')).toBeInTheDocument();
  });
});
