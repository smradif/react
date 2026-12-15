import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useLanguage } from '../../../../i18n/LanguageProvider';
import { createGameContext } from '../../../../test/createGameContext';
import { useGame } from '../../GameProvider/GameProvider';
import { GameBoard } from './GameBoard';

vi.mock('../../../../i18n/LanguageProvider', () => ({ useLanguage: vi.fn() }));
vi.mock('../../GameProvider/GameProvider', () => ({ useGame: vi.fn() }));
vi.mock('./GameCell/GameCell', () => ({
  GameCell: ({ cell }: { cell: { index: number } }) => (
    <div data-testid={`cell-${cell.index}`} />
  ),
}));
vi.mock('./GameOverlay', () => ({
  GameOverlay: ({ visible }: { visible: boolean }) => (
    <div data-testid="game-overlay" data-visible={String(visible)} />
  ),
}));

describe('GameBoard', () => {
  afterEach(() => {
    cleanup();
  });

  const renderBoard = (status: 'ready' | 'playing' | 'paused' | 'over') => {
    vi.mocked(useLanguage).mockReturnValue({
      language: 'en',
      setLanguage: vi.fn(),
      t: (key) => key,
    });
    vi.mocked(useGame).mockReturnValue(createGameContext({
      size: 2,
      cells: [
        { x: 0, y: 0, index: 0 },
        { x: 1, y: 0, index: 1 },
      ],
      status,
      snake: [{ x: 0, y: 0 }],
    }));
    render(<GameBoard />);
  };

  it('renders cells and hides the overlay while playing', () => {
    renderBoard('playing');

    expect(screen.getByRole('grid', { name: 'boardGrid' })).toBeInTheDocument();
    expect(screen.getAllByTestId(/cell-/)).toHaveLength(2);
    expect(screen.getByTestId('game-overlay')).toHaveAttribute(
      'data-visible',
      'false',
    );
  });

  it.each(['ready', 'paused', 'over'] as const)(
    'shows the overlay when status is %s',
    (status) => {
      renderBoard(status);

      expect(screen.getByTestId('game-overlay')).toHaveAttribute(
        'data-visible',
        'true',
      );
    },
  );
});
