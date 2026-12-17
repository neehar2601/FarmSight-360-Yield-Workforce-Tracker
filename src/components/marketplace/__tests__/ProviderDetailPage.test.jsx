import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ProviderDetailPage from '../ProviderDetailPage';
import { spPublicApi } from '../../../utils/spApi';

vi.mock('../../../utils/spApi', () => ({
  spPublicApi: {
    getProvider: vi.fn(),
  },
}));

vi.mock('../AvailabilityCalendar', () => ({
  default: () => <div data-testid="availability-calendar" />,
}));

vi.mock('../BookingModal', () => ({
  default: () => <div data-testid="booking-modal" />,
}));

describe('ProviderDetailPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders provider details and handles back button', async () => {
    const user = userEvent.setup();
    const onBack = vi.fn();
    spPublicApi.getProvider.mockResolvedValueOnce({
      provider: {
        id: 'sp-1',
        name: 'AgriMaster',
        type: 'firm',
        location: 'Nashik',
        totalWorkers: 6,
        services: [{ id: 'srv-1', name: 'Tilling', category: 'Soil', price: 800, unit: 'per_acre' }],
      },
    });

    render(<ProviderDetailPage providerId="sp-1" onBack={onBack} />);

    expect(await screen.findByText('AgriMaster')).toBeInTheDocument();
    expect(screen.getByTestId('availability-calendar')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Back to Marketplace/i }));
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it('renders error view when provider fetch fails', async () => {
    spPublicApi.getProvider.mockRejectedValueOnce(new Error('Not found'));

    render(<ProviderDetailPage providerId="bad" onBack={vi.fn()} />);
    expect(await screen.findByText('Provider Not Found')).toBeInTheDocument();
  });
});
