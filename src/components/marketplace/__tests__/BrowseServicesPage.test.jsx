import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import BrowseServicesPage from '../BrowseServicesPage';
import { spPublicApi } from '../../../utils/spApi';

vi.mock('../../../utils/spApi', () => ({
  spPublicApi: {
    listCategories: vi.fn(),
    listProviders: vi.fn(),
  },
}));

vi.mock('../ProviderCard', () => ({
  default: ({ provider }) => <div data-testid="provider-card">{provider.name}</div>,
}));

vi.mock('../ProviderDetailPage', () => ({
  default: ({ providerId }) => <div data-testid="provider-detail">{providerId}</div>,
}));

describe('BrowseServicesPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    spPublicApi.listCategories.mockResolvedValue({ categories: ['Harvesting', 'Ploughing'] });
    spPublicApi.listProviders.mockResolvedValue({
      providers: [{ id: 'p1', name: 'Kisan Crew' }],
      total: 1,
    });
  });

  it('loads and renders provider cards', async () => {
    render(<BrowseServicesPage />);

    await waitFor(() => {
      expect(screen.getByText('Kisan Crew')).toBeInTheDocument();
    });
  });

  it('renders ProviderDetailPage when selectedProviderId is provided', () => {
    render(<BrowseServicesPage selectedProviderId="p99" />);
    expect(screen.getByTestId('provider-detail')).toHaveTextContent('p99');
  });
});
