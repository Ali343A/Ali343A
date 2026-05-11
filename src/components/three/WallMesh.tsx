import type { Wall } from "@/models/Wall";
import { getLength } from "@/utils/geometry";

interface WallMeshProps {
  wall: Wall;
  color: string;
}

export function WallMesh({ wall, color }: WallMeshProps) {
  const dx = wall.end.x - wall.start.x;
  const dy = wall.end.y - wall.start.y;
  const length = getLength(wall.start, wall.end) / 100;
  const angle = Math.atan2(dy, dx);
  const centerX = (wall.start.x + wall.end.x) / 200;
  const centerZ = (wall.start.y + wall.end.y) / 200;

  return (
    <mesh position={[centerX, wall.height / 2, centerZ]} rotation={[0, -angle, 0]} castShadow receiveShadow>
      <boxGeometry args={[length, wall.height, wall.thickness]} />
      <meshStandardMaterial color={color} roughness={0.85} />
    </mesh>
  );
}
