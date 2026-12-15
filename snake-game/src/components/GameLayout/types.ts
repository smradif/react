export type GameStatus = 'ready' | 'playing' | 'paused' | 'over';
export type Speed = 'chill' | 'normal' | 'fast' | 'slow';
export type Point = { x: number; y: number };
export type Cell = Point & { index: number };
