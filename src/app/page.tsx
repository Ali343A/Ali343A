import Link from "next/link";
import { Button } from "@/components/ui/Button";

const pillars = [
  { title: "2D CAD-engine", body: "Väggar, snapping, rumsgenerering och mått i en snabb Konva-canvas." },
  { title: "3D engine", body: "Realtime Three.js-vy som extruderar 2D-väggar till byggbar volym." },
  { title: "BIM-lager", body: "Material, kostnad och export samlade runt samma projekt-state." },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-10 px-6 py-10">
      <section className="rounded-[2rem] bg-slate-950 p-10 text-white shadow-xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-blue-300">EasyBuild 3D MVP</p>
        <h1 className="max-w-3xl text-5xl font-black tracking-tight">Riktig byggbar BIM-lite: rita 2D, se 3D och få kostnad direkt.</h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-300">Startbar version med konsekvent Zustand-state, snapping, automatisk rumsdetektion, materialval och demo-hus.</p>
        <div className="mt-8 flex gap-3">
          <Link href="/dashboard"><Button>New Project</Button></Link>
          <Link href="/editor"><Button variant="ghost">Öppna editor</Button></Link>
        </div>
      </section>
      <section className="grid gap-4 md:grid-cols-3">
        {pillars.map((pillar) => (
          <article key={pillar.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold">{pillar.title}</h2>
            <p className="mt-3 text-slate-600">{pillar.body}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
