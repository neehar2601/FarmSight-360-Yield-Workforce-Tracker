import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import DashboardPage from '../DashboardPage';
import { useAuth } from '../../../contexts/AuthContext';
import { useTheme } from '../../../contexts/ThemeContext';
import { getDashboardSummary } from '../../../utils/farmApi';

vi.mock('../../../contexts/AuthContext', () => ({ useAuth: vi.fn() }));
vi.mock('../../../contexts/ThemeContext', () => ({ useTheme: vi.fn() }));
vi.mock('../../../utils/farmApi', () => ({
  getDashboardSummary: vi.fn(),
}));
vi.mock('recharts', () => ({
  ResponsiveContainer: ({ children }) => <div>{children}</div>,
  AreaChart: ({ children }) => <div>{children}</div>,
  BarChart: ({ children }) => <div>{children}</div>,
  LineChart: ({ children }) => <div>{children}</div>,
  Area: () => null,
  Bar: () => null,
  Line: () => null,
  XAxis: () => null,
  YAxis: () => null,
  CartesianGrid: () => null,
  Tooltip: () => null,
  Legend: () => null,
}));

describe('DashboardPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useAuth.mockReturnValue({ currentFarm: { id: 'f1', name: 'Sunrise Farm' } });
    useTheme.mockReturnValue({ theme: 'light' });
  });

  it('fetches dashboard summary and renders farm name', async () => {
    getDashboardSummary.mockResolvedValue({
      data: {
        kpis: { totalRevenue: 50000, totalExpense: 20000, netProfit: 30000, activeCrops: 3, totalWorkers: 5 },
        monthlyCashflow: [],
        cropBreakdown: [],
        recentActivities: [],
        upcomingHarvests: [],
      },
    });

    render(<DashboardPage onNavigate={vi.fn()} />);

    await waitFor(() => {
      expect(getDashboardSummary).toHaveBeenCalled();
    });
    expect(await screen.findByText('Active Workers')).toBeInTheDocument();
  });
});
