import { useMemo, useState } from "react";
import { Check, ExternalLink, Leaf } from "lucide-react";
import type { Lang } from "@/i18n/config";
import { euro } from "@/lib/project-store";
import { Field, Panel, SaveActions, Segmented, clamp } from "./shared";

/**
 * Tool 7 — energy scenario + grant eligibility pointer (presentation p.9).
 * Deliberately shows NO grant amounts: Belgian regional schemes change often. It points to the official
 * pages and says what to check. Savings percentages are indicative defaults the visitor can override.
 */
const MEASURES = [
  { id: "roof", pct: 15 },
  { id: "walls", pct: 10 },
  { id: "windows", pct: 8 },
  { id: "floor", pct: 5 },
  { id: "heatpump", pct: 25 },
  { id: "ventilation", pct: 4 },
] as const;
type MeasureId = (typeof MEASURES)[number]["id"];
type Region = "vl" | "bru" | "wal";

const T = {
  nl: {
    s1: "1. Uw energiescenario", usage: "Huidig jaarverbruik (kWh)", price: "Gemiddelde energieprijs (€/kWh)", priceHint: "Pas aan volgens uw factuur.",
    measures: "Geplande maatregelen", m: { roof: "Dakisolatie", walls: "Gevel-/muurisolatie", windows: "Nieuwe ramen", floor: "Vloerisolatie", heatpump: "Warmtepomp", ventilation: "Ventilatie" },
    savings: "Veronderstelde besparing", result: "Voorbeeldresultaat", perYear: "kWh per jaar", money: "per jaar bij deze prijs",
    scenario: "Voorbeeldscenario — geen EPC-analyse of besparingsgarantie.",
    s2: "2. Premie-check", region: "Gewest", regions: { vl: "Vlaanderen", bru: "Brussel", wal: "Wallonië" }, age: "Leeftijd woning", ages: ["< 10 jaar", "10–15 jaar", "> 15 jaar"],
    income: "Inkomenscategorie", incomes: ["Laag", "Midden", "Hoog"], bought: "Recent gekocht (na 2022)?", yes: "Ja", no: "Nee",
    found: "Mogelijk relevant voor u", check: "Bekijk de actuele voorwaarden", disclaimer: "Premies, bedragen en voorwaarden wijzigen regelmatig. Controleer altijd de officiële website vóór u beslist.",
    entry: "Energie & premies",
  },
  fr: {
    s1: "1. Votre scénario énergétique", usage: "Consommation annuelle actuelle (kWh)", price: "Prix moyen de l'énergie (€/kWh)", priceHint: "Adaptez selon votre facture.",
    measures: "Mesures prévues", m: { roof: "Isolation de toiture", walls: "Isolation des murs/façade", windows: "Nouvelles fenêtres", floor: "Isolation du sol", heatpump: "Pompe à chaleur", ventilation: "Ventilation" },
    savings: "Économie supposée", result: "Résultat exemple", perYear: "kWh par an", money: "par an à ce prix",
    scenario: "Scénario exemple — pas une analyse PEB ni une garantie d'économie.",
    s2: "2. Check primes", region: "Région", regions: { vl: "Flandre", bru: "Bruxelles", wal: "Wallonie" }, age: "Âge de l'habitation", ages: ["< 10 ans", "10–15 ans", "> 15 ans"],
    income: "Catégorie de revenus", incomes: ["Faible", "Moyenne", "Élevée"], bought: "Achetée récemment (après 2022) ?", yes: "Oui", no: "Non",
    found: "Peut-être pertinent pour vous", check: "Voir les conditions actuelles", disclaimer: "Primes, montants et conditions changent régulièrement. Vérifiez toujours le site officiel avant de décider.",
    entry: "Énergie & primes",
  },
  en: {
    s1: "1. Your energy scenario", usage: "Current annual consumption (kWh)", price: "Average energy price (€/kWh)", priceHint: "Adjust to match your bill.",
    measures: "Planned measures", m: { roof: "Roof insulation", walls: "Wall/façade insulation", windows: "New windows", floor: "Floor insulation", heatpump: "Heat pump", ventilation: "Ventilation" },
    savings: "Assumed saving", result: "Example result", perYear: "kWh per year", money: "per year at this price",
    scenario: "Example scenario — not an EPC analysis or a savings guarantee.",
    s2: "2. Grant check", region: "Region", regions: { vl: "Flanders", bru: "Brussels", wal: "Wallonia" }, age: "Age of the home", ages: ["< 10 years", "10–15 years", "> 15 years"],
    income: "Income category", incomes: ["Low", "Middle", "High"], bought: "Bought recently (after 2022)?", yes: "Yes", no: "No",
    found: "Possibly relevant for you", check: "See current conditions", disclaimer: "Grants, amounts and conditions change regularly. Always check the official website before deciding.",
    entry: "Energy & grants",
  },
};

interface Scheme { title: Record<Lang, string>; text: Record<Lang, string>; url: string; show: (s: { region: Region; age: number; income: number; bought: boolean; measures: MeasureId[] }) => boolean }

const SCHEMES: Scheme[] = [
  {
    title: { nl: "Mijn VerbouwPremie", fr: "Mijn VerbouwPremie (Flandre)", en: "Mijn VerbouwPremie (Flanders)" },
    text: {
      nl: "De Vlaamse renovatiepremie voor o.a. isolatie, ramen, warmtepomp en andere renovatiewerken. Het bedrag hangt af van uw inkomenscategorie en de werken.",
      fr: "La prime flamande à la rénovation pour l'isolation, les fenêtres, la pompe à chaleur et d'autres travaux. Le montant dépend de vos revenus et des travaux.",
      en: "The Flemish renovation grant for insulation, windows, heat pumps and other works. The amount depends on your income category and the works.",
    },
    url: "https://www.vlaanderen.be/bouwen-wonen-en-energie/bouwen-en-verbouwen/premies-voor-renovatie/mijn-verbouwpremie",
    show: (s) => s.region === "vl",
  },
  {
    title: { nl: "Mijn VerbouwLening", fr: "Mijn VerbouwLening (Flandre)", en: "Mijn VerbouwLening (Flanders)" },
    text: {
      nl: "Een Vlaamse renovatielening met gunstige voorwaarden, vooral voor lagere en middeninkomens.",
      fr: "Un prêt flamand à la rénovation à conditions avantageuses, surtout pour les revenus faibles et moyens.",
      en: "A Flemish renovation loan on favourable terms, mainly for lower and middle incomes.",
    },
    url: "https://www.vlaanderen.be/bouwen-wonen-en-energie/lenen-voor-een-woning/mijn-verbouwlening",
    show: (s) => s.region === "vl" && s.income < 2,
  },
  {
    title: { nl: "Renovatieverplichting bij aankoop", fr: "Obligation de rénovation à l'achat (Flandre)", en: "Renovation obligation after purchase (Flanders)" },
    text: {
      nl: "Kocht u recent een woning met een zwak EPC-label? In Vlaanderen moet u dan mogelijk binnen een bepaalde termijn renoveren tot een beter label.",
      fr: "Vous avez récemment acheté une habitation avec un faible label PEB ? En Flandre, vous devrez peut-être rénover vers un meilleur label dans un certain délai.",
      en: "Recently bought a home with a poor EPC label? In Flanders you may have to renovate to a better label within a set period.",
    },
    url: "https://www.vlaanderen.be/bouwen-wonen-en-energie/bouwen-en-verbouwen/renovatieverplichting-voor-nieuwe-eigenaars",
    show: (s) => s.region === "vl" && s.bought,
  },
  {
    title: { nl: "Renolution (Brussel)", fr: "Primes Renolution", en: "Renolution (Brussels)" },
    text: {
      nl: "De Brusselse renovatiepremies voor energie- en renovatiewerken aan woningen.",
      fr: "Les primes bruxelloises pour les travaux énergétiques et de rénovation des logements.",
      en: "The Brussels grants for energy and renovation works on homes.",
    },
    url: "https://renolution.brussels",
    show: (s) => s.region === "bru",
  },
  {
    title: { nl: "Primes Habitation (Wallonië)", fr: "Primes Habitation", en: "Primes Habitation (Wallonia)" },
    text: {
      nl: "De Waalse premies voor renovatie en energiebesparing, vaak gekoppeld aan een audit.",
      fr: "Les primes wallonnes à la rénovation et aux économies d'énergie, souvent liées à un audit.",
      en: "The Walloon grants for renovation and energy saving, often linked to an energy audit.",
    },
    url: "https://energie.wallonie.be",
    show: (s) => s.region === "wal",
  },
  {
    title: { nl: "Verlaagd btw-tarief", fr: "Taux de TVA réduit", en: "Reduced VAT rate" },
    text: {
      nl: "Voor bepaalde renovatiewerken aan oudere privéwoningen kan een verlaagd btw-tarief gelden. Of dat voor uw situatie zo is, hangt af van de actuele voorwaarden.",
      fr: "Pour certains travaux de rénovation de logements privés plus anciens, un taux de TVA réduit peut s'appliquer, selon les conditions actuelles.",
      en: "Certain renovation works on older private homes may qualify for a reduced VAT rate, depending on the current conditions.",
    },
    url: "https://financien.belgium.be/nl/particulieren/woning/renovatie",
    show: (s) => s.age >= 1,
  },
];

export default function EnergyTool({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [usage, setUsage] = useState(20000);
  const [price, setPrice] = useState(0.12);
  const [measures, setMeasures] = useState<MeasureId[]>(["roof", "windows"]);
  const suggested = Math.min(60, measures.reduce((s, id) => s + (MEASURES.find((m) => m.id === id)?.pct ?? 0), 0));
  const [override, setOverride] = useState<number | null>(null);
  const pct = override ?? (suggested || 20);
  const [region, setRegion] = useState<Region>("vl");
  const [age, setAge] = useState(2);
  const [income, setIncome] = useState(1);
  const [bought, setBought] = useState(false);

  const saved = Math.round((usage * pct) / 100);
  const schemes = useMemo(() => SCHEMES.filter((s) => s.show({ region, age, income, bought, measures })), [region, age, income, bought, measures]);

  const entry = () => ({
    kind: "energy" as const,
    title: t.entry,
    lines: [
      `${t.usage}: ${usage.toLocaleString()} kWh`,
      `${t.measures}: ${measures.map((m) => t.m[m]).join(", ") || "—"}`,
      `${t.savings}: ${pct}% → ${saved.toLocaleString()} ${t.perYear} (≈ ${euro(saved * price, lang)} ${t.money})`,
      `${t.region}: ${t.regions[region]} · ${schemes.map((s) => s.title[lang]).join(", ")}`,
    ],
  });

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Panel className="space-y-6">
        <h2 className="text-[26px]">{t.s1}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={t.usage}><input type="number" className="field" value={usage} min={1000} step={500} onChange={(e) => setUsage(clamp(Number(e.target.value) || 0, 0, 200000))} /></Field>
          <Field label={t.price} hint={t.priceHint}><input type="number" className="field" value={price} min={0.01} step={0.01} onChange={(e) => setPrice(clamp(Number(e.target.value) || 0, 0, 2))} /></Field>
        </div>
        <Field label={t.measures}>
          <div className="grid grid-cols-2 gap-2">
            {MEASURES.map((m) => {
              const on = measures.includes(m.id);
              return (
                <button key={m.id} type="button" aria-pressed={on} onClick={() => { setOverride(null); setMeasures(on ? measures.filter((x) => x !== m.id) : [...measures, m.id]); }}
                  className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-[14px] font-medium transition ${on ? "border-ink bg-white" : "border-line bg-white/60 hover:border-ink/40"}`}>
                  <span className={`inline-flex size-5 items-center justify-center rounded-md border ${on ? "border-brass bg-brass" : "border-line"}`}>{on && <Check className="size-3.5 text-white" />}</span>
                  {t.m[m.id]}
                </button>
              );
            })}
          </div>
        </Field>
        <Field label={`${t.savings}: ${pct}%`}>
          <input type="range" min={0} max={70} value={pct} onChange={(e) => setOverride(Number(e.target.value))} className="w-full accent-[var(--color-brass)]" />
        </Field>
        <div className="rounded-2xl bg-ink p-6 text-white">
          <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-oak"><Leaf className="size-4" />{t.result}</p>
          <p className="mt-3 font-display text-[32px] leading-none sm:text-[34px]">{saved.toLocaleString(lang === "en" ? "en-GB" : `${lang}-BE`)} <span className="text-[18px] text-white/60">{t.perYear}</span></p>
          <p className="mt-2 text-[15px] text-white/75">≈ {euro(saved * price, lang)} {t.money}</p>
          <p className="mt-4 text-[12.5px] text-white/50">{t.scenario}</p>
        </div>
      </Panel>

      <div className="space-y-6">
        <Panel className="space-y-5">
          <h2 className="text-[26px]">{t.s2}</h2>
          <Field label={t.region}><Segmented value={region} onChange={setRegion} options={(["vl", "bru", "wal"] as Region[]).map((r) => ({ value: r, label: t.regions[r] }))} /></Field>
          <Field label={t.age}><Segmented value={String(age)} onChange={(v) => setAge(Number(v))} options={t.ages.map((a, i) => ({ value: String(i), label: a }))} /></Field>
          <Field label={t.income}><Segmented value={String(income)} onChange={(v) => setIncome(Number(v))} options={t.incomes.map((a, i) => ({ value: String(i), label: a }))} /></Field>
          <Field label={t.bought}><Segmented value={bought ? "y" : "n"} onChange={(v) => setBought(v === "y")} options={[{ value: "y", label: t.yes }, { value: "n", label: t.no }]} /></Field>
        </Panel>
        <Panel>
          <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-brass">{t.found}</p>
          <ul className="mt-4 space-y-3">
            {schemes.map((s) => (
              <li key={s.url} className="rounded-xl border border-line bg-white p-4">
                <p className="text-[16.5px] font-semibold">{s.title[lang]}</p>
                <p className="mt-1 text-[14px] leading-relaxed text-muted">{s.text[lang]}</p>
                <a href={s.url} target="_blank" rel="noopener" className="mt-2 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-brass">{t.check}<ExternalLink className="size-3.5" /></a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[12.5px] text-muted">{t.disclaimer}</p>
          <div className="mt-5"><SaveActions lang={lang} entry={entry} work={measures.map((m) => t.m[m]).join(", ")} /></div>
        </Panel>
      </div>
    </div>
  );
}
