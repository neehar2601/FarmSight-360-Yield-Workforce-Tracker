import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import InventoryPage from '../InventoryPage';
import { useAuth } from '../../../contexts/AuthContext';
import {
  getInventoryCategories,
  getInventoryItems,
  getActiveCrops,
  getInventoryUsages,
} from '../../../utils/farmApi';

vi.mock('../../../contexts/AuthContext', () => ({ useAuth: vi.fn() }));
vi.mock('../../../utils/farmApi', () => ({
  getInventoryCategories: vi.fn(),
  createInventoryCategory: vi.fn(),
  getInventoryItems: vi.fn(),
  createInventoryItem: vi.fn(),
  updateInventoryItem: vi.fn(),
  buyInventoryItem: vi.fn(),
  sellInventoryItem: vi.fn(),
  useInventoryItem: vi.fn(),
  getActiveCrops: vi.fn(),
  getInventoryItemById: vi.fn(),
  tagInventoryTransaction: vi.fn(),
  getInventoryUsages: vi.fn(),
}));

describe('InventoryPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useAuth.mockReturnValue({ currentFarm: { id: 'f1', name: 'Green Farm' } });
    getInventoryCategories.mockResolvedValue({ data: [{ id: 'c1', name: 'Seeds' }] });
    getInventoryItems.mockResolvedValue({
      data: [{ id: 'i1', name: 'Wheat Seeds', category_name: 'Seeds', quantity: 25, unit: 'kg', avg_cost_per_unit: 50 }],
    });
    getActiveCrops.mockResolvedValue({ data: [] });
    getInventoryUsages.mockResolvedValue({ data: [] });
  });

  it('loads and renders inventory items', async () => {
    render(<InventoryPage />);

    await waitFor(() => {
      expect(getInventoryItems).toHaveBeenCalledWith('f1');
    });
    expect(await screen.findByText('Wheat Seeds')).toBeInTheDocument();
  });
});
