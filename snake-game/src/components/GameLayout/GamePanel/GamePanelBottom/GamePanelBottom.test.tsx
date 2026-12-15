import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useLanguage } from '../../../../i18n/LanguageProvider';
import { createGameContext } from '../../../../test/createGameContext';
import { useGame } from '../../GameProvider/GameProvider';
import { GamePanelBottom } from './GamePanelBottom';

vi.mock('../../../../i18n/LanguageProvider', () => ({ useLanguage: vi.fn() }));
vi.mock('../../GameProvider/GameProvider', () => ({ useGame: vi.fn() }));

describe('GamePanelBottom', () => {
  it('handles settings, sound, play, and restart actions', () => {
    const setSound = vi.fn();
    const setStatus = vi.fn();
    const setSpeed = vi.fn();
    const changeSize = vi.fn();
    const reset = vi.fn();
    vi.mocked(useLanguage).mockReturnValue({
      language: 'en',
      setLanguage: vi.fn(),
      t: (key) => key,
    });
    vi.mocked(useGame).mockReturnValue(createGameContext({
      size: 16,
      speed: 'normal',
      status: 'playing',
      sound: false,
      setSound,
      setStatus,
      setSpeed,
      changeSize,
      reset,
    }));
    render(<GamePanelBottom />);

    fireEvent.change(screen.getByTitle('boardSize'), { target: { value: '12' } });
    fireEvent.change(screen.getByTitle('gameSpeed'), { target: { value: 'fast' } });
    fireEvent.click(screen.getByTitle('enableSound'));
    fireEvent.click(screen.getByTitle('pause'));
    fireEvent.click(screen.getByTitle('restart'));

    expect(changeSize).toHaveBeenCalledWith('12');
    expect(setSpeed).toHaveBeenCalledWith('fast');
    expect(setSound).toHaveBeenCalledWith(true);
    expect(setStatus).toHaveBeenCalledWith('paused');
    expect(reset).toHaveBeenCalledOnce();
  });
});
