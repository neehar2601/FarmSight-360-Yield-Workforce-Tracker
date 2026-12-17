import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FeatureDemoModal from '../FeatureDemoModal';
import { useDemo } from '../DemoContext';
import { useTheme } from '../../../contexts/ThemeContext';

vi.mock('../DemoContext', () => ({ useDemo: vi.fn() }));
vi.mock('../../../contexts/ThemeContext', () => ({ useTheme: vi.fn() }));

describe('FeatureDemoModal', () => {
  const closeGuideModal = vi.fn();
  const startTour = vi.fn();
  const startTourAt = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    useTheme.mockReturnValue({ theme: 'light' });
  });

  it('returns null when modal is closed', () => {
    useDemo.mockReturnValue({
      isGuideModalOpen: false,
      closeGuideModal,
      currentPageGuide: { name: 'Dashboard', icon: '📊', sections: [] },
      startTour,
      startTourAt,
    });
    const { container } = render(<FeatureDemoModal />);
    expect(container.firstChild).toBeNull();
  });

  it('renders guide title and starts tour on button click', async () => {
    const user = userEvent.setup();
    useDemo.mockReturnValue({
      isGuideModalOpen: true,
      closeGuideModal,
      currentPageGuide: {
        name: 'Dashboard',
        icon: '📊',
        whatItDoes: 'Dashboard overview',
        howToNavigate: ['Use the top nav'],
        howToMakeEntries: ['Click Add'],
        keyFeatures: ['Live summary'],
        componentsGuide: [],
        tourSteps: [{ title: 'Step 1', content: 'Desc' }],
      },
      startTour,
      startTourAt,
    });

    render(<FeatureDemoModal />);
    expect(screen.getByText('Dashboard')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Start Step-by-Step Tour/i }));
    expect(closeGuideModal).toHaveBeenCalledTimes(1);
    expect(startTour).toHaveBeenCalledTimes(1);
  });
});
