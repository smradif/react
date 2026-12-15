import type { Point } from "./types";

export const randomFood = (size: number, snake: Point[]): Point | null => {
    const free = [];
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
        if (!snake.some((part) => part.x === x && part.y === y)) free.push({ x, y });
    }
    const point = free[Math.floor(Math.random() * free.length)];
    return point ?? null;
};

export const same = (a: Point, b: Point) => a.x === b.x && a.y === b.y;

export const opposite = (a: Point, b: Point) => a.x + b.x === 0 && a.y + b.y === 0;


