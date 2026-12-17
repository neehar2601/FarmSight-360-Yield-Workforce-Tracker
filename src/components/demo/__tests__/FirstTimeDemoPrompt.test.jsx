import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FirstTimeDemoPrompt from '../FirstTimeDemoPrompt';
import { useDemo } from '../DemoContext';
import { useTheme } from '../../../contexts/ThemeContext';

vi.mock('../DemoContext', () => ({ useDemo: vi.fn() }));
vi.mock('../../../contexts/ThemeContext', () => ({ useTheme: vi.fn() }));

describe('FirstTimeDemoPrompt', () => {
  const markPageSeen = vi.fn();
  const startTour = vi.fn();
  const openGuideModal = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers();
    useTheme.mockReturnValue({ theme: 'light' });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('becomes visible after delay for unseen page and handles dismiss', () => {
    useDemo.mockReturnValue({
      currentPageGuide: { id: 'dashboard', name: 'Dashboard', icon: '📊' },
      shouldShowFirstTimePrompt: () => true,
      markPageSeen,
      startTour,
      openGuideModal,
    });

    render(<FirstTimeDemoPrompt />);
    expect(screen.queryByText(/First time on Dashboard/i)).not.toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(700);
    });

    expect(screen.getByText(/First time on Dashboard/i)).toBeInTheDocument();
  });

  it('calls markPageSeen when dismissed', async () => {
    vi.useRealTimers();
    const user = userEvent.setup();
    useDemo.mockReturnValue({
      currentPageGuide: { id: 'dashboard', name: 'Dashboard', icon: '📊' },
      shouldShowFirstTimePrompt: () => true,
      markPageSeen,
      startTour,
      openGuideModal,
    });

    render(<FirstTimeDemoPrompt />);
    const dismissBtn = await screen.findByTitle('Dismiss');
    await user.click(dismissBtn);
    expect(markPageSeen).toHaveBeenCalledWith('dashboard');
  });
});
