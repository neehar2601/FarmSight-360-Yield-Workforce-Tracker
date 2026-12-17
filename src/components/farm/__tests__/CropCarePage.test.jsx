import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import CropCarePage from '../CropCarePage';
import { useAuth } from '../../../contexts/AuthContext';
import {
  getInventoryItems,
  getInventoryUsages,
  getInventoryCategories,
  getActiveCrops,
  getInventoryActivityBreakdown,
} from '../../../utils/farmApi';

vi.mock('../../../contexts/AuthContext', () => ({ useAuth: vi.fn() }));
vi.mock('../../../utils/farmApi', () => ({
  getInventoryItems: vi.fn(),
  getInventoryUsages: vi.fn(),
  getInventoryCategories: vi.fn(),
  getActiveCrops: vi.fn(),
  getInventoryItemById: vi.fn(),
  getInventoryActivityBreakdown: vi.fn(),
  createInventoryItem: vi.fn(),
  updateInventoryItem: vi.fn(),
  buyInventoryItem: vi.fn(),
  useInventoryItem: vi.fn(),
  createInventoryCategory: vi.fn(),
}));
vi.mock('recharts', () => ({
  ResponsiveContainer: ({ children }) => <div>{children}</div>,
  BarChart: ({ children }) => <div>{children}</div>,
  Bar: () => null,
  XAxis: () => null,
  YAxis: () => null,
  CartesianGrid: () => null,
  Tooltip: () => null,
}));

describe('CropCarePage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useAuth.mockReturnValue({ currentFarm: { id: 'f1', name: 'Green Farm' } });
    getInventoryItems.mockResolvedValue({
      data: [{ id: 'i1', name: 'Urea', category_name: 'Fertiliser', quantity: 50, unit: 'kg', avg_cost_per_unit: 20 }],
    });
    getInventoryUsages.mockResolvedValue({ data: [] });
    getInventoryCategories.mockResolvedValue({ data: [{ id: 'c1', name: 'Fertiliser' }] });
    getActiveCrops.mockResolvedValue({ data: [] });
    getInventoryActivityBreakdown.mockResolvedValue({ data: [] });
  });

  it('loads and renders crop care inputs', async () => {
    render(<CropCarePage />);

    await waitFor(() => {
      expect(getInventoryItems).toHaveBeenCalledWith('f1');
    });
    expect(await screen.findByText('Urea')).toBeInTheDocument();
  });
});
