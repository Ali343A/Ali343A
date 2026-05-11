"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { calculateWallCost } from "@/engine/cost/costEngine";
import { useProjectStore } from "@/store/projectStore";
import { currencySEK, roundTo } from "@/utils/math";
import { Button } from "@/components/ui/Button";

const FloorPlanCanvas = dynamic(() => import("@/components/canvas/FloorPlanCanvas").then((module) => module.FloorPlanCanvas), { ssr: false });

export default function EditorPage() {
  const { walls, rooms, materials, selectedWallId, applyMaterialToSelectedWall, loadDemoProject, clearProject } = useProjectStore();
  const selectedWall = walls.find((wall) => wall.id === selectedWallId);
  const cost = calculateWallCost(walls, materials);

  return (
    <main className="mx-auto max-w-7xl px-6 py-8">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">2D Editor</p>
          <h1 className="text-3xl font-black">Rita väggar med snapping</h1>
        </div>
        <nav className="flex flex-wrap gap-2">
          <Button variant="ghost" onClick={loadDemoProject}>Demo</Button>
          <Button variant="ghost" onClick={clearProject}>Rensa</Button>
          <Link href="/viewer3d"><Button>Visa 3D</Button></Link>
          <Link href="/export"><Button variant="secondary">Export</Button></Link>
        </nav>
      </header>
      <section className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <FloorPlanCanvas />
        <aside className="space-y-4">
          <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-lg font-bold">Projektdata</h2>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl bg-slate-50 p-3"><dt className="text-slate-500">Väggar</dt><dd className="text-2xl font-black">{walls.length}</dd></div>
              <div className="rounded-2xl bg-slate-50 p-3"><dt className="text-slate-500">Rum</dt><dd className="text-2xl font-black">{rooms.length}</dd></div>
              <div className="col-span-2 rounded-2xl bg-blue-50 p-3"><dt className="text-blue-700">Väggkostnad</dt><dd className="text-2xl font-black text-blue-900">{currencySEK(cost)}</dd></div>
            </dl>
          </div>
          <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-lg font-bold">Material system</h2>
            {selectedWall ? (
              <p className="mt-2 text-sm text-slate-600">Vald vägg: {roundTo(selectedWall.height)} m hög · {roundTo(selectedWall.thickness)} m tjock.</p>
            ) : (
              <p className="mt-2 text-sm text-slate-600">Klicka på en vägg för att applicera material direkt.</p>
            )}
            <div className="mt-4 grid gap-2">
              {materials.filter((material) => material.category === "wall").map((material) => (
                <button
                  key={material.id}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 p-3 text-left hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                  disabled={!selectedWall}
                  onClick={() => applyMaterialToSelectedWall(material.id)}
                >
                  <span className="flex items-center gap-3"><span className="h-5 w-5 rounded-full" style={{ background: material.color }} />{material.name}</span>
                  <span className="text-sm text-slate-500">{currencySEK(material.costPerM2)}/m²</span>
                </button>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
