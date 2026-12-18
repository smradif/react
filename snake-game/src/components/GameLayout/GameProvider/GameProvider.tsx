import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type PropsWithChildren } from 'react';
import type { Cell, GameStatus, Point, Speed } from '../types';
import { opposite, randomFood, same } from '../utils';
import { useGameProviderHelper } from './useGameProviderHelper';
import { delays, DIRECTIONS } from '../constants';
import { getStatsService } from '../../../services/statsService';

type GameContextProps = {
  size: number;
  speed: Speed;
  status: GameStatus;
  sound: boolean;
  snake: Point[];
  food: Point | null;
  direction: Point;
  score: number;
  best: number;
  cells: Cell[];
  setSpeed: (speed: Speed) => void;
  setStatus: (status: GameStatus) => void;
  setSound: (sound: boolean) => void;
  reset: (nextSize?: number) => void;
  changeSize: (value: string) => void;
  turn: (point?: Point) => void;
  getStatus: () => GameStatus;
};

const statsService = getStatsService();

const initialSnake = (size: number): Point[] => {
  const y = Math.floor(size / 2);
  const x = Math.max(2, Math.floor(size / 2));
  return [{ x, y }, { x: x - 1, y }, { x: x - 2, y }];
};

const GameContext = createContext<GameContextProps | null>(null);

export const GameProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const [size, setSize] = useState(16);
  const [speed, setSpeed] = useState<Speed>('normal');
  const [status, setStatus] = useState<GameStatus>('ready');
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [sound, setSound] = useState(false);
  const [snake, setSnake] = useState<Point[]>(() => initialSnake(16));
  const [food, setFood] = useState<Point | null>(() => randomFood(16, initialSnake(16)));
  const [direction, setDirection] = useState<Point>({ x: 1, y: 0 });
  const { playTone, getStatus } = useGameProviderHelper({ sound, status });

  const queuedDirection = useRef(direction);

  const setInitialBestScore = async () => {
    try {
      const best = await statsService.getItem<number>('neon-snake-best');
      setBest(Number(best));
    } catch {
      setBest(0);
    }
  }

  const cells = useMemo<Cell[]>(() => Array.from({ length: size * size }, (_, index) => ({
    x: index % size, y: Math.floor(index / size), index,
  })), [size]);

  const changeSize = useCallback((value: string) => {
    const next = Number(value);
    setSize(next);
    reset(next);
  }, [size]);

  const reset = useCallback((nextSize = size) => {
    const nextSnake = initialSnake(nextSize);
    const nextDirection = { x: 1, y: 0 };
    setSnake(nextSnake);
    setFood(randomFood(nextSize, nextSnake));
    setDirection(nextDirection);
    queuedDirection.current = nextDirection;
    setScore(0);
    setStatus('ready');
  }, [size]);

  const manualPlay = () => {
    if (status !== 'playing') return;
    const dir = queuedDirection.current;
    setDirection(dir);
    setSnakePoistion(dir);
  }

  useEffect(() => {
    setInitialBestScore();
  }, [])
  const turn = useCallback((next: Point | undefined) => {
    if (!next || opposite(next, queuedDirection.current)) return;
    queuedDirection.current = next;
    if (speed === 'slow') manualPlay();
    if (status === 'ready') setStatus('playing');
  }, [status, food, direction, speed]);

  const setGameScore = useCallback(() => {
    setScore((value) => {
      const updated = value + 10;
      setBest((old) => {
        const nextBest = Math.max(old, updated);
        statsService.setItem('neon-snake-best', nextBest);
        return nextBest;
      });
      return updated;
    });
  }, [best, score]);

  const getSnakeState = (currentSnake: Point[], dir: Point) => {
    const currentHead = currentSnake[0]!;
    const head = { x: currentHead.x + dir.x, y: currentHead.y + dir.y };
    const isEating = food && same(head, food);
    const bodyToCheck = isEating ? currentSnake : currentSnake.slice(0, -1);
    const hitWall = head.x < 0 || head.y < 0 || head.x >= size || head.y >= size;
    const hitSelf = bodyToCheck.some((part) => same(part, head));
    return { head, isEating, hitWall, hitSelf }
  }

  const setSnakePoistion = useCallback((dir: Point) => {
    setSnake((currentSnake) => {
      const { head, isEating, hitWall, hitSelf } = getSnakeState(currentSnake, dir);
      if (hitWall || hitSelf) {
        setStatus('over');
        playTone(125, 0.24);
        return currentSnake;
      }
      const next = [head, ...currentSnake];
      if (isEating) {
        setGameScore();
        playTone(760, 0.08);
        setFood(randomFood(size, next));
      }
      next.pop();
      return next;
    })
  }, [direction, food]);

  useEffect(() => {
    if (status !== 'playing' || speed === 'slow') return;
    const timer = window.setInterval(() => {
      const dir = queuedDirection.current;
      setDirection(dir);
      setSnakePoistion(dir);
    }, delays[speed]);
    return () => window.clearInterval(timer);
  }, [status, size, speed, food]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      event.preventDefault();
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      if (DIRECTIONS[key]) {
        turn(DIRECTIONS[key]);
      } else if (key === ' ' || key === 'Escape') {
        setStatus(getStatus());
      } else if (key.toLowerCase() === 'r') {
        reset();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [reset, turn]);



  const value = useMemo<GameContextProps>(() => ({
    size,
    speed,
    status,
    score,
    best,
    sound,
    snake,
    food,
    direction,
    setSize,
    setSpeed,
    setStatus,
    setScore,
    setBest,
    setSound,
    reset,
    changeSize,
    cells,
    turn,
    getStatus

  }), [size, speed, status, score, sound, best, snake, food, direction, cells]);

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) throw new Error('useGame must be used within GameProvider');
  return context;
};

