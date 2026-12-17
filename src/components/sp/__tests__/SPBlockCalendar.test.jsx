import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import SPBlockCalendar from '../SPBlockCalendar';
import { spProviderApi } from '../../../utils/spApi';

vi.mock('../../../utils/spApi', () => ({
  spProviderApi: {
    getMyCalendar: vi.fn(),
    blockDates: vi.fn(),
    unblockDates: vi.fn(),
  },
}));

describe('SPBlockCalendar', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('loads and renders calendar weekdays', async () => {
    spProviderApi.getMyCalendar.mockResolvedValueOnce({
      days: [],
      blockedDates: [],
      bookings: [],
    });

    render(<SPBlockCalendar />);

    await waitFor(() => {
      expect(spProviderApi.getMyCalendar).toHaveBeenCalled();
    });
    expect(screen.getByText('Sun')).toBeInTheDocument();
    expect(screen.getByText('Mon')).toBeInTheDocument();
  });

  it('shows error when getMyCalendar fails', async () => {
    spProviderApi.getMyCalendar.mockRejectedValueOnce(new Error('Calendar error'));

    render(<SPBlockCalendar />);
    expect(await screen.findByText('Calendar error')).toBeInTheDocument();
  });
});
