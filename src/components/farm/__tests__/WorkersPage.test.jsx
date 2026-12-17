import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import WorkersPage from '../WorkersPage';
import { useAuth } from '../../../contexts/AuthContext';
import {
  getWorkersOverview,
  getInactiveWorkers,
  getAttendance,
  getFinanceTransactions,
} from '../../../utils/workerApi';
import { getActiveCrops } from '../../../utils/farmApi';

vi.mock('../../../contexts/AuthContext', () => ({ useAuth: vi.fn() }));
vi.mock('../../../utils/workerApi', () => ({
  getWorkersOverview: vi.fn(),
  getInactiveWorkers: vi.fn(),
  createWorker: vi.fn(),
  updateWorker: vi.fn(),
  setWorkerStatus: vi.fn(),
  upsertAttendance: vi.fn(),
  getAttendance: vi.fn(),
  recordAdvance: vi.fn(),
  recordBonus: vi.fn(),
  recordLoanSettlement: vi.fn(),
  processPayout: vi.fn(),
  getFinanceTransactions: vi.fn(),
}));
vi.mock('../../../utils/farmApi', () => ({
  getActiveCrops: vi.fn(),
}));

describe('WorkersPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useAuth.mockReturnValue({ currentFarm: { id: 'f1', name: 'Green Farm' } });
    getWorkersOverview.mockResolvedValue({
      data: [
        { id: 'w1', name: 'Suresh', role: 'Harvester', per_day_salary: 500, is_active: true, net_payable: 1000 },
      ],
    });
    getInactiveWorkers.mockResolvedValue({ data: [] });
    getAttendance.mockResolvedValue({ data: [] });
    getFinanceTransactions.mockResolvedValue({ data: [] });
    getActiveCrops.mockResolvedValue({ data: [] });
  });

  it('loads and renders worker cards', async () => {
    render(<WorkersPage />);

    await waitFor(() => {
      expect(getWorkersOverview).toHaveBeenCalledWith('f1');
    });
    expect(await screen.findByText('Suresh')).toBeInTheDocument();
  });
});
