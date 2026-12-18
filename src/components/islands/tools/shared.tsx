import { useState, type ReactNode } from "react";
import { Check, FolderPlus, ArrowRight } from "lucide-react";
import { addEntry, type ProjectEntry } from "@/lib/project-store";
import { localizePath, type Lang } from "@/i18n/config";
import { isToolLive } from "@/data/tools";

export const COMMON = {
  nl: { save: "Bewaar in mijn project", saved: "Bewaard", view: "Bekijk mijn project", quote: "Offerte aanvragen", quoteThis: "Vraag hiervoor een offerte aan", disclaimer: "Indicatief resultaat — geen offerte." },
  fr: { save: "Enregistrer dans mon projet", saved: "Enregistré", view: "Voir mon projet", quote: "Demander un devis", quoteThis: "Demander un devis pour ceci", disclaimer: "Résultat indicatif — pas un devis." },
  en: { save: "Save to my project", saved: "Saved", view: "View my project", quote: "Request a quote", quoteThis: "Request a quote for this", disclaimer: "Indicative result — not a quote." },
} satisfies Record<Lang, Record<string, string>>;

export function Segmented<T extends string>({ value, onChange, options, label }: { value: T; onChange: (v: T) => void; options: Array<{ value: T; label: ReactNode; hint?: ReactNode }>; label?: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="grid gap-2" style={{ gridTemplateColumns: `repeat(${Math.min(options.length, 3)}, minmax(0, 1fr))` }}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button key={o.value} type="button" role="radio" aria-checked={on} onClick={() => onChange(o.value)}
            className={`rounded-xl border px-3 py-3 text-left transition ${on ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink/50"}`}>
            <span className="block text-[14.5px] font-semibold">{o.label}</span>
            {o.hint && <span className={`mt-0.5 block text-[12.5px] ${on ? "text-white/65" : "text-muted"}`}>{o.hint}</span>}
          </button>
        );
      })}
    </div>
  );
}

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-[var(--radius-card)] border border-line bg-paper p-6 sm:p-8 ${className}`}>{children}</div>;
}

export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <div>
      <span className="field-label">{label}</span>
      {children}
      {hint && <p className="mt-1.5 text-[12.5px] text-muted">{hint}</p>}
    </div>
  );
}

/** Saves an entry to "Mijn project" and offers the next steps (planner, quote). */
export function SaveActions({ lang, entry, work, dark = false }: { lang: Lang; entry: () => Omit<ProjectEntry, "id" | "createdAt">; work?: string; dark?: boolean }) {
  const c = COMMON[lang];
  const [saved, setSaved] = useState(false);
  return (
    <div className="flex flex-col gap-2.5">
      <a href={`${localizePath("/offerte", lang)}${work ? `?werk=${encodeURIComponent(work)}` : ""}`} className="btn-brass w-full">
        {c.quoteThis}<ArrowRight className="size-4" />
      </a>
      {isToolLive("mijn-project") && (saved ? (
        <a href={localizePath("/tools/mijn-project", lang)} className={dark ? "btn-ghost-light w-full" : "btn-ghost w-full"}>
          <Check className="size-4 text-ok" />{c.saved} · {c.view}
        </a>
      ) : (
        <button type="button" onClick={() => { addEntry(entry()); setSaved(true); }} className={dark ? "btn-ghost-light w-full" : "btn-ghost w-full"}>
          <FolderPlus className="size-4" />{c.save}
        </button>
      ))}
    </div>
  );
}

export const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));
