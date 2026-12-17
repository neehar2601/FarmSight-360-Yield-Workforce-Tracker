import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FarmerInvoiceModal from '../FarmerInvoiceModal';
import { spFarmerBookingApi } from '../../../utils/spApi';

vi.mock('../../../utils/spApi', () => ({
  spFarmerBookingApi: {
    getInvoice: vi.fn(),
    approveInvoice: vi.fn(),
    disputeInvoice: vi.fn(),
    messageInvoice: vi.fn(),
    payInvoiceCash: vi.fn(),
  },
}));

describe('FarmerInvoiceModal', () => {
  const baseInvoice = {
    id: 'inv-1',
    invoiceNumber: 'INV-001',
    status: 'issued',
    serviceName: 'Spraying',
    serviceCategory: 'Crop Care',
    startDate: '2025-03-10',
    endDate: '2025-03-10',
    spName: 'AgriCare',
    totalAmount: 1000,
    items: [{ id: 'i1', description: 'Spraying 2 acres', quantity: 2, unit: 'acres', rate: 500, amount: 1000 }],
  };

  beforeEach(() => {
    vi.clearAllMocks();
    spFarmerBookingApi.getInvoice.mockResolvedValue({
      invoice: baseInvoice,
      events: [],
      paymentMethods: [],
    });
  });

  it('loads and displays invoice details and approves bill', async () => {
    const user = userEvent.setup();
    spFarmerBookingApi.approveInvoice.mockResolvedValueOnce({
      invoice: { ...baseInvoice, status: 'approved' },
      events: [],
    });

    render(<FarmerInvoiceModal invoiceId="inv-1" onClose={vi.fn()} onChanged={vi.fn()} />);

    expect(await screen.findByText(/INV-001/)).toBeInTheDocument();
    const approveBtn = screen.getByRole('button', { name: /Looks correct/i });
    await user.click(approveBtn);

    await waitFor(() => {
      expect(spFarmerBookingApi.approveInvoice).toHaveBeenCalledWith('inv-1');
    });
  });
});
