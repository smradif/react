import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useLanguage } from '../../../../i18n/LanguageProvider';
import { useGame } from '../../GameProvider/GameProvider';
import { GamePanelTop } from './GamePanelTop';

vi.mock('../../../../i18n/LanguageProvider', () => ({ useLanguage: vi.fn() }));
vi.mock('../../GameProvider/GameProvider', () => ({ useGame: vi.fn() }));

describe('GamePanelTop', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });
  it('renders status playing and padded stats', () => {
    vi.mocked(useLanguage).mockReturnValue({
      language: 'en',
      setLanguage: vi.fn(),
      t: (key) => key,
    });
    vi.mocked(useGame).mockReturnValue({
      score: 10,
      best: 120,
      status: 'playing',
    } as ReturnType<typeof useGame>);
    render(<GamePanelTop />);

    expect(screen.getByText('inGame')).toBeInTheDocument();
    expect(screen.getByText('010')).toBeInTheDocument();
    expect(screen.getByText('120')).toBeInTheDocument();
  });

  it('renders status paused and padded stats', () => {
    vi.mocked(useLanguage).mockReturnValue({
      language: 'en',
      setLanguage: vi.fn(),
      t: (key) => key,
    });
    vi.mocked(useGame).mockReturnValue({
      score: 20,
      best: 140,
      status: 'paused',
    } as ReturnType<typeof useGame>);
    render(<GamePanelTop />);

    expect(screen.getByText('paused')).toBeInTheDocument();
    expect(screen.getByText('020')).toBeInTheDocument();
    expect(screen.getByText('140')).toBeInTheDocument();
  });

  it('renders status game over and padded stats', () => {
    vi.mocked(useLanguage).mockReturnValue({
      language: 'en',
      setLanguage: vi.fn(),
      t: (key) => key,
    });
    vi.mocked(useGame).mockReturnValue({
      score: 30,
      best: 150,
      status: 'over',
    } as ReturnType<typeof useGame>);
    render(<GamePanelTop />);

    expect(screen.getByText('gameOver')).toBeInTheDocument();
    expect(screen.getByText('030')).toBeInTheDocument();
    expect(screen.getByText('150')).toBeInTheDocument();
  });

  it('renders status game ready and padded stats', () => {
    vi.mocked(useLanguage).mockReturnValue({
      language: 'en',
      setLanguage: vi.fn(),
      t: (key) => key,
    });
    vi.mocked(useGame).mockReturnValue({
      score: 40,
      best: 160,
      status: 'ready',
    } as ReturnType<typeof useGame>);
    render(<GamePanelTop />);

    expect(screen.getByText('readyToPlay')).toBeInTheDocument();
    expect(screen.getByText('040')).toBeInTheDocument();
    expect(screen.getByText('160')).toBeInTheDocument();
  });
});
