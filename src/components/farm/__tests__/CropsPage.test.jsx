import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import CropsPage from '../CropsPage';
import { useAuth } from '../../../contexts/AuthContext';
import { getCrops } from '../../../utils/farmApi';

vi.mock('../../../contexts/AuthContext', () => ({ useAuth: vi.fn() }));
vi.mock('../../../utils/farmApi', () => ({
  getCrops: vi.fn(),
  createCrop: vi.fn(),
  updateCrop: vi.fn(),
  archiveCrop: vi.fn(),
  harvestCrop: vi.fn(),
  sellCrop: vi.fn(),
  segregateCrop: vi.fn(),
  getCropHistory: vi.fn(),
  plantCropFromStock: vi.fn(),
  buyCropPlantingMaterial: vi.fn(),
}));

describe('CropsPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useAuth.mockReturnValue({ currentFarm: { id: 'f1', name: 'Green Farm' } });
  });

  it('loads and renders crops list', async () => {
    getCrops.mockResolvedValue({
      data: [
        {
          id: 'cr-1',
          name: 'Tomatoes',
          variety: 'Roma',
          crop_type: 'seasonal',
          status: 'active',
          area_planted: 2,
          harvest_unit: 'kg',
          total_harvested: 100,
          total_sold: 60,
          total_revenue: 3000,
          total_expense: 1000,
          planting_date: '2025-01-01',
        },
      ],
    });

    render(<CropsPage />);

    await waitFor(() => {
      expect(getCrops).toHaveBeenCalled();
    });
    expect(await screen.findByText('Tomatoes')).toBeInTheDocument();
  });
});
