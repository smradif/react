import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { delays } from '../constants';
import { randomFood } from '../utils';
import { GameProvider, useGame } from './GameProvider';

const helperMocks = vi.hoisted(() => ({
  playTone: vi.fn(),
  getStatus: vi.fn(() => 'paused'),
}));

vi.mock('../utils', () => ({
  same: (a: { x: number; y: number }, b: { x: number; y: number }) =>
    a.x === b.x && a.y === b.y,
  opposite: (a: { x: number; y: number }, b: { x: number; y: number }) =>
    a.x + b.x === 0 && a.y + b.y === 0,
  randomFood: vi.fn(() => ({ x: 0, y: 0 })),
}));
vi.mock('./useGameProviderHelper', () => ({
  useGameProviderHelper: () => helperMocks,
}));

const Probe = () => {
  const game = useGame();
  return (
    <>
      <span data-testid="size">{game.size}</span>
      <span data-testid="status">{game.status}</span>
      <span data-testid="speed">{game.speed}</span>
      <span data-testid="sound">{String(game.sound)}</span>
      <span data-testid="snake">{JSON.stringify(game.snake)}</span>
      <span data-testid="food">{JSON.stringify(game.food)}</span>
      <span data-testid="direction">{JSON.stringify(game.direction)}</span>
      <span data-testid="score">{game.score}</span>
      <span data-testid="best">{game.best}</span>
      <button onClick={() => game.changeSize('8')}>change-size</button>
      <button onClick={() => game.turn({ x: 0, y: -1 })}>turn</button>
      <button onClick={() => game.turn({ x: -1, y: 0 })}>turn-left</button>
      <button onClick={() => game.reset()}>reset</button>
      <button onClick={() => game.setStatus('playing')}>play</button>
      <button onClick={() => game.setSpeed('slow')}>slow</button>
      <button onClick={() => game.setSound(true)}>enable-sound</button>
    </>
  );
};

describe('GameProvider', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    localStorage.clear();
    helperMocks.playTone.mockClear();
    helperMocks.getStatus.mockClear();
    helperMocks.getStatus.mockReturnValue('paused');
    vi.mocked(randomFood).mockReset();
    vi.mocked(randomFood).mockReturnValue({ x: 0, y: 0 });
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('provides initial state and supports size, turn, and reset actions', () => {
    render(<GameProvider><Probe /></GameProvider>);

    expect(screen.getByTestId('size')).toHaveTextContent('16');
    expect(screen.getByTestId('status')).toHaveTextContent('ready');
    fireEvent.click(screen.getByRole('button', { name: 'change-size' }));
    expect(screen.getByTestId('size')).toHaveTextContent('8');
    fireEvent.click(screen.getByRole('button', { name: 'turn' }));
    expect(screen.getByTestId('status')).toHaveTextContent('playing');
    fireEvent.click(screen.getByRole('button', { name: 'reset' }));
    expect(screen.getByTestId('status')).toHaveTextContent('ready');
  });

  it('rejects an opposite direction without starting the game', () => {
    render(<GameProvider><Probe /></GameProvider>);

    fireEvent.click(screen.getByRole('button', { name: 'turn-left' }));

    expect(screen.getByTestId('status')).toHaveTextContent('ready');
    expect(screen.getByTestId('direction')).toHaveTextContent(
      JSON.stringify({ x: 1, y: 0 }),
    );
  });

  it('moves the snake on a timer after a turn', () => {
    render(<GameProvider><Probe /></GameProvider>);

    fireEvent.click(screen.getByRole('button', { name: 'turn' }));
    act(() => vi.advanceTimersByTime(delays.normal));

    expect(screen.getByTestId('status')).toHaveTextContent('playing');
    expect(screen.getByTestId('direction')).toHaveTextContent(
      JSON.stringify({ x: 0, y: -1 }),
    );
    expect(screen.getByTestId('snake')).toHaveTextContent(
      JSON.stringify([{ x: 8, y: 7 }, { x: 8, y: 8 }, { x: 7, y: 8 }]),
    );
  });

  it('scores and grows the snake when it eats', () => {
    vi.mocked(randomFood)
      .mockReturnValueOnce({ x: 9, y: 8 })
      .mockReturnValue({ x: 0, y: 0 });
    render(<GameProvider><Probe /></GameProvider>);

    fireEvent.click(screen.getByRole('button', { name: 'play' }));
    act(() => vi.advanceTimersByTime(delays.normal));

    expect(screen.getByTestId('score')).toHaveTextContent('10');
    expect(screen.getByTestId('best')).toHaveTextContent('10');
    expect(screen.getByTestId('snake')).toHaveTextContent(
      JSON.stringify([
        { "x": 9, "y": 8 },
        { "x": 8, "y": 8 },
        { "x": 7, "y": 8 }
      ]),
    );
    expect(screen.getByTestId('food')).toHaveTextContent(
      JSON.stringify({ x: 0, y: 0 }),
    );
    expect(localStorage.getItem('neon-snake-best')).toBe('10');
    expect(helperMocks.playTone).toHaveBeenCalledWith(760, 0.08);
  });

  it('ends the game when the snake hits a wall', () => {
    render(<GameProvider><Probe /></GameProvider>);

    fireEvent.click(screen.getByRole('button', { name: 'play' }));
    act(() => vi.advanceTimersByTime(delays.normal * 9));

    expect(screen.getByTestId('status')).toHaveTextContent('over');
    expect(screen.getByTestId('snake')).toHaveTextContent(
      JSON.stringify([{ x: 15, y: 8 }, { x: 14, y: 8 }, { x: 13, y: 8 }]),
    );
    expect(helperMocks.playTone).toHaveBeenCalledWith(125, 0.24);
  });

  it('moves immediately for slow speed without an interval', () => {
    render(<GameProvider><Probe /></GameProvider>);

    fireEvent.click(screen.getByRole('button', { name: 'slow' }));
    fireEvent.click(screen.getByRole('button', { name: 'play' }));
    fireEvent.click(screen.getByRole('button', { name: 'turn' }));

    expect(screen.getByTestId('speed')).toHaveTextContent('slow');
    expect(screen.getByTestId('direction')).toHaveTextContent(
      JSON.stringify({ x: 0, y: -1 }),
    );
    expect(screen.getByTestId('snake')).toHaveTextContent(
      JSON.stringify([{ x: 8, y: 7 }, { x: 8, y: 8 }, { x: 7, y: 8 }]),
    );
  });

  it('handles keyboard status and reset controls', () => {
    render(<GameProvider><Probe /></GameProvider>);

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.getByTestId('status')).toHaveTextContent('paused');
    expect(helperMocks.getStatus).toHaveBeenCalledOnce();

    fireEvent.keyDown(window, { key: 'r' });
    expect(screen.getByTestId('status')).toHaveTextContent('ready');
    expect(screen.getByTestId('snake')).toHaveTextContent(
      JSON.stringify([{ x: 8, y: 8 }, { x: 7, y: 8 }, { x: 6, y: 8 }]),
    );
  });

  it('updates sound preference', () => {
    render(<GameProvider><Probe /></GameProvider>);

    fireEvent.click(screen.getByRole('button', { name: 'enable-sound' }));

    expect(screen.getByTestId('sound')).toHaveTextContent('true');
  });

  it('throws outside the provider', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() => render(<Probe />)).toThrow('useGame must be used within GameProvider');
    consoleError.mockRestore();
  });
});
