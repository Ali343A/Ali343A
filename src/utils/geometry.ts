export interface Point {
  x: number;
  y: number;
}

export function pointsEqual(a: Point, b: Point, tolerance = 0.001): boolean {
  return Math.abs(a.x - b.x) <= tolerance && Math.abs(a.y - b.y) <= tolerance;
}

export function getLength(start: Point, end: Point): number {
  return Math.hypot(end.x - start.x, end.y - start.y);
}

export function polygonArea(points: Point[]): number {
  if (points.length < 3) return 0;
  const sum = points.reduce((acc, point, index) => {
    const next = points[(index + 1) % points.length];
    return acc + point.x * next.y - next.x * point.y;
  }, 0);
  return Math.abs(sum) / 2;
}

export function polygonCentroid(points: Point[]): Point {
  if (points.length === 0) return { x: 0, y: 0 };
  const total = points.reduce(
    (acc, point) => ({ x: acc.x + point.x, y: acc.y + point.y }),
    { x: 0, y: 0 },
  );
  return { x: total.x / points.length, y: total.y / points.length };
}

export function metersFromCanvasUnits(value: number): number {
  return value / 100;
}
