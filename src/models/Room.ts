import type { Point } from "@/utils/geometry";

export interface Room {
  id: string;
  name: string;
  points: Point[];
  area: number;
}
