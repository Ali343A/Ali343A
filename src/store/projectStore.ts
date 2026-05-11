import { create } from "zustand";
import type { Door } from "@/models/Door";
import type { Material } from "@/models/Material";
import type { Room } from "@/models/Room";
import type { Wall } from "@/models/Wall";
import type { Window } from "@/models/Window";
import { materials as defaultMaterials } from "@/data/materials";
import { generateRooms } from "@/engine/geometry/roomEngine";

interface ProjectState {
  walls: Wall[];
  doors: Door[];
  rooms: Room[];
  windows: Window[];
  materials: Material[];
  selectedWallId?: string;
  addWall: (wall: Wall) => void;
  updateWall: (id: string, data: Partial<Wall>) => void;
  setRooms: (rooms: Room[]) => void;
  selectWall: (id?: string) => void;
  applyMaterialToSelectedWall: (materialId: string) => void;
  loadDemoProject: () => void;
  clearProject: () => void;
}

const demoWalls: Wall[] = [
  { id: "demo-wall-1", start: { x: 0, y: 0 }, end: { x: 500, y: 0 }, height: 2.7, thickness: 0.2, materialId: "concrete" },
  { id: "demo-wall-2", start: { x: 500, y: 0 }, end: { x: 500, y: 300 }, height: 2.7, thickness: 0.2, materialId: "concrete" },
  { id: "demo-wall-3", start: { x: 500, y: 300 }, end: { x: 0, y: 300 }, height: 2.7, thickness: 0.2, materialId: "timber" },
  { id: "demo-wall-4", start: { x: 0, y: 300 }, end: { x: 0, y: 0 }, height: 2.7, thickness: 0.2, materialId: "timber" },
];

export const useProjectStore = create<ProjectState>((set, get) => ({
  walls: [],
  doors: [],
  rooms: [],
  windows: [],
  materials: defaultMaterials,
  selectedWallId: undefined,
  addWall: (wall) =>
    set((state) => {
      const walls = [...state.walls, wall];
      return { walls, rooms: generateRooms(walls), selectedWallId: wall.id };
    }),
  updateWall: (id, data) =>
    set((state) => {
      const walls = state.walls.map((wall) => (wall.id === id ? { ...wall, ...data } : wall));
      return { walls, rooms: generateRooms(walls) };
    }),
  setRooms: (rooms) => set({ rooms }),
  selectWall: (id) => set({ selectedWallId: id }),
  applyMaterialToSelectedWall: (materialId) => {
    const selectedWallId = get().selectedWallId;
    if (!selectedWallId) return;
    get().updateWall(selectedWallId, { materialId });
  },
  loadDemoProject: () => set({ walls: demoWalls, rooms: generateRooms(demoWalls), selectedWallId: demoWalls[0].id }),
  clearProject: () => set({ walls: [], rooms: [], doors: [], windows: [], selectedWallId: undefined }),
}));
