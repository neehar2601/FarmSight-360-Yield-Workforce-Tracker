import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import DemoFloatingButton from '../DemoFloatingButton';
import { useDemo } from '../DemoContext';
import { useTheme } from '../../../contexts/ThemeContext';

vi.mock('../DemoContext', () => ({ useDemo: vi.fn() }));
vi.mock('../../../contexts/ThemeContext', () => ({ useTheme: vi.fn() }));

describe('DemoFloatingButton', () => {
  const openGuideModal = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    useTheme.mockReturnValue({ theme: 'light' });
  });

  it('hides when tour is active', () => {
    useDemo.mockReturnValue({
      currentPageGuide: { name: 'Dashboard' },
      openGuideModal,
      isTourActive: true,
    });
    const { container } = render(<DemoFloatingButton />);
    expect(container.firstChild).toBeNull();
  });

  it('renders button and opens guide modal on click', async () => {
    const user = userEvent.setup();
    useDemo.mockReturnValue({
      currentPageGuide: { name: 'Dashboard' },
      openGuideModal,
      isTourActive: false,
    });

    render(<DemoFloatingButton />);
    await user.click(screen.getByRole('button', { name: /How This Page Works/i }));
    expect(openGuideModal).toHaveBeenCalledTimes(1);
  });
});
