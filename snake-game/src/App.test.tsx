import { render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import App from './App';

vi.mock('./components/Home/HomePage', () => ({
  HomePage: ({ children }: { children: ReactNode }) => <div>{children}</div>,
}));
vi.mock('./components/Ambient/Ambient', () => ({
  Ambient: () => <div data-testid="ambient" />,
}));
vi.mock('./components/Header', () => ({
  Header: () => <div data-testid="header" />,
}));
vi.mock('./components/GameLayout', () => ({
  GameLayout: () => <div data-testid="game-layout" />,
}));

describe('App', () => {
  it('renders the complete page structure', () => {
    render(<App />);

    expect(screen.getByTestId('ambient')).toBeInTheDocument();
    expect(screen.getByTestId('header')).toBeInTheDocument();
    expect(screen.getByTestId('game-layout')).toBeInTheDocument();
  });
});
