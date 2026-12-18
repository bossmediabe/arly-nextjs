import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, RotateCcw } from "lucide-react";
import { localizePath, type Lang } from "@/i18n/config";
import { Panel, SaveActions } from "./shared";

/** Tool 4 — six-question renovation check (presentation p.6). Rule-based, no AI: transparent and instant. */
type PriorityKey = "moisture" | "structure" | "electric" | "insulation" | "wetrooms" | "interior" | "envelope" | "outdoor";

const CAT: Record<PriorityKey, string> = {
  moisture: "ruwbouw-en-structurele-werken",
  structure: "ruwbouw-en-structurele-werken",
  electric: "elektriciteit-verlichting-en-zonne-energie",
  insulation: "dak-gevel-en-isolatiewerken",
  wetrooms: "badkamer-en-keukenrenovatie",
  interior: "binnenafwerking",
  envelope: "dak-gevel-en-isolatiewerken",
  outdoor: "buitenwerken-en-afwatering",
};

const T = {
  nl: {
    q: "Vraag", of: "van", next: "Volgende", back: "Vorige", see: "Bekijk mijn resultaat", restart: "Opnieuw", multi: "Meerdere antwoorden mogelijk",
    questions: [
      { id: "year", title: "Wanneer werd uw woning gebouwd?", options: ["Voor 1950", "1950–1975", "1976–2000", "Na 2000"] },
      { id: "problem", title: "Wat is het grootste probleem?", options: ["Vocht of schimmel", "Koud, tocht of hoge energiefactuur", "Scheuren of verzakkingen", "Verouderde badkamer of keuken", "Verouderde elektriciteit", "Gedateerd interieur"] },
      { id: "windows", title: "Hoe staat het met ramen en isolatie?", options: ["Enkel glas / geen isolatie", "Oud dubbel glas, weinig isolatie", "Goed geïsoleerd", "Weet ik niet"] },
      { id: "tech", title: "Hoe oud zijn elektriciteit en sanitair?", options: ["Origineel of ouder dan 30 jaar", "Deels vernieuwd", "Recent vernieuwd", "Weet ik niet"] },
      { id: "areas", title: "Welke ruimtes wilt u vernieuwen?", multi: true, options: ["Keuken", "Badkamer", "Woonkamer", "Slaapkamers", "Zolder", "Dak & gevel", "Tuin & terras"] },
      { id: "goal", title: "Wat is uw belangrijkste doel?", options: ["Meer wooncomfort", "Lagere energiekosten", "Waarde verhogen of verkopen", "Veiligheid en onderhoud"] },
    ],
    resultTitle: "Uw renovatieprioriteiten", need: "Renovatienood", needs: ["Beperkt", "Gemiddeld", "Hoog"], priority: "Prioriteit", service: "Bekijk diensten",
    disclaimer: "Pre-evaluatie: dit vervangt geen technische expertise ter plaatse.",
    p: {
      moisture: ["Vochtbron laten onderzoeken", "Vocht pakt u eerst aan: zolang de oorzaak blijft, beschadigt het nieuwe afwerking. We zoeken de bron (opstijgend vocht, lekken, condensatie) vóór er wordt afgewerkt."],
      structure: ["Structuur laten beoordelen", "Scheuren of verzakkingen vragen een beoordeling van de draagstructuur — indien nodig met een ingenieur — voordat andere werken starten."],
      electric: ["Elektriciteit en leidingen controleren", "Een oude installatie is een veiligheidsrisico en moet bij renovatie vaak gekeurd worden. Plan dit vóór de afwerking, zodat muren niet twee keer open moeten."],
      insulation: ["Ramen en isolatie verbeteren", "Isolatie van dak, gevel en ramen verlaagt uw verbruik het sterkst en verhoogt het comfort. Combineer dit best vóór u de verwarming vernieuwt."],
      wetrooms: ["Badkamer en keuken vernieuwen", "Natte ruimtes bundelen sanitair, elektriciteit en tegelwerk. Een doordachte volgorde voorkomt dubbel werk."],
      interior: ["Binnenruimtes opfrissen", "Wanden, plafonds, vloeren en schilderwerk geven uw interieur een nieuw karakter — als laatste fase, na de technieken."],
      envelope: ["Dak en gevel aanpakken", "Een goed dak en gevel beschermen de rest van uw investering. Controleer waterdichting en aansluitingen."],
      outdoor: ["Buitenruimte en afwatering", "Terras, oprit en een goede afwatering rond de woning houden vocht weg van de gevel en fundering."],
    } as Record<PriorityKey, [string, string]>,
    entryTitle: "Renovatiecheck",
  },
  fr: {
    q: "Question", of: "sur", next: "Suivant", back: "Précédent", see: "Voir mon résultat", restart: "Recommencer", multi: "Plusieurs réponses possibles",
    questions: [
      { id: "year", title: "Quand votre maison a-t-elle été construite ?", options: ["Avant 1950", "1950–1975", "1976–2000", "Après 2000"] },
      { id: "problem", title: "Quel est le plus gros problème ?", options: ["Humidité ou moisissure", "Froid, courants d'air ou facture élevée", "Fissures ou affaissements", "Salle de bain ou cuisine vétuste", "Électricité vétuste", "Intérieur démodé"] },
      { id: "windows", title: "Qu'en est-il des fenêtres et de l'isolation ?", options: ["Simple vitrage / pas d'isolation", "Ancien double vitrage, peu isolé", "Bien isolé", "Je ne sais pas"] },
      { id: "tech", title: "Quel âge ont l'électricité et la plomberie ?", options: ["D'origine ou plus de 30 ans", "Partiellement rénovées", "Récemment rénovées", "Je ne sais pas"] },
      { id: "areas", title: "Quelles pièces souhaitez-vous rénover ?", multi: true, options: ["Cuisine", "Salle de bain", "Séjour", "Chambres", "Grenier", "Toiture & façade", "Jardin & terrasse"] },
      { id: "goal", title: "Quel est votre objectif principal ?", options: ["Plus de confort", "Moins de frais d'énergie", "Valoriser ou vendre", "Sécurité et entretien"] },
    ],
    resultTitle: "Vos priorités de rénovation", need: "Besoin de rénovation", needs: ["Limité", "Moyen", "Élevé"], priority: "Priorité", service: "Voir les services",
    disclaimer: "Pré-évaluation : ne remplace pas une expertise technique sur place.",
    p: {
      moisture: ["Faire examiner la source d'humidité", "L'humidité se traite en premier : tant que la cause persiste, elle abîme les nouvelles finitions. Nous cherchons la source (remontées, fuites, condensation) avant de finir."],
      structure: ["Faire évaluer la structure", "Fissures ou affaissements demandent une évaluation de la structure portante — si nécessaire avec un ingénieur — avant d'autres travaux."],
      electric: ["Contrôler l'électricité et les conduites", "Une ancienne installation est un risque et doit souvent être contrôlée lors d'une rénovation. Planifiez-la avant les finitions pour ne pas rouvrir les murs."],
      insulation: ["Améliorer fenêtres et isolation", "Isoler toiture, façade et fenêtres réduit le plus votre consommation et augmente le confort. À faire de préférence avant de remplacer le chauffage."],
      wetrooms: ["Rénover salle de bain et cuisine", "Les pièces d'eau combinent sanitaire, électricité et carrelage. Un bon ordre des travaux évite de refaire deux fois."],
      interior: ["Rafraîchir l'intérieur", "Murs, plafonds, sols et peinture donnent un nouveau caractère — en dernière phase, après les techniques."],
      envelope: ["Traiter toiture et façade", "Une bonne toiture et façade protègent le reste de votre investissement. Vérifiez l'étanchéité et les raccords."],
      outdoor: ["Extérieur et drainage", "Terrasse, allée et un bon drainage autour de la maison éloignent l'humidité de la façade et des fondations."],
    } as Record<PriorityKey, [string, string]>,
    entryTitle: "Check-up rénovation",
  },
  en: {
    q: "Question", of: "of", next: "Next", back: "Back", see: "See my result", restart: "Start again", multi: "Choose as many as you like",
    questions: [
      { id: "year", title: "When was your home built?", options: ["Before 1950", "1950–1975", "1976–2000", "After 2000"] },
      { id: "problem", title: "What's the biggest problem?", options: ["Damp or mould", "Cold, draughts or high energy bills", "Cracks or subsidence", "Dated bathroom or kitchen", "Old electrics", "Dated interior"] },
      { id: "windows", title: "How are the windows and insulation?", options: ["Single glazing / no insulation", "Old double glazing, little insulation", "Well insulated", "Not sure"] },
      { id: "tech", title: "How old are the electrics and plumbing?", options: ["Original or over 30 years", "Partly renewed", "Recently renewed", "Not sure"] },
      { id: "areas", title: "Which rooms would you like to renew?", multi: true, options: ["Kitchen", "Bathroom", "Living room", "Bedrooms", "Attic", "Roof & façade", "Garden & terrace"] },
      { id: "goal", title: "What's your main goal?", options: ["More comfort", "Lower energy costs", "Add value or sell", "Safety and maintenance"] },
    ],
    resultTitle: "Your renovation priorities", need: "Renovation need", needs: ["Limited", "Moderate", "High"], priority: "Priority", service: "View services",
    disclaimer: "Pre-assessment: this does not replace an on-site technical inspection.",
    p: {
      moisture: ["Have the source of damp investigated", "Tackle damp first: as long as the cause remains, it damages new finishes. We find the source (rising damp, leaks, condensation) before finishing."],
      structure: ["Have the structure assessed", "Cracks or subsidence call for an assessment of the load-bearing structure — with an engineer if needed — before other work starts."],
      electric: ["Check electrics and pipework", "An old installation is a safety risk and often needs inspecting during a renovation. Plan it before finishing so walls aren't opened twice."],
      insulation: ["Improve windows and insulation", "Insulating the roof, façade and windows cuts consumption the most and raises comfort. Ideally do this before replacing the heating."],
      wetrooms: ["Renew bathroom and kitchen", "Wet rooms combine plumbing, electrics and tiling. A well-planned sequence avoids doing work twice."],
      interior: ["Refresh the interior", "Walls, ceilings, floors and paint give your interior a new character — as the last phase, after the services."],
      envelope: ["Tackle roof and façade", "A sound roof and façade protect the rest of your investment. Check waterproofing and junctions."],
      outdoor: ["Outdoor areas and drainage", "Terrace, driveway and proper drainage around the house keep damp away from the façade and foundations."],
    } as Record<PriorityKey, [string, string]>,
    entryTitle: "Renovation check",
  },
};

type Answers = Record<string, number[]>;

function score(a: Answers) {
  const s: Record<PriorityKey, number> = { moisture: 0, structure: 0, electric: 0, insulation: 0, wetrooms: 0, interior: 0, envelope: 0, outdoor: 0 };
  const one = (id: string) => a[id]?.[0] ?? -1;
  const has = (id: string, i: number) => a[id]?.includes(i);
  const year = one("year"), problem = one("problem"), windows = one("windows"), tech = one("tech"), goal = one("goal");
  if (problem === 0) s.moisture += 100;
  if (problem === 2) s.structure += 95;
  if (problem === 1) s.insulation += 35;
  if (problem === 3) s.wetrooms += 35;
  if (problem === 4) s.electric += 45;
  if (problem === 5) s.interior += 35;
  if (year === 0) { s.moisture += 15; s.electric += 15; s.insulation += 20; s.structure += 10; }
  if (year === 1) { s.electric += 15; s.insulation += 20; }
  if (windows === 0) s.insulation += 80;
  if (windows === 1) s.insulation += 50;
  if (windows === 3) s.insulation += 20;
  if (tech === 0) s.electric += 80;
  if (tech === 1) s.electric += 35;
  if (tech === 3) s.electric += 30;
  if (has("areas", 0) || has("areas", 1)) s.wetrooms += 60;
  if (has("areas", 2) || has("areas", 3)) s.interior += 45;
  if (has("areas", 4)) { s.interior += 25; s.envelope += 25; }
  if (has("areas", 5)) s.envelope += 60;
  if (has("areas", 6)) s.outdoor += 45;
  if (goal === 1) s.insulation += 25;
  if (goal === 2) { s.interior += 15; s.wetrooms += 15; }
  if (goal === 3) { s.electric += 20; s.envelope += 15; s.moisture += s.moisture ? 10 : 0; }
  const ranked = (Object.keys(s) as PriorityKey[]).filter((k) => s[k] > 0).sort((x, y) => s[y] - s[x]).slice(0, 3);
  const total = Object.values(s).reduce((x, y) => x + y, 0);
  const need = total > 230 ? 2 : total > 120 ? 1 : 0;
  return { ranked, need };
}

export default function RenovationCheck({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const q = t.questions[step];
  const done = step >= t.questions.length;
  const res = useMemo(() => score(answers), [answers]);

  const pick = (i: number) => {
    const cur = answers[q.id] ?? [];
    if ("multi" in q && q.multi) setAnswers({ ...answers, [q.id]: cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i] });
    else {
      setAnswers({ ...answers, [q.id]: [i] });
      setTimeout(() => setStep((s) => s + 1), 180);
    }
  };

  if (done) {
    const answerLines = t.questions.map((qq) => `${qq.title} ${(answers[qq.id] ?? []).map((i) => qq.options[i]).join(", ") || "—"}`);
    const entry = () => ({
      kind: "check" as const,
      title: t.entryTitle,
      lines: [`${t.need}: ${t.needs[res.need]}`, ...res.ranked.map((k, i) => `${t.priority} ${i + 1}: ${t.p[k][0]}`), ...answerLines],
    });
    return (
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Panel>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-[32px] leading-tight">{t.resultTitle}</h2>
            <button type="button" onClick={() => { setAnswers({}); setStep(0); }} className="btn-ghost !py-2 text-[14px]"><RotateCcw className="size-4" />{t.restart}</button>
          </div>
          <div className="mt-6 flex items-center gap-4">
            <span className="text-[14px] font-semibold">{t.need}</span>
            <div className="flex flex-1 gap-1.5">{[0, 1, 2].map((i) => <span key={i} className={`h-2 flex-1 rounded-full ${i <= res.need ? (res.need === 2 ? "bg-warn" : "bg-brass") : "bg-line"}`} />)}</div>
            <span className="text-[14px] font-semibold text-brass">{t.needs[res.need]}</span>
          </div>
          <ol className="mt-8 space-y-4">
            {res.ranked.map((k, i) => (
              <li key={k} className="flex gap-5 rounded-2xl border border-line bg-white p-5">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-ink font-display text-[18px] text-white">{i + 1}</span>
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-brass">{t.priority} {i + 1}</p>
                  <h3 className="mt-1 text-[21px] leading-snug">{t.p[k][0]}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{t.p[k][1]}</p>
                  <a href={localizePath(`/diensten/categorie/${CAT[k]}`, lang)} className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-semibold">{t.service}<ArrowRight className="size-4 text-brass" /></a>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[13px] text-muted">{t.disclaimer}</p>
        </Panel>
        <div className="lg:sticky lg:top-28 lg:self-start"><Panel><SaveActions lang={lang} entry={entry} work={res.ranked[0] ? t.p[res.ranked[0]][0] : undefined} /></Panel></div>
      </div>
    );
  }

  const multi = "multi" in q && q.multi;
  const sel = answers[q.id] ?? [];
  return (
    <Panel className="mx-auto max-w-3xl">
      <div className="flex items-center justify-between text-[13px] font-semibold text-muted">
        <span>{t.q} {step + 1} {t.of} {t.questions.length}</span>
        {multi && <span>{t.multi}</span>}
      </div>
      <div className="mt-3 flex gap-1.5">{t.questions.map((_, i) => <span key={i} className={`h-1.5 flex-1 rounded-full ${i <= step ? "bg-brass" : "bg-line"}`} />)}</div>
      <h2 className="mt-8 text-[30px] leading-tight sm:text-[36px]">{q.title}</h2>
      <div className="mt-7 grid gap-2.5 sm:grid-cols-2">
        {q.options.map((o, i) => {
          const on = sel.includes(i);
          return (
            <button key={o} type="button" aria-pressed={on} onClick={() => pick(i)}
              className={`flex items-center gap-3 rounded-xl border px-4 py-4 text-left text-[15.5px] font-medium transition ${on ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink/50"}`}>
              <span className={`inline-flex size-5 shrink-0 items-center justify-center ${multi ? "rounded-md" : "rounded-full"} border ${on ? "border-brass bg-brass" : "border-line"}`}>{on && <Check className="size-3.5 text-white" />}</span>
              {o}
            </button>
          );
        })}
      </div>
      <div className="mt-8 flex justify-between">
        {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="btn-ghost"><ArrowLeft className="size-4" />{t.back}</button> : <span />}
        {(multi || sel.length > 0) && (
          <button type="button" disabled={!sel.length} onClick={() => setStep(step + 1)} className="btn-ink">
            {step === t.questions.length - 1 ? t.see : t.next}<ArrowRight className="size-4" />
          </button>
        )}
      </div>
    </Panel>
  );
}
