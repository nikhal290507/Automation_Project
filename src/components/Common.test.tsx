import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Badge, Card, EmptyState, PageLoader } from './Common';

describe('Common dashboard components (UI)', () => {
  it('renders a Card with its children', () => {
    render(<Card><p>Total automations: 4</p></Card>);
    expect(screen.getByText('Total automations: 4')).toBeInTheDocument();
  });

  it('applies the colour tone class to a Badge', () => {
    render(<Badge tone="red">High</Badge>);
    expect(screen.getByText('High')).toHaveClass('bg-rose-100');
  });

  it('shows title and description in EmptyState', () => {
    render(<EmptyState title="No tasks here" description="You're all clear." />);
    expect(screen.getByText('No tasks here')).toBeInTheDocument();
    expect(screen.getByText("You're all clear.")).toBeInTheDocument();
  });

  it('renders an accessible loading indicator', () => {
    render(<PageLoader />);
    expect(screen.getByRole('status', { name: /loading page/i })).toBeInTheDocument();
  });
});
