"use client";

import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useProjectStore } from "@/store/projectStore";
import { FloorMesh } from "./FloorMesh";
import { materialColor } from "./MaterialMapper";
import { WallMesh } from "./WallMesh";

export function Scene3D() {
  const { walls, rooms, materials } = useProjectStore();

  return (
    <div className="h-[560px] overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 shadow-sm">
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[4, 4, 7]} fov={50} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[4, 8, 5]} intensity={1.4} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} />
        <gridHelper args={[12, 24, "#64748b", "#334155"]} />
        <FloorMesh rooms={rooms} />
        {walls.map((wall) => (
          <WallMesh key={wall.id} wall={wall} color={materialColor(materials, wall.materialId)} />
        ))}
        <OrbitControls makeDefault enableDamping />
      </Canvas>
    </div>
  );
}
