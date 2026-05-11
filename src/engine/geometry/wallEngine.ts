import type { Wall } from "@/models/Wall";
import type { Point } from "@/utils/geometry";
import { getLength, metersFromCanvasUnits } from "@/utils/geometry";

export const DEFAULT_WALL_HEIGHT = 2.7;
export const DEFAULT_WALL_THICKNESS = 0.2;

export function createWall(start: Point, end: Point, materialId = "concrete"): Wall {
  return {
    id: crypto.randomUUID(),
    start,
    end,
    height: DEFAULT_WALL_HEIGHT,
    thickness: DEFAULT_WALL_THICKNESS,
    materialId,
  };
}

export function getWallLength(wall: Wall): number {
  return metersFromCanvasUnits(getLength(wall.start, wall.end));
}

export function getWallArea(wall: Wall): number {
  return getWallLength(wall) * wall.height;
}
