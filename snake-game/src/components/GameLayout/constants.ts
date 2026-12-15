import type { Point, Speed } from "./types";

export const nextDirection = { x: 1, y: 0 };

export const DIRECTIONS: Record<string, Point> = {
  ArrowUp: { x: 0, y: -1 }, w: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 }, s: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 }, a: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }, d: { x: 1, y: 0 },
};

export const BoardSizeOptions = [
  { text: '8 X 8', value: '8' },
  { text: '12 X 12', value: '12' },
  { text: '16 X 16', value: '16' },
  { text: '20 X 20', value: '20' },
  { text: '24 X 24', value: '24' }
];

export const SpeadOptions = (t: (value: string) => string) => [
  { text: t('chill'), value: 'chill' },
  { text: t('classic'), value: 'normal' },
  { text: t('turbo'), value: 'fast' },
  { text: t('crawling'), value: 'slow' }
];

export const LanguageOptions = (t: (value: string) => string) => [
  { text: t('english'), value: 'en' },
  { text: t('french'), value: 'fr' },
];

export const delays: Record<Speed, number> = { chill: 190, normal: 125, fast: 82, slow: -1 };