import type { Point } from "@/utils/geometry";

export interface Wall {
  id: string;
  start: Point;
  end: Point;
  height: number;
  thickness: number;
  materialId?: string;
}
