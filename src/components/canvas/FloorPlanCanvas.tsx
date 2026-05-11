"use client";

import { useMemo, useState } from "react";
import { Layer, Line, Rect, Stage, Text } from "react-konva";
import { createWall } from "@/engine/geometry/wallEngine";
import { GRID_SIZE, snapPoint } from "@/engine/geometry/snapEngine";
import { useProjectStore } from "@/store/projectStore";
import type { Point } from "@/utils/geometry";
import { getLength, polygonCentroid } from "@/utils/geometry";
import { roundTo } from "@/utils/math";
import { WallTool } from "./WallTool";

const WIDTH = 900;
const HEIGHT = 560;
const OFFSET = { x: 180, y: 120 };

function toWorld(point: Point): Point {
  return { x: point.x - OFFSET.x, y: point.y - OFFSET.y };
}

export function FloorPlanCanvas() {
  const { walls, rooms, materials, selectedWallId, addWall, selectWall } = useProjectStore();
  const [draftStart, setDraftStart] = useState<Point | null>(null);
  const [draftEnd, setDraftEnd] = useState<Point | null>(null);

  const gridLines = useMemo(() => {
    const lines = [];
    for (let x = 0; x <= WIDTH; x += GRID_SIZE) lines.push(<Line key={`v-${x}`} points={[x, 0, x, HEIGHT]} stroke="#e2e8f0" strokeWidth={1} />);
    for (let y = 0; y <= HEIGHT; y += GRID_SIZE) lines.push(<Line key={`h-${y}`} points={[0, y, WIDTH, y]} stroke="#e2e8f0" strokeWidth={1} />);
    return lines;
  }, []);

  function getPointerPoint(stage: { getPointerPosition: () => Point | null } | null): Point | null {
    const position = stage?.getPointerPosition();
    if (!position) return null;
    return snapPoint(toWorld(position));
  }

  return (
    <div id="floorplan-export" className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <Stage
        width={WIDTH}
        height={HEIGHT}
        onMouseDown={(event) => {
          const point = getPointerPoint(event.target.getStage());
          if (!point) return;
          setDraftStart(point);
          setDraftEnd(point);
          selectWall(undefined);
        }}
        onMouseMove={(event) => {
          if (!draftStart) return;
          const point = getPointerPoint(event.target.getStage());
          if (point) setDraftEnd(point);
        }}
        onMouseUp={() => {
          if (!draftStart || !draftEnd) return;
          if (getLength(draftStart, draftEnd) >= GRID_SIZE) addWall(createWall(draftStart, draftEnd));
          setDraftStart(null);
          setDraftEnd(null);
        }}
      >
        <Layer>
          <Rect x={0} y={0} width={WIDTH} height={HEIGHT} fill="#f8fafc" />
          {gridLines}
          <Line points={[OFFSET.x, 0, OFFSET.x, HEIGHT]} stroke="#cbd5e1" strokeWidth={2} />
          <Line points={[0, OFFSET.y, WIDTH, OFFSET.y]} stroke="#cbd5e1" strokeWidth={2} />
        </Layer>
        <Layer x={OFFSET.x} y={OFFSET.y}>
          {rooms.map((room) => {
            const centroid = polygonCentroid(room.points);
            return (
              <Text
                key={room.id}
                x={centroid.x - 35}
                y={centroid.y - 10}
                text={`${room.name}\n${roundTo(room.area)} m²`}
                align="center"
                fontSize={14}
                fill="#475569"
              />
            );
          })}
          {walls.map((wall) => {
            const material = materials.find((item) => item.id === wall.materialId);
            return (
              <WallTool
                key={wall.id}
                wall={wall}
                color={material?.color ?? "#64748b"}
                isSelected={selectedWallId === wall.id}
                onSelect={() => selectWall(wall.id)}
              />
            );
          })}
          {draftStart && draftEnd ? <Line points={[draftStart.x, draftStart.y, draftEnd.x, draftEnd.y]} stroke="#2563eb" strokeWidth={5} dash={[8, 6]} /> : null}
        </Layer>
      </Stage>
      <div className="flex items-center justify-between border-t border-slate-200 px-4 py-3 text-sm text-slate-600">
        <span>Klicka och dra för att rita väggar. Grid snap: {GRID_SIZE} cm.</span>
        <span>Väggar: {walls.length} · Rum: {rooms.length}</span>
      </div>
    </div>
  );
}
