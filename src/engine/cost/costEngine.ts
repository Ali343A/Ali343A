import type { Material } from "@/models/Material";
import type { Wall } from "@/models/Wall";
import { getWallArea } from "@/engine/geometry/wallEngine";

export function calculateWallCost(walls: Wall[], materials: Material[]): number {
  return walls.reduce((sum, wall) => {
    const material = materials.find((item) => item.id === wall.materialId);
    return sum + getWallArea(wall) * (material?.costPerM2 ?? 0);
  }, 0);
}

export function calculateMaterialSummary(walls: Wall[], materials: Material[]) {
  return materials
    .map((material) => {
      const area = walls
        .filter((wall) => wall.materialId === material.id)
        .reduce((sum, wall) => sum + getWallArea(wall), 0);
      return { material, area, cost: area * material.costPerM2 };
    })
    .filter((row) => row.area > 0);
}
