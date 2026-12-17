import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  money,
  fmtDateTime,
  InvoiceStatusBadge,
  InvoiceThread,
  InvoiceDocument,
} from '../billingUi';

describe('billingUi', () => {
  it('formats money and dates', () => {
    expect(money(1500)).toContain('1,500.00');
    expect(fmtDateTime(null)).toBe('—');
    expect(fmtDateTime('2025-03-01T10:00:00Z')).not.toBe('—');
  });

  it('renders InvoiceStatusBadge for sp and farmer viewers', () => {
    const { rerender } = render(<InvoiceStatusBadge status="issued" viewer="sp" />);
    expect(screen.getByText('Sent — awaiting farmer')).toBeInTheDocument();

    rerender(<InvoiceStatusBadge status="issued" viewer="farmer" />);
    expect(screen.getByText('Bill received — please verify')).toBeInTheDocument();
  });

  it('renders InvoiceThread events and submits a new message', async () => {
    const user = userEvent.setup();
    const onPost = vi.fn().mockResolvedValueOnce({});
    const events = [
      { id: '1', actor: 'provider', type: 'issued', message: 'Bill sent', createdAt: '2025-03-01T10:00:00Z' },
    ];

    render(<InvoiceThread events={events} onPost={onPost} canPost />);
    expect(screen.getByText('Bill sent')).toBeInTheDocument();

    await user.type(screen.getByPlaceholderText('Write a message…'), 'Looks good');
    await user.click(screen.getByRole('button', { name: 'Send' }));

    await waitFor(() => {
      expect(onPost).toHaveBeenCalledWith('Looks good');
    });
  });

  it('renders InvoiceDocument with line items and total', () => {
    const invoice = {
      invoiceNumber: 'INV-101',
      status: 'paid',
      serviceName: 'Tractor Ploughing',
      serviceCategory: 'Machinery',
      startDate: '2025-03-01',
      endDate: '2025-03-01',
      spName: 'AgriPro',
      farmUserName: 'Raj',
      totalAmount: 2500,
      items: [{ id: 'l1', description: 'Ploughing 2 acres', quantity: 2, unit: 'acres', rate: 1250, amount: 2500 }],
    };

    render(<InvoiceDocument invoice={invoice} />);
    expect(screen.getByText('INV-101')).toBeInTheDocument();
    expect(screen.getByText('Ploughing 2 acres')).toBeInTheDocument();
  });
});
