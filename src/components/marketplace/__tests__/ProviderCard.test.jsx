import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ProviderCard from '../ProviderCard';

describe('ProviderCard', () => {
  const provider = {
    id: 'sp-1',
    name: 'GreenForce',
    type: 'firm',
    location: 'Pune',
    bio: 'Experienced harvesting crew',
    isVerified: true,
    totalWorkers: 8,
    worksAsTeam: true,
    teamSize: 4,
    services: [{ id: 's1', category: 'Harvest', price: 450, unit: 'per_worker_per_day' }],
  };

  it('renders provider info and calls onSelect on click', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();

    render(<ProviderCard provider={provider} onSelect={onSelect} isFirst />);

    expect(screen.getByText('GreenForce')).toBeInTheDocument();
    expect(screen.getByText('Workforce Firm')).toBeInTheDocument();
    expect(screen.getByText('8 Workers')).toBeInTheDocument();
    expect(screen.getByText(/Teams of 4/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button'));
    expect(onSelect).toHaveBeenCalledWith(provider);
  });
});
