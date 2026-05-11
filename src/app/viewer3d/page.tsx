"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { useProjectStore } from "@/store/projectStore";

const Scene3D = dynamic(() => import("@/components/three/Scene3D").then((module) => module.Scene3D), { ssr: false });

export default function Viewer3DPage() {
  const { walls, rooms, loadDemoProject } = useProjectStore();

  return (
    <main className="mx-auto max-w-7xl px-6 py-8">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">3D Viewer</p>
          <h1 className="text-3xl font-black">Extruderad Three.js-modell</h1>
          <p className="mt-2 text-slate-600">{walls.length} väggar · {rooms.length} rum · OrbitControls, ljus och skuggor.</p>
        </div>
        <nav className="flex gap-2">
          <Button variant="ghost" onClick={loadDemoProject}>Demo</Button>
          <Link href="/editor"><Button>2D Editor</Button></Link>
          <Link href="/export"><Button variant="secondary">Export</Button></Link>
        </nav>
      </header>
      <Scene3D />
    </main>
  );
}
