import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useLanguage } from '../../../../i18n/LanguageProvider';
import { createGameContext } from '../../../../test/createGameContext';
import { useGame } from '../../GameProvider/GameProvider';
import { GamePad } from './GamePad';

vi.mock('../../../../i18n/LanguageProvider', () => ({ useLanguage: vi.fn() }));
vi.mock('../../GameProvider/GameProvider', () => ({ useGame: vi.fn() }));

describe('GamePad', () => {
  it('sends each touch direction to the game', () => {
    const turn = vi.fn();
    vi.mocked(useLanguage).mockReturnValue({
      language: 'en',
      setLanguage: vi.fn(),
      t: (key) => key,
    });
    vi.mocked(useGame).mockReturnValue(createGameContext({ turn }));
    render(<GamePad />);

    fireEvent.click(screen.getByLabelText('moveUp'));
    fireEvent.click(screen.getByLabelText('moveLeft'));
    fireEvent.click(screen.getByLabelText('moveDown'));
    fireEvent.click(screen.getByLabelText('moveRight'));
    expect(turn).toHaveBeenCalledTimes(4);
  });
});
