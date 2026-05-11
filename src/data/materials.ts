import type { Material } from "@/models/Material";

export const materials: Material[] = [
  { id: "concrete", name: "Betongvägg", category: "wall", color: "#b8bec6", costPerM2: 920 },
  { id: "timber", name: "Trästomme", category: "wall", color: "#c58b57", costPerM2: 640 },
  { id: "brick", name: "Tegel", category: "wall", color: "#b4533c", costPerM2: 780 },
  { id: "oak-floor", name: "Ekparkett", category: "floor", color: "#d7ad72", costPerM2: 540 },
];
