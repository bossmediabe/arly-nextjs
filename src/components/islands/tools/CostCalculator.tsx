import { useMemo, useState } from "react";
import { Check } from "lucide-react";
import type { Lang } from "@/i18n/config";
import { euro } from "@/lib/project-store";
import { fullRenovationPerM2, partialItems, roundPrice, type Level } from "@/data/pricing";
import { COMMON, Field, Panel, SaveActions, Segmented, clamp } from "./shared";

const T = {
  nl: {
    type: "Type renovatie", full: "Totaalrenovatie", fullHint: "Alles inbegrepen", partial: "Gedeeltelijke renovatie", partialHint: "Kies uw werkposten",
    area: "Oppervlakte woning", level: "Afwerkingsniveau", levels: { basic: "Basis", standard: "Standaard", premium: "Premium" },
    levelHints: { basic: "Degelijk, functioneel", standard: "Kwaliteitsvol", premium: "Exclusieve materialen" },
    scope: "Werkposten", includedInFull: "Inbegrepen in een totaalrenovatie — niet extra gerekend.",
    items: { floor: "Vloeren", paint: "Schilderwerk", plaster: "Pleisterwerk", ceiling: "Plafonds", electric: "Elektriciteit", plumbing: "Sanitaire leidingen", heating: "Verwarming / vloerverwarming", bathroom: "Badkamer (volledig)", kitchen: "Keuken (volledig)", roofInsulation: "Dakisolatie", facade: "Gevelrenovatie" },
    pieces: "aantal", result: "Indicatief budget", perM2: "per m²", excl: "excl. btw · richtprijzen ARLY Construct", breakdown: "Opbouw",
    empty: "Kies minstens één werkpost.", title: "Renovatiecalculator", note: "Werkposten worden nooit dubbel geteld: bij een totaalrenovatie zitten alle posten in de m²-prijs.",
  },
  fr: {
    type: "Type de rénovation", full: "Rénovation complète", fullHint: "Tout compris", partial: "Rénovation partielle", partialHint: "Choisissez vos postes",
    area: "Surface de l'habitation", level: "Niveau de finition", levels: { basic: "Basique", standard: "Standard", premium: "Premium" },
    levelHints: { basic: "Solide, fonctionnel", standard: "De qualité", premium: "Matériaux exclusifs" },
    scope: "Postes de travaux", includedInFull: "Compris dans une rénovation complète — pas compté en plus.",
    items: { floor: "Sols", paint: "Peinture", plaster: "Plafonnage", ceiling: "Plafonds", electric: "Électricité", plumbing: "Conduites sanitaires", heating: "Chauffage / par le sol", bathroom: "Salle de bain (complète)", kitchen: "Cuisine (complète)", roofInsulation: "Isolation de toiture", facade: "Rénovation de façade" },
    pieces: "nombre", result: "Budget indicatif", perM2: "par m²", excl: "hors TVA · prix de référence ARLY Construct", breakdown: "Détail",
    empty: "Choisissez au moins un poste.", title: "Calculateur de rénovation", note: "Les postes ne sont jamais comptés deux fois : en rénovation complète, tout est inclus dans le prix au m².",
  },
  en: {
    type: "Type of renovation", full: "Full renovation", fullHint: "Everything included", partial: "Partial renovation", partialHint: "Choose your items",
    area: "Floor area of the home", level: "Finish level", levels: { basic: "Basic", standard: "Standard", premium: "Premium" },
    levelHints: { basic: "Solid, functional", standard: "Quality finish", premium: "Exclusive materials" },
    scope: "Work items", includedInFull: "Included in a full renovation — not charged on top.",
    items: { floor: "Flooring", paint: "Painting", plaster: "Plastering", ceiling: "Ceilings", electric: "Electrics", plumbing: "Plumbing", heating: "Heating / underfloor heating", bathroom: "Bathroom (complete)", kitchen: "Kitchen (complete)", roofInsulation: "Roof insulation", facade: "Façade renovation" },
    pieces: "qty", result: "Indicative budget", perM2: "per m²", excl: "excl. VAT · ARLY Construct reference prices", breakdown: "Breakdown",
    empty: "Choose at least one item.", title: "Renovation calculator", note: "Items are never counted twice: in a full renovation everything is included in the price per m².",
  },
};

type ItemId = keyof (typeof T)["nl"]["items"];

export default function CostCalculator({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [mode, setMode] = useState<"full" | "partial">("full");
  const [area, setArea] = useState(100);
  const [level, setLevel] = useState<Level>("standard");
  const [picked, setPicked] = useState<Record<string, number>>({ floor: 1, paint: 1 });

  const result = useMemo(() => {
    if (mode === "full") {
      const [lo, hi] = fullRenovationPerM2[level];
      return { lo: roundPrice(lo * area), hi: roundPrice(hi * area), lines: [] as Array<[string, number, number]> };
    }
    const lines: Array<[string, number, number]> = [];
    for (const item of partialItems) {
      const qty = picked[item.id];
      if (!qty) continue;
      const [lo, hi] = item.price[level];
      const mult = item.unit === "m2" ? area * (item.areaFactor ?? 1) : qty;
      lines.push([t.items[item.id as ItemId], roundPrice(lo * mult), roundPrice(hi * mult)]);
    }
    return { lo: lines.reduce((s, l) => s + l[1], 0), hi: lines.reduce((s, l) => s + l[2], 0), lines };
  }, [mode, area, level, picked, t]);

  const summary = () => {
    const head = `${mode === "full" ? t.full : t.partial} · ${area} m² · ${t.levels[level]}`;
    const lines = [head, ...result.lines.map(([n, lo, hi]) => `${n}: ${euro(lo, lang)} – ${euro(hi, lang)}`), `${t.result}: ${euro(result.lo, lang)} – ${euro(result.hi, lang)} (${t.excl})`];
    return { kind: "calculator" as const, title: t.title, lines };
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
      <Panel className="space-y-7">
        <Field label={t.type}>
          <Segmented value={mode} onChange={setMode} options={[{ value: "full", label: t.full, hint: t.fullHint }, { value: "partial", label: t.partial, hint: t.partialHint }]} />
        </Field>
        <Field label={`${t.area}: ${area} m²`}>
          <div className="flex items-center gap-4">
            <input type="range" min={10} max={400} step={5} value={area} onChange={(e) => setArea(Number(e.target.value))} className="w-full accent-[var(--color-brass)]" aria-label={t.area} />
            <input type="number" min={10} max={2000} value={area} onChange={(e) => setArea(clamp(Number(e.target.value) || 10, 10, 2000))} className="field !w-28 !py-2" aria-label={t.area} />
          </div>
        </Field>
        <Field label={t.level}>
          <Segmented value={level} onChange={setLevel} options={(["basic", "standard", "premium"] as Level[]).map((l) => ({ value: l, label: t.levels[l], hint: t.levelHints[l] }))} />
        </Field>
        <Field label={t.scope} hint={mode === "full" ? t.includedInFull : undefined}>
          <div className="grid gap-2 sm:grid-cols-2">
            {partialItems.map((item) => {
              const on = mode === "full" || !!picked[item.id];
              return (
                <div key={item.id} className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-[14.5px] transition ${on ? "border-ink/70 bg-white" : "border-line bg-white/60"} ${mode === "full" ? "opacity-60" : ""}`}>
                  <button type="button" disabled={mode === "full"} aria-pressed={on} onClick={() => setPicked((p) => { const n = { ...p }; if (n[item.id]) delete n[item.id]; else n[item.id] = 1; return n; })} className="flex flex-1 items-center gap-3 text-left disabled:cursor-default">
                    <span className={`inline-flex size-5 shrink-0 items-center justify-center rounded-md border ${on ? "border-brass bg-brass" : "border-line"}`}>{on && <Check className="size-3.5 text-white" />}</span>
                    {t.items[item.id as ItemId]}
                  </button>
                  {mode === "partial" && item.unit === "piece" && picked[item.id] ? (
                    <input type="number" min={1} max={5} value={picked[item.id]} onChange={(e) => setPicked((p) => ({ ...p, [item.id]: clamp(Number(e.target.value) || 1, 1, 5) }))} className="w-14 rounded-lg border border-line px-2 py-1 text-center" aria-label={t.pieces} />
                  ) : null}
                </div>
              );
            })}
          </div>
        </Field>
      </Panel>

      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="overflow-hidden rounded-[var(--radius-card)] bg-ink text-white shadow-[var(--shadow-lift)]">
          <div className="p-7 sm:p-8">
            <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-oak">{t.result}</p>
            {mode === "partial" && !result.lines.length ? (
              <p className="mt-4 text-white/70">{t.empty}</p>
            ) : (
              <>
                <p className="mt-3 font-display text-[28px] leading-tight tracking-[-0.01em] sm:text-[32px] xl:text-[34px]"><span className="whitespace-nowrap">{euro(result.lo, lang)}</span><span className="text-white/40"> – </span><span className="whitespace-nowrap">{euro(result.hi, lang)}</span></p>
                <p className="mt-1 text-[14px] text-white/60">≈ {euro(Math.round(result.lo / area), lang)} – {euro(Math.round(result.hi / area), lang)} {t.perM2} · {t.excl}</p>
              </>
            )}
            {result.lines.length > 0 && (
              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="mb-2 text-[13px] text-white/50">{t.breakdown}</p>
                <ul className="space-y-1.5 text-[14px]">
                  {result.lines.map(([n, lo, hi]) => (
                    <li key={n} className="flex justify-between gap-4"><span className="text-white/80">{n}</span><span className="tabular-nums">{euro(lo, lang)} – {euro(hi, lang)}</span></li>
                  ))}
                </ul>
              </div>
            )}
            <p className="mt-6 text-[12.5px] leading-relaxed text-white/50">{t.note} {COMMON[lang].disclaimer}</p>
          </div>
          <div className="border-t border-white/10 bg-white/[0.03] p-6">
            <SaveActions lang={lang} entry={summary} dark />
          </div>
        </div>
      </div>
    </div>
  );
}
