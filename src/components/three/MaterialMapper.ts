import type { Material } from "@/models/Material";

export function materialColor(materials: Material[], materialId?: string): string {
  return materials.find((material) => material.id === materialId)?.color ?? "#94a3b8";
}
