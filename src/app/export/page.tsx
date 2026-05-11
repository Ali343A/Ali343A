"use client";

import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { calculateMaterialSummary, calculateWallCost } from "@/engine/cost/costEngine";
import { useProjectStore } from "@/store/projectStore";
import { currencySEK, roundTo } from "@/utils/math";

export default function ExportPage() {
  const { walls, materials, rooms } = useProjectStore();
  const summary = calculateMaterialSummary(walls, materials);
  const total = calculateWallCost(walls, materials);

  async function exportPdf() {
    const canvasTarget = document.querySelector("#export-summary") as HTMLElement | null;
    if (!canvasTarget) return;
    const canvas = await html2canvas(canvasTarget, { backgroundColor: "#ffffff" });
    const pdf = new jsPDF("p", "mm", "a4");
    const imgData = canvas.toDataURL("image/png");
    const width = 190;
    const height = (canvas.height * width) / canvas.width;
    pdf.addImage(imgData, "PNG", 10, 10, width, height);
    pdf.save("easybuild-3d-export.pdf");
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-8">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">Export</p>
          <h1 className="text-3xl font-black">MVP PDF-export</h1>
        </div>
        <nav className="flex gap-2">
          <Link href="/editor"><Button variant="ghost">Editor</Button></Link>
          <Button onClick={exportPdf}>Skapa PDF</Button>
        </nav>
      </header>
      <section id="export-summary" className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
        <h2 className="text-2xl font-black">EasyBuild 3D kostnadstabell</h2>
        <p className="mt-2 text-slate-600">Canvas screenshot kan tas från editor-vyn; denna MVP exporterar projektsammandrag, material och kostnad.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl bg-slate-50 p-4"><p className="text-slate-500">Väggar</p><p className="text-3xl font-black">{walls.length}</p></div>
          <div className="rounded-2xl bg-slate-50 p-4"><p className="text-slate-500">Rum</p><p className="text-3xl font-black">{rooms.length}</p></div>
          <div className="rounded-2xl bg-blue-50 p-4"><p className="text-blue-700">Totalt</p><p className="text-3xl font-black text-blue-950">{currencySEK(total)}</p></div>
        </div>
        <table className="mt-6 w-full border-collapse text-left text-sm">
          <thead><tr className="border-b"><th className="py-3">Material</th><th>Area</th><th>Kostnad</th></tr></thead>
          <tbody>
            {summary.map((row) => (
              <tr key={row.material.id} className="border-b border-slate-100">
                <td className="py-3">{row.material.name}</td>
                <td>{roundTo(row.area)} m²</td>
                <td>{currencySEK(row.cost)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 p-4 text-slate-600">
          <strong>Disabled exports:</strong> IFC ❌ · RVT ❌ · DWG ❌ — Kräver BIM-integration (framtida version).
        </div>
      </section>
    </main>
  );
}
