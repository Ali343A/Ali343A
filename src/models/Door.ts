import type { Point } from "@/utils/geometry";

export interface Door {
  id: string;
  wallId: string;
  position: Point;
  width: number;
  height: number;
}
