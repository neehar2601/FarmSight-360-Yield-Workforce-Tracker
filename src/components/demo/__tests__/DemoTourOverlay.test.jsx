import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import DemoTourOverlay from '../DemoTourOverlay';
import { useDemo } from '../DemoContext';
import { useTheme } from '../../../contexts/ThemeContext';

vi.mock('../DemoContext', () => ({ useDemo: vi.fn() }));
vi.mock('../../../contexts/ThemeContext', () => ({ useTheme: vi.fn() }));

describe('DemoTourOverlay', () => {
  const stopTour = vi.fn();
  const nextTourStep = vi.fn();
  const prevTourStep = vi.fn();
  const openGuideModal = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    useTheme.mockReturnValue({ theme: 'light' });
  });

  it('returns null when tour is inactive', () => {
    useDemo.mockReturnValue({
      isTourActive: false,
      currentTourStep: 0,
      currentPageGuide: { tourSteps: [] },
      stopTour,
      nextTourStep,
      prevTourStep,
      openGuideModal,
    });
    const { container } = render(<DemoTourOverlay />);
    expect(container.firstChild).toBeNull();
  });

  it('renders current tour step and handles next/skip controls', async () => {
    const user = userEvent.setup();
    useDemo.mockReturnValue({
      isTourActive: true,
      currentTourStep: 0,
      currentPageGuide: {
        name: 'Dashboard',
        tourSteps: [
          { title: 'Welcome', content: 'Overview of your farm', target: '#non-existent' },
          { title: 'Summary', content: 'Check totals', target: '#non-existent' },
        ],
      },
      stopTour,
      nextTourStep,
      prevTourStep,
      openGuideModal,
    });

    render(<DemoTourOverlay />);
    expect(screen.getByText('Welcome')).toBeInTheDocument();
    expect(screen.getByText('Overview of your farm')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Next/i }));
    expect(nextTourStep).toHaveBeenCalledTimes(1);
  });
});
