import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import DemoHeaderButton from '../DemoHeaderButton';
import { useDemo } from '../DemoContext';

vi.mock('../DemoContext', () => ({ useDemo: vi.fn() }));

describe('DemoHeaderButton', () => {
  it('renders page guide name and triggers openGuideModal on click', async () => {
    const user = userEvent.setup();
    const openGuideModal = vi.fn();
    useDemo.mockReturnValue({
      currentPageGuide: { name: 'Crops' },
      openGuideModal,
    });

    render(<DemoHeaderButton />);
    expect(screen.getByText('(Crops)')).toBeInTheDocument();

    await user.click(screen.getByRole('button'));
    expect(openGuideModal).toHaveBeenCalledTimes(1);
  });
});
