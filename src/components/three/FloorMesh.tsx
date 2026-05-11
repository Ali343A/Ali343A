import type { Room } from "@/models/Room";
import { polygonCentroid } from "@/utils/geometry";

interface FloorMeshProps {
  rooms: Room[];
}

export function FloorMesh({ rooms }: FloorMeshProps) {
  if (rooms.length === 0) return null;

  return (
    <>
      {rooms.map((room) => {
        const centroid = polygonCentroid(room.points);
        const xs = room.points.map((point) => point.x);
        const ys = room.points.map((point) => point.y);
        const width = (Math.max(...xs) - Math.min(...xs)) / 100;
        const depth = (Math.max(...ys) - Math.min(...ys)) / 100;
        return (
          <mesh key={room.id} position={[centroid.x / 100, -0.01, centroid.y / 100]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <planeGeometry args={[width, depth]} />
            <meshStandardMaterial color="#d7ad72" roughness={0.75} />
          </mesh>
        );
      })}
    </>
  );
}
