import type { Point } from "@/utils/geometry";

export const GRID_SIZE = 10;

export function snap(value: number, grid: number = GRID_SIZE): number {
  return Math.round(value / grid) * grid;
}

export function snapPoint(point: Point, grid: number = GRID_SIZE): Point {
  return { x: snap(point.x, grid), y: snap(point.y, grid) };
}
