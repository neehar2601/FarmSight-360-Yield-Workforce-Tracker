import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import InitialSetup from '../InitialSetup';

describe('InitialSetup', () => {
  it('submits opening revenue and expenses to onComplete', async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();
    const onSkip = vi.fn();

    render(<InitialSetup onComplete={onComplete} onSkip={onSkip} />);

    await user.type(screen.getByLabelText(/Opening Revenue/i), '5000');
    await user.type(screen.getByLabelText(/Opening Expenses/i), '1200');
    await user.click(screen.getByRole('button', { name: 'Continue' }));

    expect(onComplete).toHaveBeenCalledWith(
      expect.objectContaining({
        revenue: 5000,
        expenses: 1200,
      })
    );
  });

  it('calls onSkip when skip button is clicked', async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();
    const onSkip = vi.fn();

    render(<InitialSetup onComplete={onComplete} onSkip={onSkip} />);
    await user.click(screen.getByRole('button', { name: 'Skip' }));

    expect(onSkip).toHaveBeenCalledTimes(1);
  });
});
