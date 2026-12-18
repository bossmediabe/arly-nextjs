import { useEffect, useState } from "react";
import { PenTool } from "lucide-react";
import { localizePath, type Lang } from "@/i18n/config";
import { loadProject, onProjectChange, type ProjectEntry } from "@/lib/project-store";
import BeforeAfter from "../BeforeAfter";

const T = {
  nl: { real: "Echte projecten", mine: "Mijn ontwerpconcepten", before: "Voor", after: "Na", ai: "Ontwerpconcept", now: "Nu", none: "U heeft nog geen ontwerpconcepten bewaard.", make: "Open de Ontwerpstudio", label: "Echt project — eigen foto's ARLY Construct", aiLabel: "AI-concept — geen echte realisatie" },
  fr: { real: "Vrais projets", mine: "Mes concepts design", before: "Avant", after: "Après", ai: "Concept design", now: "Actuel", none: "Vous n'avez pas encore enregistré de concept design.", make: "Ouvrir le Studio de design", label: "Vrai projet — photos ARLY Construct", aiLabel: "Concept IA — pas une vraie réalisation" },
  en: { real: "Real projects", mine: "My design concepts", before: "Before", after: "After", ai: "Design concept", now: "Now", none: "You haven't saved any design concepts yet.", make: "Open the Design Studio", label: "Real project — ARLY Construct's own photos", aiLabel: "AI concept — not a real project" },
};

interface Pair { key: string; label: string; before: string; after: string }

/** Tool 3. Real work and generated concepts are always labelled clearly (presentation p.5). */
export default function CompareTool({ lang, pairs }: { lang: Lang; pairs: Pair[] }) {
  const t = T[lang];
  const [tab, setTab] = useState<"real" | "mine">("real");
  const [active, setActive] = useState(0);
  const [designs, setDesigns] = useState<ProjectEntry[]>([]);

  useEffect(() => {
    const load = () => setDesigns(loadProject().entries.filter((e) => e.kind === "design" && e.images?.length === 2));
    load();
    return onProjectChange(load);
  }, []);

  const list = tab === "real" ? pairs.map((p) => ({ label: p.label, before: p.before, after: p.after })) : designs.map((d) => ({ label: d.title, before: d.images![0], after: d.images![1] }));
  const cur = list[Math.min(active, list.length - 1)];

  return (
    <div>
      <div className="mb-6 inline-flex rounded-full border border-line bg-paper p-1">
        {(["real", "mine"] as const).map((k) => (
          <button key={k} type="button" onClick={() => { setTab(k); setActive(0); }} className={`rounded-full px-5 py-2 text-[14.5px] font-semibold transition ${tab === k ? "bg-ink text-white" : "text-muted hover:text-ink"}`}>
            {t[k]}{k === "mine" && designs.length ? ` (${designs.length})` : ""}
          </button>
        ))}
      </div>
      {cur ? (
        <div className="grid gap-6 lg:grid-cols-[1fr_260px]">
          <div>
            <BeforeAfter key={cur.before} before={cur.before} after={cur.after} beforeLabel={tab === "real" ? t.before : t.now} afterLabel={tab === "real" ? t.after : t.ai} />
            <p className="mt-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-muted">{tab === "real" ? t.label : t.aiLabel}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 self-start lg:grid-cols-1">
            {list.map((p, i) => (
              <button key={i} type="button" onClick={() => setActive(i)} className={`flex items-center gap-3 rounded-xl border p-2 text-left transition ${i === active ? "border-ink bg-white" : "border-line hover:border-ink/40"}`}>
                <img src={p.after} alt="" className="size-14 shrink-0 rounded-lg object-cover" />
                <span className="text-[14.5px] font-semibold">{p.label}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 rounded-[var(--radius-card)] border border-dashed border-line bg-paper py-16 text-center">
          <p className="text-muted">{t.none}</p>
          <a href={localizePath("/tools/ontwerpstudio", lang)} className="btn-brass"><PenTool className="size-4" />{t.make}</a>
        </div>
      )}
    </div>
  );
}
