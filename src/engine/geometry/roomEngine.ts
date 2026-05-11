import type { Room } from "@/models/Room";
import type { Wall } from "@/models/Wall";
import { metersFromCanvasUnits, pointsEqual, polygonArea } from "@/utils/geometry";

export function generateRooms(walls: Wall[]): Room[] {
  if (walls.length < 3) return [];

  const unused = [...walls];
  const rooms: Room[] = [];

  while (unused.length > 0) {
    const first = unused.shift();
    if (!first) break;

    const points = [first.start, first.end];
    let cursor = first.end;
    let closed = false;

    for (let guard = 0; guard < walls.length; guard += 1) {
      const nextIndex = unused.findIndex(
        (wall) => pointsEqual(wall.start, cursor) || pointsEqual(wall.end, cursor),
      );
      if (nextIndex === -1) break;

      const [next] = unused.splice(nextIndex, 1);
      cursor = pointsEqual(next.start, cursor) ? next.end : next.start;

      if (pointsEqual(cursor, points[0])) {
        closed = true;
        break;
      }
      points.push(cursor);
    }

    if (closed && points.length >= 3) {
      const areaCanvasUnits = polygonArea(points);
      rooms.push({
        id: `room-${rooms.length + 1}`,
        name: `Room ${rooms.length + 1}`,
        points,
        area: metersFromCanvasUnits(metersFromCanvasUnits(areaCanvasUnits)),
      });
    }
  }

  return rooms;
}
