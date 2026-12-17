import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import MyBookingsPage from '../MyBookingsPage';
import { spFarmerBookingApi } from '../../../utils/spApi';

vi.mock('../../../utils/spApi', () => ({
  spFarmerBookingApi: {
    listMyBookings: vi.fn(),
    cancelBooking: vi.fn(),
  },
}));

vi.mock('../FarmerInvoiceModal', () => ({
  default: () => <div data-testid="farmer-invoice-modal" />,
}));

describe('MyBookingsPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders list of bookings', async () => {
    spFarmerBookingApi.listMyBookings.mockResolvedValueOnce({
      bookings: [
        {
          id: 'bk-1',
          status: 'confirmed',
          serviceName: 'Harvesting',
          spName: 'AgriTeam',
          startDate: '2025-04-01',
          endDate: '2025-04-02',
          workersNeeded: 3,
          totalAmount: 3000,
        },
      ],
    });

    render(<MyBookingsPage />);

    expect(await screen.findByText('Harvesting')).toBeInTheDocument();
    expect(screen.getAllByText('Confirmed').length).toBeGreaterThanOrEqual(2);
  });

  it('renders error state when listMyBookings fails', async () => {
    spFarmerBookingApi.listMyBookings.mockRejectedValueOnce(new Error('Network error'));

    render(<MyBookingsPage />);
    expect(await screen.findByText('Network error')).toBeInTheDocument();
  });
});
