import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Header } from './Header';

vi.mock('./Brand', () => ({ Brand: () => <div data-testid="brand" /> }));
vi.mock('./Actions', () => ({ Actions: () => <div data-testid="actions" /> }));

describe('Header', () => {
  it('renders the brand and actions', () => {
    render(<Header />);
    expect(screen.getByTestId('brand')).toBeInTheDocument();
    expect(screen.getByTestId('actions')).toBeInTheDocument();
  });
});
