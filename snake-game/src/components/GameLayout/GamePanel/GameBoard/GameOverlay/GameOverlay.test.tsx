import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useLanguage } from '../../../../../i18n/LanguageProvider';
import { createGameContext } from '../../../../../test/createGameContext';
import { useGame } from '../../../GameProvider/GameProvider';
import { GameOverlay } from './GameOverlay';

vi.mock('../../../../../i18n/LanguageProvider', () => ({ useLanguage: vi.fn() }));
vi.mock('../../../GameProvider/GameProvider', () => ({ useGame: vi.fn() }));

describe('GameOverlay', () => {
  afterEach(() => {
    cleanup();
  });

  const renderOverlay = (
    status: 'ready' | 'paused' | 'over',
    score = 0,
    visible = true,
  ) => {
    const reset = vi.fn();
    const setStatus = vi.fn();

    vi.mocked(useLanguage).mockReturnValue({
      language: 'en',
      setLanguage: vi.fn(),
      t: (key, values) => values ? `${key}:${values.score}` : key,
    });
    vi.mocked(useGame).mockReturnValue(createGameContext({
      status,
      score,
      reset,
      setStatus,
    }));

    const result = render(<GameOverlay visible={visible} />);
    return { ...result, reset, setStatus };
  };

  it.each([
    {
      status: 'ready' as const,
      icon: '↗',
      kicker: 'readyWhenYouAre',
      title: 'letsPlay',
      description: 'pressStart',
      action: 'startGame',
    },
    {
      status: 'paused' as const,
      icon: 'Ⅱ',
      kicker: 'takeABreak',
      title: 'pausedTitle',
      description: 'runWaiting',
      action: 'resumeGame',
    },
    {
      status: 'over' as const,
      icon: '✕',
      kicker: 'runComplete',
      title: 'gameOverTitle',
      description: 'scorePoints:20',
      action: 'playAgain',
    },
  ])('renders the $status state', ({ status, icon, kicker, title, description, action }) => {
    renderOverlay(status, 20);

    expect(screen.getByText(icon)).toBeInTheDocument();
    expect(screen.getByText(kicker)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
    expect(screen.getByText(description)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: `${action} ↗` })).toHaveAttribute(
      'title',
      action,
    );
  });

  it('resets and starts the game when the action is clicked', () => {
    const { reset, setStatus } = renderOverlay('paused');

    fireEvent.click(screen.getByRole('button', { name: 'resumeGame ↗' }));

    expect(reset).toHaveBeenCalledOnce();
    expect(setStatus).toHaveBeenCalledWith('playing');
  });

  it('renders nothing when hidden', () => {
    renderOverlay('ready', 0, false);

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
