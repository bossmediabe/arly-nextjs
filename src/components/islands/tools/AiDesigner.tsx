import { useEffect, useRef, useState } from "react";
import { ImagePlus, Loader2, PenTool, RotateCcw, Info, ShieldCheck } from "lucide-react";
import type { Lang } from "@/i18n/config";
import { downscale } from "@/lib/project-store";
import BeforeAfter from "../BeforeAfter";
import { Field, Panel, SaveActions } from "./shared";

const ROOMS = ["living", "kitchen", "bathroom", "bedroom", "attic", "hall", "exterior"] as const;
const STYLES = [
  { id: "japandi", swatch: ["#e9e1d3", "#c9a27a", "#8a8170"] },
  { id: "warm-premium", swatch: ["#3a2e26", "#b07a45", "#d9c3a5"] },
  { id: "modern-minimal", swatch: ["#f4f4f2", "#9aa0a6", "#1b2129"] },
  { id: "landelijk", swatch: ["#efe9df", "#7d6a52", "#2c2c2c"] },
] as const;

const T = {
  nl: {
    upload: "1. Upload een foto van uw ruimte", uploadHint: "JPG, PNG of WEBP · liefst overdag, recht vooruit genomen", change: "Andere foto",
    room: "2. Type ruimte", rooms: { living: "Woonkamer", kitchen: "Keuken", bathroom: "Badkamer", bedroom: "Slaapkamer", attic: "Zolder", hall: "Hal & trap", exterior: "Gevel" },
    style: "3. Kies een stijl", styles: { japandi: "Natuurlijk Japandi", "warm-premium": "Warm premium", "modern-minimal": "Modern minimal", landelijk: "Landelijk modern" },
    notes: "Extra wensen (optioneel)", notesPh: "Bv. lichte eiken vloer, inloopdouche, zwarte kranen…",
    generate: "Genereer mijn ontwerp", generating: "Uw ontwerp wordt gemaakt… (ca. 30–60 sec.)",
    before: "Nu", after: "Ontwerpconcept", again: "Nieuw ontwerp",
    keep: "Behouden: muren, ramen, deuren, plafondhoogte en perspectief.", change2: "Aanpasbaar: vloer, verf, verlichting, meubilair, schrijnwerk.",
    demo: "De Ontwerpstudio is nog niet geactiveerd op deze website. Hieronder ziet u een echt voor-en-na-project als voorbeeld.",
    quota: "U heeft het maximum aantal ontwerpen voor vandaag bereikt. Probeer morgen opnieuw of vraag een plaatsbezoek aan.",
    error: "Het ontwerp kon niet worden gemaakt. Probeer een andere foto of probeer later opnieuw.",
    badImage: "Gebruik een JPG-, PNG- of WEBP-foto kleiner dan 8 MB.",
    disclaimer: "Een ontwerpconcept is een visualisatie ter inspiratie. Bij het plaatsbezoek werken we het uit tot een uitvoerbaar plan — geen technisch ontwerp of garantie op uitvoerbaarheid.",
    entry: "Ontwerpconcept", example: "Voorbeeld",
  },
  fr: {
    upload: "1. Téléchargez une photo de votre pièce", uploadHint: "JPG, PNG ou WEBP · de préférence de jour, prise de face", change: "Autre photo",
    room: "2. Type de pièce", rooms: { living: "Séjour", kitchen: "Cuisine", bathroom: "Salle de bain", bedroom: "Chambre", attic: "Grenier", hall: "Hall & escalier", exterior: "Façade" },
    style: "3. Choisissez un style", styles: { japandi: "Japandi naturel", "warm-premium": "Premium chaleureux", "modern-minimal": "Moderne minimal", landelijk: "Campagne moderne" },
    notes: "Souhaits supplémentaires (facultatif)", notesPh: "Ex. : parquet chêne clair, douche à l'italienne, robinets noirs…",
    generate: "Générer mon design", generating: "Votre design est en cours… (env. 30–60 s)",
    before: "Actuel", after: "Concept design", again: "Nouveau design",
    keep: "Conservés : murs, fenêtres, portes, hauteur sous plafond et perspective.", change2: "Modifiables : sol, peinture, éclairage, mobilier, menuiserie.",
    demo: "Le Studio de design n'est pas encore activé sur ce site. Voici un vrai projet avant/après en exemple.",
    quota: "Vous avez atteint le nombre maximum de designs pour aujourd'hui. Réessayez demain ou demandez une visite.",
    error: "Le design n'a pas pu être créé. Essayez une autre photo ou réessayez plus tard.",
    badImage: "Utilisez une photo JPG, PNG ou WEBP de moins de 8 Mo.",
    disclaimer: "Un concept est une visualisation pour vous inspirer. Lors de la visite, nous le transformons en plan réalisable — pas un plan technique ni une garantie de faisabilité.",
    entry: "Concept design", example: "Exemple",
  },
  en: {
    upload: "1. Upload a photo of your room", uploadHint: "JPG, PNG or WEBP · ideally in daylight, taken straight on", change: "Different photo",
    room: "2. Room type", rooms: { living: "Living room", kitchen: "Kitchen", bathroom: "Bathroom", bedroom: "Bedroom", attic: "Attic", hall: "Hall & stairs", exterior: "Façade" },
    style: "3. Choose a style", styles: { japandi: "Natural Japandi", "warm-premium": "Warm premium", "modern-minimal": "Modern minimal", landelijk: "Modern country" },
    notes: "Extra wishes (optional)", notesPh: "E.g. light oak floor, walk-in shower, black taps…",
    generate: "Generate my design", generating: "Creating your design… (about 30–60 sec.)",
    before: "Now", after: "Design concept", again: "New design",
    keep: "Kept: walls, windows, doors, ceiling height and perspective.", change2: "Can change: floor, paint, lighting, furniture, joinery.",
    demo: "The Design Studio hasn't been activated on this website yet. Below is a real before-and-after project as an example.",
    quota: "You've reached today's maximum number of designs. Try again tomorrow or request a site visit.",
    error: "The design couldn't be created. Try another photo or try again later.",
    badImage: "Please use a JPG, PNG or WEBP photo under 8 MB.",
    disclaimer: "A design concept is a visualisation for inspiration. At the site visit we turn it into a buildable plan — not a technical design or a guarantee of feasibility.",
    entry: "Design concept", example: "Example",
  },
};

/** Tallest the photo frames may get: the whole image fits under the sticky header without scrolling. */
const FIT = "calc(100vh - 140px)";

export default function AiDesigner({ lang }: { lang: Lang }) {
  const t = T[lang];
  const input = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [room, setRoom] = useState<(typeof ROOMS)[number]>("living");
  const [style, setStyle] = useState<(typeof STYLES)[number]["id"]>("japandi");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [message, setMessage] = useState<{ tone: "info" | "warn"; text: string } | null>(null);
  const [demo, setDemo] = useState(false);
  const stage = useRef<HTMLDivElement>(null);

  // A new design scrolls into view so the whole before/after frame is visible at once.
  useEffect(() => {
    if (result) stage.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [result]);

  async function choose(f: File | undefined) {
    if (!f) return;
    if (!/^image\/(jpeg|png|webp)$/.test(f.type) || f.size > 8 * 1024 * 1024) return setMessage({ tone: "warn", text: t.badImage });
    setMessage(null);
    setResult(null);
    setFile(f);
    setPreview(await downscale(f, 1600, 0.88));
  }

  async function generate() {
    if (!file || !preview) return;
    setBusy(true);
    setMessage(null);
    setDemo(false);
    try {
      // Send the downscaled JPEG: faster upload, same geometry.
      const blob = await (await fetch(preview)).blob();
      const fd = new FormData();
      fd.append("image", new File([blob], "room.jpg", { type: "image/jpeg" }));
      fd.append("room", room);
      fd.append("style", style);
      fd.append("notes", notes);
      const res = await fetch("/api/ai-design", { method: "POST", body: fd });
      if (res.status === 503) { setDemo(true); setMessage({ tone: "info", text: t.demo }); return; }
      if (res.status === 429) return setMessage({ tone: "warn", text: t.quota });
      const data = (await res.json()) as { image?: string };
      if (!res.ok || !data.image) return setMessage({ tone: "warn", text: t.error });
      setResult(data.image);
    } catch {
      setMessage({ tone: "warn", text: t.error });
    } finally {
      setBusy(false);
    }
  }


  return (
    <div className="grid gap-6 lg:grid-cols-[400px_1fr]">
      <Panel className="space-y-6 self-start">
        <Field label={t.upload} hint={t.uploadHint}>
          <button type="button" onClick={() => input.current?.click()}
            onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); choose(e.dataTransfer.files[0]); }}
            className="relative flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-xl border-2 border-dashed border-line bg-white text-[14px] text-muted transition hover:border-brass">
            {preview ? (
              <>
                <img src={preview} alt="" className="absolute inset-0 size-full object-contain" />
                <span className="absolute bottom-2 right-2 rounded-full bg-ink/80 px-3 py-1 text-[12px] font-semibold text-white">{t.change}</span>
              </>
            ) : (<><ImagePlus className="size-8 text-brass" />{t.upload.replace(/^1\.\s*/, "")}</>)}
          </button>
          <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => choose(e.target.files?.[0])} />
        </Field>
        <Field label={t.room}>
          <div className="flex flex-wrap gap-2">
            {ROOMS.map((r) => <button key={r} type="button" aria-pressed={room === r} onClick={() => setRoom(r)} className="chip !py-1.5 text-[13.5px]">{t.rooms[r]}</button>)}
          </div>
        </Field>
        <Field label={t.style}>
          <div className="grid grid-cols-2 gap-2">
            {STYLES.map((s) => (
              <button key={s.id} type="button" aria-pressed={style === s.id} onClick={() => setStyle(s.id)}
                className={`rounded-xl border p-3 text-left transition ${style === s.id ? "border-ink ring-2 ring-ink" : "border-line bg-white hover:border-ink/50"}`}>
                <span className="flex gap-1">{s.swatch.map((c) => <span key={c} className="h-6 flex-1 rounded" style={{ background: c }} />)}</span>
                <span className="mt-2 block text-[13.5px] font-semibold">{t.styles[s.id]}</span>
              </button>
            ))}
          </div>
        </Field>
        <Field label={t.notes}>
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={300} rows={2} className="field resize-none" placeholder={t.notesPh} />
        </Field>
        <button type="button" onClick={generate} disabled={!file || busy} className="btn-brass w-full">
          {busy ? <Loader2 className="size-5 animate-spin" /> : <PenTool className="size-5" />}{busy ? t.generating : t.generate}
        </button>
        <div className="space-y-1.5 rounded-xl bg-sand p-4 text-[13px] leading-relaxed">
          <p className="flex gap-2"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-ok" />{t.keep}</p>
          <p className="flex gap-2"><PenTool className="mt-0.5 size-4 shrink-0 text-brass" />{t.change2}</p>
        </div>
      </Panel>

      <div ref={stage} className="space-y-5" style={{ scrollMarginTop: 96 }}>
        {message && (
          <div className={`flex gap-3 rounded-2xl p-4 text-[14.5px] ${message.tone === "warn" ? "bg-warn/10 text-warn" : "bg-brass-soft text-ink"}`}>
            <Info className="mt-0.5 size-5 shrink-0" />{message.text}
          </div>
        )}
        {result && preview ? (
          <>
            <BeforeAfter before={preview} after={result} beforeLabel={t.before} afterLabel={t.after} maxHeight={FIT} />
            <div className="grid gap-4 sm:grid-cols-[1fr_1fr]">
              <button type="button" onClick={() => setResult(null)} className="btn-ghost"><RotateCcw className="size-4" />{t.again}</button>
              <SaveActionsAsync lang={lang} before={preview} after={result} title={`${t.entry} · ${t.rooms[room]}`} line={`${t.styles[style]}${notes ? ` — ${notes}` : ""}`} work={t.rooms[room]} />
            </div>
          </>
        ) : demo ? (
          <div>
            <BeforeAfter before="/images/projects/woonkamer-voor.webp" after="/images/projects/woonkamer-na.webp" beforeLabel={t.before} afterLabel={t.example} maxHeight={FIT} />
          </div>
        ) : !preview ? (
          // Nothing uploaded yet: the same living room as the tool card on the home page, draggable old → new.
          <BeforeAfter before="/images/tools/salon-voor.webp" after="/images/tools/salon-na.webp" beforeLabel={t.before} afterLabel={t.after} ratio={1586 / 992} maxHeight={FIT} />
        ) : (
          <div className="relative flex justify-center overflow-hidden rounded-[var(--radius-card)] border border-line bg-paper">
            <img src={preview} alt="" className={`block h-auto max-w-full ${busy ? "animate-pulse opacity-70" : ""}`} style={{ maxHeight: FIT }} />
            {busy && <div className="absolute inset-0 flex items-center justify-center bg-ink/40"><span className="inline-flex items-center gap-3 rounded-full bg-paper px-5 py-3 text-[14px] font-semibold"><Loader2 className="size-5 animate-spin text-brass" />{t.generating}</span></div>}
          </div>
        )}
        <p className="text-[13px] text-muted">{t.disclaimer}</p>
      </div>
    </div>
  );
}

/** Downscales both images before saving them to the project (localStorage quota). */
function SaveActionsAsync({ lang, before, after, title, line, work }: { lang: Lang; before: string; after: string; title: string; line: string; work: string }) {
  const [imgs, setImgs] = useState<string[] | null>(null);
  useEffect(() => {
    let alive = true;
    Promise.all([downscale(before, 640, 0.75), downscale(after, 640, 0.75)])
      .then((x) => alive && setImgs(x))
      .catch(() => alive && setImgs([]));
    return () => { alive = false; };
  }, [before, after]);
  return <SaveActions lang={lang} work={work} entry={() => ({ kind: "design", title, room: work, lines: [line], images: imgs ?? undefined })} />;
}
