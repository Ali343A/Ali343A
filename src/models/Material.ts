export interface Material {
  id: string;
  name: string;
  category: "wall" | "floor" | "roof";
  color: string;
  costPerM2: number;
}
