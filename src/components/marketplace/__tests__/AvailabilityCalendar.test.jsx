import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AvailabilityCalendar from '../AvailabilityCalendar';
import { spPublicApi } from '../../../utils/spApi';

vi.mock('../../../utils/spApi', () => ({
  spPublicApi: {
    getMonthCalendar: vi.fn(),
  },
}));

describe('AvailabilityCalendar', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('fetches month calendar and displays worker capacity', async () => {
    const today = new Date();
    const ym = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
    spPublicApi.getMonthCalendar.mockResolvedValueOnce({
      totalWorkers: 5,
      worksAsTeam: false,
      teamSize: 1,
      days: [
        { date: `${ym}-28`, availableWorkers: 3, isBlocked: false },
      ],
    });

    render(<AvailabilityCalendar spId="sp-1" onSelectDate={vi.fn()} />);

    expect(await screen.findByText('5 Workers Capacity')).toBeInTheDocument();
    expect(spPublicApi.getMonthCalendar).toHaveBeenCalledWith('sp-1', expect.any(String));
  });

  it('shows error state if getMonthCalendar fails', async () => {
    spPublicApi.getMonthCalendar.mockRejectedValueOnce(new Error('Calendar unavailable'));

    render(<AvailabilityCalendar spId="sp-1" onSelectDate={vi.fn()} />);
    expect(await screen.findByText('Calendar unavailable')).toBeInTheDocument();
  });
});
