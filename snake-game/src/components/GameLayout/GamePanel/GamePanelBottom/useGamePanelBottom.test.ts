import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useLanguage } from '../../../../i18n/LanguageProvider';
import { createGameContext } from '../../../../test/createGameContext';
import { useGame } from '../../GameProvider/GameProvider';
import { useGamePanelBottom } from './useGamePanelBottom';

vi.mock('../../../../i18n/LanguageProvider', () => ({ useLanguage: vi.fn() }));
vi.mock('../../GameProvider/GameProvider', () => ({ useGame: vi.fn() }));

const mockGame = (
  status: 'ready' | 'playing' | 'paused' | 'over',
  sound: boolean,
) => {
  const setSound = vi.fn();
  const setStatus = vi.fn();
  const setSpeed = vi.fn();

  vi.mocked(useLanguage).mockReturnValue({
    language: 'en',
    setLanguage: vi.fn(),
    t: (key) => key,
  });
  vi.mocked(useGame).mockReturnValue(createGameContext({
    status,
    sound,
    setSound,
    setStatus,
    setSpeed,
  }));

  return { setSound, setStatus, setSpeed };
};

describe('useGamePanelBottom', () => {
  it.each([
    { sound: false, text: 'enableSound', icon: '♪' },
    { sound: true, text: 'muteSound', icon: '♫' },
  ])('returns the sound state when sound is $sound', ({ sound, text, icon }) => {
    mockGame('ready', sound);

    const { result } = renderHook(() => useGamePanelBottom());

    expect(result.current.getSoundState()).toEqual({ text, icon });
  });

  it.each([
    { status: 'playing' as const, text: 'pause' },
    { status: 'paused' as const, text: 'resume' },
    { status: 'ready' as const, text: 'resume' },
    { status: 'over' as const, text: 'resume' },
  ])('returns the status state for $status', ({ status, text }) => {
    mockGame(status, false);

    const { result } = renderHook(() => useGamePanelBottom());

    expect(result.current.getStatusState()).toBe(text);
  });

  it('toggles sound', () => {
    const { setSound } = mockGame('ready', false);
    const { result } = renderHook(() => useGamePanelBottom());

    act(() => result.current.handleSoundClick());

    expect(setSound).toHaveBeenCalledWith(true);
  });

  it.each([
    { status: 'playing' as const, nextStatus: 'paused' },
    { status: 'paused' as const, nextStatus: 'playing' },
    { status: 'ready' as const, nextStatus: 'playing' },
    { status: 'over' as const, nextStatus: 'over' },
  ])('changes $status to $nextStatus', ({ status, nextStatus }) => {
    const { setStatus } = mockGame(status, false);
    const { result } = renderHook(() => useGamePanelBottom());

    act(() => result.current.handlePlayClick());

    expect(setStatus).toHaveBeenCalledWith(nextStatus);
  });

  it('changes speed', () => {
    const { setSpeed } = mockGame('ready', false);
    const { result } = renderHook(() => useGamePanelBottom());

    act(() => result.current.handleSpeedChange('fast'));

    expect(setSpeed).toHaveBeenCalledWith('fast');
  });
});
