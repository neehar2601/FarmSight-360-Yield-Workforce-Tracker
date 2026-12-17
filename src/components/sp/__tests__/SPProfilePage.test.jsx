import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SPProfilePage from '../SPProfilePage';
import { useSPAuth } from '../../../contexts/SPAuthContext';
import { spProviderApi, spPublicApi } from '../../../utils/spApi';

vi.mock('../../../contexts/SPAuthContext', () => ({ useSPAuth: vi.fn() }));
vi.mock('../../../utils/spApi', () => ({
  spProviderApi: {
    listMyServices: vi.fn(),
    createService: vi.fn(),
    updateService: vi.fn(),
    deleteService: vi.fn(),
  },
  spPublicApi: {
    listCategories: vi.fn(),
  },
}));
vi.mock('../SPBlockCalendar', () => ({
  default: () => <div data-testid="sp-block-calendar" />,
}));

describe('SPProfilePage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useSPAuth.mockReturnValue({
      currentSP: { id: 'sp-1', name: 'AgriPro', type: 'firm', totalWorkers: 10 },
      updateProfile: vi.fn(),
      refreshProfile: vi.fn(),
    });
    spProviderApi.listMyServices.mockResolvedValue({
      services: [{ id: 's1', name: 'Plowing', category: 'Soil', price: 700, unit: 'acre' }],
    });
    spPublicApi.listCategories.mockResolvedValue({ categories: ['Soil'] });
  });

  it('renders services and switches to calendar tab', async () => {
    const user = userEvent.setup();
    render(<SPProfilePage onBackToDashboard={vi.fn()} />);

    expect(await screen.findByText('Plowing')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Block Dates & Leave/i }));
    expect(screen.getByTestId('sp-block-calendar')).toBeInTheDocument();
  });
});
