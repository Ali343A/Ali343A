import type { Point } from "@/utils/geometry";

export interface Window {
  id: string;
  wallId: string;
  position: Point;
  width: number;
  height: number;
  sillHeight: number;
}
