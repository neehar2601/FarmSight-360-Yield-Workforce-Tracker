import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import SPInvoiceModal from '../SPInvoiceModal';
import { spProviderApi } from '../../../utils/spApi';

vi.mock('../../../utils/spApi', () => ({
  spProviderApi: {
    getInvoice: vi.fn(),
    updateInvoice: vi.fn(),
    issueInvoice: vi.fn(),
    markPaidCash: vi.fn(),
    messageInvoice: vi.fn(),
  },
}));

describe('SPInvoiceModal', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('loads and displays invoice number and line item', async () => {
    spProviderApi.getInvoice.mockResolvedValueOnce({
      invoice: {
        id: 'inv-1',
        invoiceNumber: 'INV-500',
        status: 'draft',
        serviceName: 'Harvesting',
        serviceCategory: 'Harvest',
        startDate: '2025-03-01',
        endDate: '2025-03-01',
        spName: 'AgriPro',
        totalAmount: 2000,
        items: [{ id: 'it-1', kind: 'service', description: 'Harvest work', quantity: 2, unit: 'day', rate: 1000 }],
      },
      events: [],
    });

    render(<SPInvoiceModal invoiceId="inv-1" onClose={vi.fn()} onChanged={vi.fn()} />);

    expect(await screen.findByText(/INV-500/)).toBeInTheDocument();
    expect(screen.getByDisplayValue('Harvest work')).toBeInTheDocument();
  });
});
