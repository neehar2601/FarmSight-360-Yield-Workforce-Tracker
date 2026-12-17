import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DemoProvider, useDemo } from '../DemoContext';

function TestConsumer() {
  const { isGuideModalOpen, openGuideModal, closeGuideModal, shouldShowFirstTimePrompt, markPageSeen } = useDemo();
  return (
    <div>
      <span data-testid="modal-open">{String(isGuideModalOpen)}</span>
      <span data-testid="first-time">{String(shouldShowFirstTimePrompt('dashboard'))}</span>
      <button onClick={openGuideModal}>Open</button>
      <button onClick={closeGuideModal}>Close</button>
      <button onClick={() => markPageSeen('dashboard')}>Seen</button>
    </div>
  );
}

describe('DemoContext', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('provides modal state and first-time page seen tracking', async () => {
    const user = userEvent.setup();
    render(
      <DemoProvider>
        <TestConsumer />
      </DemoProvider>
    );

    expect(screen.getByTestId('modal-open')).toHaveTextContent('false');
    expect(screen.getByTestId('first-time')).toHaveTextContent('true');

    await user.click(screen.getByText('Open'));
    expect(screen.getByTestId('modal-open')).toHaveTextContent('true');

    await user.click(screen.getByText('Close'));
    expect(screen.getByTestId('modal-open')).toHaveTextContent('false');

    await user.click(screen.getByText('Seen'));
    expect(screen.getByTestId('first-time')).toHaveTextContent('false');
  });
});
