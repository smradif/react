import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useLanguage } from '../../../../../i18n/LanguageProvider';
import { useGame } from '../../../GameProvider/GameProvider';
import { GameCell } from './GameCell';

vi.mock('../../../../../i18n/LanguageProvider', () => ({ useLanguage: vi.fn() }));
vi.mock('../../../GameProvider/GameProvider', () => ({ useGame: vi.fn() }));

describe('GameCell', () => {
  it('labels head, body, food, and empty cells', () => {
    vi.mocked(useLanguage).mockReturnValue({
      language: 'en',
      setLanguage: vi.fn(),
      t: (key) => key,
    });
    vi.mocked(useGame).mockReturnValue({
      snake: [{ x: 0, y: 0 }, { x: 1, y: 0 }],
      food: { x: 2, y: 0 },
    } as ReturnType<typeof useGame>);
    const { rerender } = render(<GameCell cell={{ x: 0, y: 0, index: 0 }} />);
    expect(screen.getByRole('gridcell', { name: 'snakeHead' })).toBeInTheDocument();

    rerender(<GameCell cell={{ x: 1, y: 0, index: 1 }} />);
    expect(screen.getByRole('gridcell', { name: 'snakeBody' })).toBeInTheDocument();

    rerender(<GameCell cell={{ x: 2, y: 0, index: 2 }} />);
    expect(screen.getByRole('gridcell', { name: 'food' })).toBeInTheDocument();

    rerender(<GameCell cell={{ x: 3, y: 0, index: 3 }} />);
    expect(screen.getByRole('gridcell', { name: 'empty' })).toBeInTheDocument();
  });
});
