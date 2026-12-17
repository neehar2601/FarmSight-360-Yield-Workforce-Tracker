import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import SPDashboard from '../SPDashboard';
import { useSPAuth } from '../../../contexts/SPAuthContext';
import { spProviderApi } from '../../../utils/spApi';

vi.mock('../../../contexts/SPAuthContext', () => ({ useSPAuth: vi.fn() }));
vi.mock('../../../utils/spApi', () => ({
  spProviderApi: {
    listBookings: vi.fn(),
    updateBookingStatus: vi.fn(),
    completeBooking: vi.fn(),
  },
}));
vi.mock('../../marketplace/AvailabilityCalendar', () => ({
  default: () => <div data-testid="availability-calendar" />,
}));
vi.mock('./SPInvoiceModal', () => ({
  default: () => <div data-testid="sp-invoice-modal" />,
}));

describe('SPDashboard', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useSPAuth.mockReturnValue({
      currentSP: { id: 'sp-1', name: 'AgriPro', totalWorkers: 5 },
    });
  });

  it('renders bookings returned from listBookings', async () => {
    spProviderApi.listBookings.mockResolvedValueOnce({
      bookings: [
        {
          id: 'b1',
          status: 'pending',
          serviceName: 'Weeding',
          farmUserName: 'Farmer One',
          startDate: '2025-05-01',
          endDate: '2025-05-02',
          workersNeeded: 2,
          totalAmount: 1600,
        },
      ],
    });

    render(<SPDashboard onNavigateToProfile={vi.fn()} />);

    expect(await screen.findByText(/Weeding/)).toBeInTheDocument();
    expect(screen.getByText('Farmer One')).toBeInTheDocument();
  });

  it('handles listBookings failure gracefully', async () => {
    spProviderApi.listBookings.mockRejectedValueOnce(new Error('Failed to load'));

    render(<SPDashboard onNavigateToProfile={vi.fn()} />);
    expect(await screen.findByText('No pending requests awaiting confirmation.')).toBeInTheDocument();
  });
});
