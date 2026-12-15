import { afterEach, describe, expect, it, vi } from 'vitest';
import { opposite, randomFood, same } from './utils';

describe('GameLayout utils', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('randomFood', () => {
    it('returns a free cell selected from the available positions', () => {
      vi.spyOn(Math, 'random').mockReturnValue(0.5);

      expect(randomFood(2, [{ x: 0, y: 0 }])).toEqual({ x: 0, y: 1 });
    });

    it('returns null when every cell is occupied', () => {
      const snake = [
        { x: 0, y: 0 },
        { x: 1, y: 0 },
        { x: 0, y: 1 },
        { x: 1, y: 1 },
      ];

      expect(randomFood(2, snake)).toBeNull();
    });
  });

  describe('same', () => {
    it('returns true only for points with matching coordinates', () => {
      expect(same({ x: 2, y: 3 }, { x: 2, y: 3 })).toBe(true);
      expect(same({ x: 2, y: 3 }, { x: 3, y: 2 })).toBe(false);
    });
  });

  describe('opposite', () => {
    it('returns true only for opposite directions', () => {
      expect(opposite({ x: 1, y: 0 }, { x: -1, y: 0 })).toBe(true);
      expect(opposite({ x: 1, y: 0 }, { x: 0, y: -1 })).toBe(false);
    });
  });
});
