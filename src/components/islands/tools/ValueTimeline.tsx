import { useState } from "react";
import { TrendingUp } from "lucide-react";
import type { Lang } from "@/i18n/config";
import { euro } from "@/lib/project-store";
import { Field, Panel, SaveActions, Segmented, clamp } from "./shared";

/** Tool 8 — value scenario + indicative phasing (presentation p.10). */
type Scope = "refresh" | "partial" | "full";
const PHASES: Record<Scope, Array<[number, number]>> = {
  refresh: [[1, 2], [1, 2], [2, 4]],
  partial: [[2, 4], [3, 6], [3, 5]],
  full: [[4, 8], [8, 14], [6, 10]],
};

const T = {
  nl: {
    s1: "Waardescenario", value: "Huidige woningwaarde", budget: "Renovatiebudget", uplift: "Veronderstelde meerwaarde", scenario: "Scenariowaarde", net: "Verschil t.o.v. waarde + budget",
    valueNote: "Hypothetisch waardescenario — geen vastgoedschatting.",
    s2: "Indicatieve planning", scope: "Omvang", scopes: { refresh: "Opfrissing", partial: "Gedeeltelijk", full: "Totaalrenovatie" },
    phases: ["Verkenning & voorbereiding", "Ruwbouw & technieken", "Afwerking & oplevering"], phaseText: ["Plaatsbezoek, opmeting, keuzes, offerte en planning.", "Afbraak, structurele werken, elektriciteit, sanitair, verwarming.", "Pleister, vloeren, tegels, schilderwerk, schrijnwerk en oplevering."],
    weeks: "weken", total: "Totaal indicatief", timeNote: "Vergunningen, levertermijnen en droogtijden worden apart bekeken.", entry: "Woningwaarde & planning",
  },
  fr: {
    s1: "Scénario de valeur", value: "Valeur actuelle", budget: "Budget de rénovation", uplift: "Plus-value supposée", scenario: "Valeur du scénario", net: "Écart vs valeur + budget",
    valueNote: "Scénario hypothétique — pas une estimation immobilière.",
    s2: "Planning indicatif", scope: "Ampleur", scopes: { refresh: "Rafraîchissement", partial: "Partielle", full: "Rénovation complète" },
    phases: ["Exploration & préparation", "Gros œuvre & techniques", "Finitions & réception"], phaseText: ["Visite, mesures, choix, devis et planning.", "Démolition, travaux structurels, électricité, sanitaire, chauffage.", "Plafonnage, sols, carrelage, peinture, menuiserie et réception."],
    weeks: "semaines", total: "Total indicatif", timeNote: "Permis, délais de livraison et temps de séchage sont évalués séparément.", entry: "Valeur & planning",
  },
  en: {
    s1: "Value scenario", value: "Current home value", budget: "Renovation budget", uplift: "Assumed value increase", scenario: "Scenario value", net: "Difference vs value + budget",
    valueNote: "Hypothetical value scenario — not a property valuation.",
    s2: "Indicative schedule", scope: "Scope", scopes: { refresh: "Refresh", partial: "Partial", full: "Full renovation" },
    phases: ["Exploration & preparation", "Structural works & services", "Finishing & handover"], phaseText: ["Site visit, measuring, choices, quote and planning.", "Demolition, structural work, electrics, plumbing, heating.", "Plastering, floors, tiling, painting, joinery and handover."],
    weeks: "weeks", total: "Indicative total", timeNote: "Permits, delivery times and drying times are assessed separately.", entry: "Home value & schedule",
  },
};

export default function ValueTimeline({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [value, setValue] = useState(300000);
  const [budget, setBudget] = useState(50000);
  const [uplift, setUplift] = useState(20);
  const [scope, setScope] = useState<Scope>("partial");
  const scenario = Math.round(value * (1 + uplift / 100));
  const net = scenario - value - budget;
  const phases = PHASES[scope];
  const total: [number, number] = [phases.reduce((s, p) => s + p[0], 0), phases.reduce((s, p) => s + p[1], 0)];
  const maxW = total[1];
  let offset = 0;

  const entry = () => ({
    kind: "value" as const,
    title: t.entry,
    lines: [
      `${t.value}: ${euro(value, lang)} · ${t.budget}: ${euro(budget, lang)} · +${uplift}% → ${euro(scenario, lang)}`,
      `${t.scope}: ${t.scopes[scope]} · ${t.total}: ${total[0]}–${total[1]} ${t.weeks}`,
    ],
  });

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
      <Panel className="space-y-6">
        <h2 className="text-[26px]">{t.s1}</h2>
        <Field label={t.value}><input type="number" step={5000} className="field" value={value} onChange={(e) => setValue(clamp(Number(e.target.value) || 0, 0, 10_000_000))} /></Field>
        <Field label={t.budget}><input type="number" step={1000} className="field" value={budget} onChange={(e) => setBudget(clamp(Number(e.target.value) || 0, 0, 5_000_000))} /></Field>
        <Field label={`${t.uplift}: ${uplift}%`}><input type="range" min={0} max={50} value={uplift} onChange={(e) => setUplift(Number(e.target.value))} className="w-full accent-[var(--color-brass)]" /></Field>
        <div className="rounded-2xl bg-ink p-6 text-white">
          <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-oak"><TrendingUp className="size-4" />{t.scenario}</p>
          <p className="mt-3 font-display whitespace-nowrap text-[30px] leading-none sm:text-[34px]">{euro(scenario, lang)}</p>
          <p className={`mt-3 text-[14.5px] ${net >= 0 ? "text-[#8fd3a8]" : "text-[#f0a37c]"}`}>{t.net}: {net >= 0 ? "+" : ""}{euro(net, lang)}</p>
          <p className="mt-4 text-[12.5px] text-white/50">{t.valueNote}</p>
        </div>
      </Panel>
      <Panel className="space-y-6">
        <h2 className="text-[26px]">{t.s2}</h2>
        <Field label={t.scope}><Segmented value={scope} onChange={setScope} options={(["refresh", "partial", "full"] as Scope[]).map((s) => ({ value: s, label: t.scopes[s] }))} /></Field>
        <ol className="space-y-5">
          {phases.map(([lo, hi], i) => {
            const left = (offset / maxW) * 100;
            offset += lo;
            return (
              <li key={i}>
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-[16px] font-semibold"><span className="mr-2 font-display text-brass">{i + 1}</span>{t.phases[i]}</p>
                  <span className="shrink-0 text-[13.5px] tabular-nums text-muted">{lo}–{hi} {t.weeks}</span>
                </div>
                <div className="relative mt-2 h-3 rounded-full bg-sand">
                  <div className="absolute inset-y-0 rounded-full bg-ink" style={{ left: `${left}%`, width: `${(lo / maxW) * 100}%` }} />
                  <div className="absolute inset-y-0 rounded-full bg-brass/50" style={{ left: `${left + (lo / maxW) * 100}%`, width: `${((hi - lo) / maxW) * 100}%` }} />
                </div>
                <p className="mt-1.5 text-[13.5px] text-muted">{t.phaseText[i]}</p>
              </li>
            );
          })}
        </ol>
        <div className="flex items-center justify-between rounded-xl bg-brass-soft px-5 py-4">
          <span className="font-semibold">{t.total}</span>
          <span className="font-display text-[24px]">{total[0]}–{total[1]} {t.weeks}</span>
        </div>
        <p className="text-[12.5px] text-muted">{t.timeNote}</p>
        <SaveActions lang={lang} entry={entry} work={t.scopes[scope]} />
      </Panel>
    </div>
  );
}
