import type { useGame } from '../components/GameLayout/GameProvider/GameProvider';
import { vi } from 'vitest';

type GameContext = ReturnType<typeof useGame>;

export const createGameContext = (
  overrides: Partial<GameContext>,
): GameContext => {
  const status = overrides.status ?? 'ready';
  const getStatus = () => {
    switch (status) {
      case 'playing':
        return 'paused';
      case 'paused':
      case 'ready':
        return 'playing';
      default:
        return status;
    }
  };

  return {
    size: 16,
    speed: 'normal',
    status,
    sound: false,
    snake: [],
    food: null,
    direction: { x: 1, y: 0 },
    score: 0,
    best: 0,
    cells: [],
    setSpeed: vi.fn(),
    setStatus: vi.fn(),
    setSound: vi.fn(),
    reset: vi.fn(),
    changeSize: vi.fn(),
    turn: vi.fn(),
    getStatus,
    ...overrides,
  };
};
