import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BookingModal from '../BookingModal';
import { spFarmerBookingApi } from '../../../utils/spApi';
import { useAuth } from '../../../contexts/AuthContext';

vi.mock('../../../utils/spApi', () => ({
  spFarmerBookingApi: {
    createHold: vi.fn(),
    confirmHold: vi.fn(),
    releaseHold: vi.fn().mockResolvedValue({}),
  },
}));

vi.mock('../../../contexts/AuthContext', () => ({
  useAuth: vi.fn(),
}));

describe('BookingModal', () => {
  const provider = {
    id: 'sp-1',
    name: 'AgriHelpers',
    totalWorkers: 4,
    worksAsTeam: false,
    services: [
      { id: 'srv-1', name: 'Harvesting', price: 500, unit: 'day', category: 'Harvest' },
    ],
  };

  beforeEach(() => {
    vi.clearAllMocks();
    useAuth.mockReturnValue({ currentFarm: { id: 'f1', name: 'Green Farm' } });
  });

  it('renders service options and submits hold', async () => {
    const user = userEvent.setup();
    spFarmerBookingApi.createHold.mockResolvedValueOnce({
      booking: {
        id: 'b-1',
        holdExpiresAt: new Date(Date.now() + 600000).toISOString(),
        totalAmount: 500,
      },
    });

    render(<BookingModal provider={provider} onClose={vi.fn()} onSuccess={vi.fn()} />);

    expect(screen.getByText(/AgriHelpers/i)).toBeInTheDocument();
    const submitBtn = screen.getByRole('button', { name: /Hold Workers & Proceed to Review/i });
    await user.click(submitBtn);

    await waitFor(() => {
      expect(spFarmerBookingApi.createHold).toHaveBeenCalled();
    });
  });
});
