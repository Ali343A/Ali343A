"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { useProjectStore } from "@/store/projectStore";

export default function DashboardPage() {
  const { loadDemoProject, clearProject } = useProjectStore();

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">Dashboard</p>
        <h1 className="mt-3 text-4xl font-black">Starta ett EasyBuild-projekt</h1>
        <p className="mt-4 max-w-2xl text-slate-600">Välj demo för ett färdigt box house eller börja med tom canvas och rita med snap-grid.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/editor" onClick={loadDemoProject}><Button>Ladda exempelprojekt</Button></Link>
          <Link href="/editor" onClick={clearProject}><Button variant="secondary">Tomt projekt</Button></Link>
          <Link href="/"><Button variant="ghost">Till startsidan</Button></Link>
        </div>
      </div>
    </main>
  );
}
