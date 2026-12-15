import { render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { useLanguage } from '../../../i18n/LanguageProvider';
import { GamePanel } from './GamePanel';

vi.mock('../../../i18n/LanguageProvider', () => ({ useLanguage: vi.fn() }));
vi.mock('../GameProvider/GameProvider', () => ({
  GameProvider: ({ children }: { children: ReactNode }) => <>{children}</>,
}));
vi.mock('./GamePanelTop', () => ({ GamePanelTop: () => <div data-testid="top" /> }));
vi.mock('./GameBoard', () => ({ GameBoard: () => <div data-testid="board" /> }));
vi.mock('./GamePanelBottom', () => ({
  GamePanelBottom: () => <div data-testid="bottom" />,
}));
vi.mock('./GamePad', () => ({ GamePad: () => <div data-testid="pad" /> }));

describe('GamePanel', () => {
  it('renders all game panel sections', () => {
    vi.mocked(useLanguage).mockReturnValue({
      language: 'en',
      setLanguage: vi.fn(),
      t: (key) => key,
    });
    render(<GamePanel />);

    expect(screen.getByRole('region', { name: 'snakeGame' })).toBeInTheDocument();
    expect(screen.getByTestId('top')).toBeInTheDocument();
    expect(screen.getByTestId('board')).toBeInTheDocument();
    expect(screen.getByTestId('bottom')).toBeInTheDocument();
    expect(screen.getByTestId('pad')).toBeInTheDocument();
  });
});
