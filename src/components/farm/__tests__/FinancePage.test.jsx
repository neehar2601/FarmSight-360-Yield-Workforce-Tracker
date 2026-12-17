import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import FinancePage from '../FinancePage';
import { useAuth } from '../../../contexts/AuthContext';
import {
  getFinanceSummary,
  getFinanceTransactions,
  getCropFinanceSummary,
  getInventoryActivityBreakdown,
  getActiveCrops,
} from '../../../utils/farmApi';
import {
  getFinanceTransactions as getWorkerTransactions,
  getActivityBreakdown,
} from '../../../utils/workerApi';

vi.mock('../../../contexts/AuthContext', () => ({ useAuth: vi.fn() }));
vi.mock('../../../utils/farmApi', () => ({
  getFinanceSummary: vi.fn(),
  getFinanceTransactions: vi.fn(),
  getCropFinanceSummary: vi.fn(),
  getInventoryActivityBreakdown: vi.fn(),
  getActiveCrops: vi.fn(),
  createFarmExpense: vi.fn(),
  deleteFarmExpense: vi.fn(),
}));
vi.mock('../../../utils/workerApi', () => ({
  getFinanceTransactions: vi.fn(),
  getActivityBreakdown: vi.fn(),
}));

describe('FinancePage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useAuth.mockReturnValue({ currentFarm: { id: 'f1', name: 'Green Farm' } });
    getFinanceSummary.mockResolvedValue({
      data: { totalRevenue: 12000, totalExpenses: 4000, netProfit: 8000, workerPayouts: 1500 },
    });
    getFinanceTransactions.mockResolvedValue({ data: [] });
    getCropFinanceSummary.mockResolvedValue({ data: [] });
    getInventoryActivityBreakdown.mockResolvedValue({ data: [] });
    getActiveCrops.mockResolvedValue({ data: [] });
    getWorkerTransactions.mockResolvedValue({ data: [] });
    getActivityBreakdown.mockResolvedValue({ data: [] });
  });

  it('loads and renders finance summary cards', async () => {
    render(<FinancePage />);

    await waitFor(() => {
      expect(getFinanceSummary).toHaveBeenCalled();
    });
    expect(await screen.findByText('Unified Financial Transactions')).toBeInTheDocument();
  });
});
