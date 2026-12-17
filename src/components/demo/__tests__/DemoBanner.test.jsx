import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import DemoBanner from '../DemoBanner';
import { useDemo } from '../DemoContext';

vi.mock('../DemoContext', () => ({
  useDemo: vi.fn(),
}));

describe('DemoBanner', () => {
  const launchInstantFarmerDemo = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    useDemo.mockReturnValue({ launchInstantFarmerDemo });
  });

  it('renders demo banner and triggers launchInstantFarmerDemo on click', async () => {
    const user = userEvent.setup();
    render(<DemoBanner />);

    expect(screen.getByText('Try Demo Farm Account')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Launch Demo Farm/i }));
    expect(launchInstantFarmerDemo).toHaveBeenCalledTimes(1);
  });
});
