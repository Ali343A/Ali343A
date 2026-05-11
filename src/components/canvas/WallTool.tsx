import { Line, Text } from "react-konva";
import type { Wall } from "@/models/Wall";
import { getLength, metersFromCanvasUnits } from "@/utils/geometry";
import { roundTo } from "@/utils/math";

interface WallToolProps {
  wall: Wall;
  isSelected: boolean;
  color: string;
  onSelect: () => void;
}

export function WallTool({ wall, isSelected, color, onSelect }: WallToolProps) {
  const points = [wall.start.x, wall.start.y, wall.end.x, wall.end.y];
  const center = { x: (wall.start.x + wall.end.x) / 2, y: (wall.start.y + wall.end.y) / 2 };
  const length = roundTo(metersFromCanvasUnits(getLength(wall.start, wall.end)), 2);

  return (
    <>
      <Line
        points={points}
        stroke={isSelected ? "#2563eb" : color}
        strokeWidth={isSelected ? 12 : 8}
        lineCap="round"
        lineJoin="round"
        onClick={onSelect}
        onTap={onSelect}
        shadowColor={isSelected ? "#93c5fd" : undefined}
        shadowBlur={isSelected ? 8 : 0}
      />
      <Text x={center.x + 8} y={center.y - 18} text={`${length} m`} fontSize={13} fill="#0f172a" />
    </>
  );
}
