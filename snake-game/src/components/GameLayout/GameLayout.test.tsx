import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { GameLayout } from './GameLayout';

vi.mock('./GameIntro', () => ({ GameIntro: () => <div data-testid="intro" /> }));
vi.mock('./GamePanel', () => ({ GamePanel: () => <div data-testid="panel" /> }));

describe('GameLayout', () => {
  it('renders intro and game panel', () => {
    render(<GameLayout />);
    expect(screen.getByTestId('intro')).toBeInTheDocument();
    expect(screen.getByTestId('panel')).toBeInTheDocument();
  });
});
