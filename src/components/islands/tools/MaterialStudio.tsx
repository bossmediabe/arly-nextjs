import { useState, type CSSProperties } from "react";
import type { Lang } from "@/i18n/config";
import { Field, Panel, SaveActions } from "./shared";

/**
 * Tools 5 (kitchen & bathroom studio) and 6 (colour & material simulator).
 * Materials are drawn as realistic CSS textures and composed into a material board / room-corner view.
 * Presentation note: no childish 3D — a calm, architectural board instead. When the company has
 * photographed or rendered variants, `photo` on an option can point to them.
 */
type Tex = { css: CSSProperties; dark?: boolean };

const wood = (a: string, b: string, line = "rgba(60,35,15,.10)"): Tex => ({
  css: {
    backgroundColor: a,
    backgroundImage: `repeating-linear-gradient(90deg, transparent 0 118px, rgba(0,0,0,.10) 118px 120px),
      repeating-linear-gradient(88deg, ${line} 0 1px, transparent 1px 7px, ${line} 7px 8px, transparent 8px 19px),
      linear-gradient(90deg, ${a}, ${b} 35%, ${a} 60%, ${b})`,
  },
});
const stone = (base: string, spot: string, vein?: string): Tex => ({
  css: {
    backgroundColor: base,
    backgroundImage: [
      vein ? `linear-gradient(118deg, transparent 46%, ${vein} 47%, transparent 48.5%)` : "",
      vein ? `linear-gradient(32deg, transparent 62%, ${vein} 62.6%, transparent 63.6%)` : "",
      `radial-gradient(circle at 20% 30%, ${spot} 0 1px, transparent 1.6px)`,
      `radial-gradient(circle at 70% 60%, ${spot} 0 0.8px, transparent 1.4px)`,
      `radial-gradient(ellipse at 30% 70%, rgba(255,255,255,.25), transparent 60%)`,
    ].filter(Boolean).join(","),
    backgroundSize: vein ? "100% 100%, 100% 100%, 17px 13px, 11px 19px, 100% 100%" : "17px 13px, 11px 19px, 100% 100%",
  },
});
const tiles = (color: string, joint: string, size = 60): Tex => ({
  css: {
    backgroundColor: color,
    backgroundImage: `linear-gradient(${joint} 2px, transparent 2px), linear-gradient(90deg, ${joint} 2px, transparent 2px), linear-gradient(135deg, rgba(255,255,255,.18), transparent 60%)`,
    backgroundSize: `${size}px ${size}px, ${size}px ${size}px, 100% 100%`,
  },
});
const flat = (c: string, dark = false): Tex => ({ css: { background: `linear-gradient(160deg, ${c}, color-mix(in srgb, ${c} 88%, black))` }, dark });
const metal = (a: string, b: string, dark = false): Tex => ({
  css: { backgroundImage: `repeating-linear-gradient(90deg, rgba(255,255,255,.08) 0 1px, transparent 1px 3px), linear-gradient(120deg, ${a}, ${b} 45%, ${a} 55%, ${b})` },
  dark,
});

interface Opt { id: string; name: Record<Lang, string>; tex: Tex }
const o = (id: string, nl: string, fr: string, en: string, tex: Tex): Opt => ({ id, name: { nl, fr, en }, tex });

const LIB = {
  cabinets: [
    o("sand", "Mat zandbeige", "Beige sable mat", "Matt sand beige", flat("#d9ccb8")),
    o("oak", "Natuurlijk eiken", "Chêne naturel", "Natural oak", wood("#c9a47a", "#b98f62")),
    o("white", "Mat wit, greeploos", "Blanc mat sans poignée", "Matt white, handleless", flat("#f1efea")),
    o("green", "Diep olijfgroen", "Vert olive profond", "Deep olive green", flat("#5d634b", true)),
    o("anthracite", "Antraciet", "Anthracite", "Anthracite", flat("#33393f", true)),
  ],
  worktop: [
    o("stone", "Natuursteen", "Pierre naturelle", "Natural stone", stone("#d8d0c4", "rgba(90,80,70,.25)")),
    o("quartz", "Witte kwarts", "Quartz blanc", "White quartz", stone("#f2f0ec", "rgba(150,150,150,.25)", "rgba(150,150,155,.35)")),
    o("travertine", "Travertin", "Travertin", "Travertine", stone("#e2d3bd", "rgba(140,110,80,.3)", "rgba(170,140,105,.35)")),
    o("dark", "Donker graniet", "Granit foncé", "Dark granite", { ...stone("#2f3236", "rgba(255,255,255,.25)"), dark: true }),
    o("oakTop", "Massief eiken", "Chêne massif", "Solid oak", wood("#b98a5b", "#a7794c")),
  ],
  floor: [
    o("parquet", "Eiken parket", "Parquet chêne", "Oak parquet", wood("#c6a074", "#b48a5c")),
    o("darkwood", "Gerookt eiken", "Chêne fumé", "Smoked oak", { ...wood("#6e5038", "#5d422d", "rgba(0,0,0,.18)"), dark: true }),
    o("ceramic", "Grootformaat keramiek", "Céramique grand format", "Large-format ceramic", tiles("#cfcac2", "rgba(0,0,0,.08)", 120)),
    o("stoneFloor", "Natuursteen", "Pierre naturelle", "Natural stone", stone("#bdb3a5", "rgba(80,70,60,.3)")),
    o("terrazzo", "Terrazzo", "Terrazzo", "Terrazzo", { css: { backgroundColor: "#e8e2d8", backgroundImage: "radial-gradient(circle at 20% 30%, #b8a58c 0 3px, transparent 4px), radial-gradient(circle at 60% 70%, #8d8a86 0 2px, transparent 3px), radial-gradient(circle at 80% 20%, #c9b9a3 0 4px, transparent 5px)", backgroundSize: "37px 37px, 29px 29px, 43px 43px" } }),
  ],
  wall: [
    o("zellige", "Zellige tegels", "Zellige", "Zellige tiles", tiles("#e7e1d5", "rgba(120,100,80,.25)", 40)),
    o("microcement", "Microcement", "Microciment", "Microcement", stone("#cfc8bd", "rgba(255,255,255,.2)")),
    o("marble", "Marmerlook", "Effet marbre", "Marble look", stone("#f3f1ed", "rgba(160,160,165,.25)", "rgba(140,140,150,.4)")),
    o("greenTile", "Groene tegel", "Carrelage vert", "Green tile", { ...tiles("#4f6b5c", "rgba(255,255,255,.25)", 36), dark: true }),
  ],
  fittings: [
    o("black", "Mat zwart", "Noir mat", "Matt black", metal("#1d1f22", "#3a3d42", true)),
    o("chrome", "Chroom", "Chrome", "Chrome", metal("#d9dde2", "#9aa1aa")),
    o("brass", "Geborsteld goud", "Or brossé", "Brushed gold", metal("#b8925a", "#e2c48f")),
    o("steel", "Inox", "Inox", "Stainless steel", metal("#b9bcc0", "#8e9298")),
  ],
  wallColour: [
    o("offwhite", "Gebroken wit", "Blanc cassé", "Off-white", flat("#efeae1")),
    o("sandbeige", "Zandbeige", "Beige sable", "Sand beige", flat("#d8c8b0")),
    o("warmgrey", "Warm grijs", "Gris chaud", "Warm grey", flat("#b7afa5")),
    o("sage", "Saliegroen", "Vert sauge", "Sage green", flat("#a7ad97")),
    o("terracotta", "Zachte terracotta", "Terracotta doux", "Soft terracotta", flat("#c58f72")),
    o("ink", "Diep antraciet", "Anthracite profond", "Deep anthracite", flat("#3a3f45", true)),
  ],
};

const FINISH = {
  matte: { nl: "Mat", fr: "Mat", en: "Matt", sheen: "transparent" },
  natural: { nl: "Natuurlijk getextureerd", fr: "Naturel texturé", en: "Natural texture", sheen: "repeating-linear-gradient(37deg, rgba(0,0,0,.025) 0 1px, transparent 1px 3px), repeating-linear-gradient(-53deg, rgba(255,255,255,.05) 0 1px, transparent 1px 5px)" },
  gloss: { nl: "Glanzend", fr: "Brillant", en: "Gloss", sheen: "linear-gradient(115deg, transparent 30%, rgba(255,255,255,.35) 45%, transparent 60%)" },
} as const;
type FinishKey = keyof typeof FINISH;

const T = {
  nl: { kitchen: "Keuken", bathroom: "Badkamer", cabinets: "Kasten", vanity: "Badmeubel", worktop: "Werkblad", floor: "Vloer", wall: "Wandtegels", fittings: "Kranen & beslag", board: "Uw materialenbord", ref: "Referentie: eigen realisatie", wallColour: "Wandkleur", finish: "Oppervlak", option: "Sfeer", compare: "Vergelijk twee sferen", entryStudio: "Keuken- & badkamerstudio", entryColour: "Kleur & materiaal", note: "Kleuren op een scherm wijken altijd af van echte stalen. We brengen stalen mee bij het plaatsbezoek." },
  fr: { kitchen: "Cuisine", bathroom: "Salle de bain", cabinets: "Armoires", vanity: "Meuble vasque", worktop: "Plan de travail", floor: "Sol", wall: "Carrelage mural", fittings: "Robinetterie & poignées", board: "Votre planche de matériaux", ref: "Référence : notre réalisation", wallColour: "Couleur murale", finish: "Surface", option: "Ambiance", compare: "Comparez deux ambiances", entryStudio: "Studio cuisine & salle de bain", entryColour: "Couleurs & matériaux", note: "Les couleurs à l'écran diffèrent toujours des vrais échantillons. Nous en apportons lors de la visite." },
  en: { kitchen: "Kitchen", bathroom: "Bathroom", cabinets: "Cabinets", vanity: "Vanity unit", worktop: "Worktop", floor: "Floor", wall: "Wall tiles", fittings: "Taps & handles", board: "Your material board", ref: "Reference: one of our projects", wallColour: "Wall colour", finish: "Surface", option: "Mood", compare: "Compare two moods", entryStudio: "Kitchen & bathroom studio", entryColour: "Colour & material", note: "Screen colours always differ from real samples. We bring samples to the site visit." },
};

function Swatches({ list, value, onChange, lang }: { list: Opt[]; value: string; onChange: (id: string) => void; lang: Lang }) {
  return (
    <div className="flex flex-wrap gap-2">
      {list.map((x) => (
        <button key={x.id} type="button" aria-pressed={value === x.id} onClick={() => onChange(x.id)} title={x.name[lang]}
          className={`group flex items-center gap-2 rounded-full border bg-white py-1 pl-1 pr-3 text-[13px] font-medium transition ${value === x.id ? "border-ink ring-2 ring-ink" : "border-line hover:border-ink/50"}`}>
          <span className="size-7 rounded-full border border-black/10" style={x.tex.css} />
          {x.name[lang]}
        </button>
      ))}
    </div>
  );
}

const find = (list: Opt[], id: string) => list.find((x) => x.id === id) ?? list[0];

function Tile({ opt, lang, className = "", label }: { opt: Opt; lang: Lang; className?: string; label: string }) {
  return (
    <div className={`relative overflow-hidden rounded-xl shadow-[inset_0_0_0_1px_rgba(0,0,0,.06)] ${className}`} style={opt.tex.css}>
      <span className={`absolute bottom-2 left-2 rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur ${opt.tex.dark ? "bg-white/15 text-white" : "bg-white/70 text-ink"}`}>
        {label} · {opt.name[lang]}
      </span>
    </div>
  );
}

function Studio({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [room, setRoom] = useState<"kitchen" | "bathroom">("kitchen");
  const [sel, setSel] = useState({ cabinets: "sand", worktop: "quartz", floor: "parquet", wall: "zellige", fittings: "brass" });
  const s = (k: keyof typeof sel) => (id: string) => setSel((x) => ({ ...x, [k]: id }));
  const cab = find(LIB.cabinets, sel.cabinets), top = find(LIB.worktop, sel.worktop), fl = find(LIB.floor, sel.floor), wl = find(LIB.wall, sel.wall), fit = find(LIB.fittings, sel.fittings);
  const cabLabel = room === "kitchen" ? t.cabinets : t.vanity;
  const entry = () => ({
    kind: "studio" as const, title: `${t.entryStudio} · ${t[room]}`, room: t[room],
    lines: [`${cabLabel}: ${cab.name[lang]}`, `${t.worktop}: ${top.name[lang]}`, `${t.floor}: ${fl.name[lang]}`, ...(room === "bathroom" ? [`${t.wall}: ${wl.name[lang]}`] : []), `${t.fittings}: ${fit.name[lang]}`],
  });
  return (
    <div className="grid gap-6 lg:grid-cols-[420px_1fr]">
      <Panel className="space-y-6 self-start">
        <div className="inline-flex rounded-full border border-line bg-white p-1">
          {(["kitchen", "bathroom"] as const).map((r) => (
            <button key={r} type="button" onClick={() => setRoom(r)} className={`rounded-full px-5 py-2 text-[14.5px] font-semibold ${room === r ? "bg-ink text-white" : "text-muted"}`}>{t[r]}</button>
          ))}
        </div>
        <Field label={cabLabel}><Swatches list={LIB.cabinets} value={sel.cabinets} onChange={s("cabinets")} lang={lang} /></Field>
        <Field label={t.worktop}><Swatches list={LIB.worktop} value={sel.worktop} onChange={s("worktop")} lang={lang} /></Field>
        <Field label={t.floor}><Swatches list={LIB.floor} value={sel.floor} onChange={s("floor")} lang={lang} /></Field>
        {room === "bathroom" && <Field label={t.wall}><Swatches list={LIB.wall} value={sel.wall} onChange={s("wall")} lang={lang} /></Field>}
        <Field label={t.fittings}><Swatches list={LIB.fittings} value={sel.fittings} onChange={s("fittings")} lang={lang} /></Field>
      </Panel>
      <div className="space-y-5">
        <Panel className="!p-4 sm:!p-5">
          <p className="mb-4 px-1 font-display text-[22px]">{t.board}</p>
          <div className="grid h-[460px] grid-cols-6 grid-rows-6 gap-3">
            <Tile opt={cab} lang={lang} label={cabLabel} className="col-span-4 row-span-4" />
            <div className="col-span-2 row-span-3 overflow-hidden rounded-xl">
              <img src={room === "kitchen" ? "/images/projects/keuken-na.webp" : "/images/projects/badkamer-na.webp"} alt={t.ref} className="size-full object-cover" />
            </div>
            <Tile opt={room === "bathroom" ? wl : fit} lang={lang} label={room === "bathroom" ? t.wall : t.fittings} className="col-span-2 row-span-3" />
            <Tile opt={top} lang={lang} label={t.worktop} className="col-span-4 row-span-1" />
            <Tile opt={fl} lang={lang} label={t.floor} className="col-span-4 row-span-1" />
          </div>
          <div className="mt-3 flex items-center gap-3 px-1 text-[13px] text-muted">
            <span className="h-4 w-14 rounded-full" style={fit.tex.css} />{t.fittings}: {fit.name[lang]}
            <span className="ml-auto italic">{t.ref}</span>
          </div>
        </Panel>
        <p className="text-[13px] text-muted">{t.note}</p>
        <div className="max-w-md"><SaveActions lang={lang} entry={entry} work={t[room]} /></div>
      </div>
    </div>
  );
}

function Corner({ wall, floor, finish }: { wall: Opt; floor: Opt; finish: FinishKey }) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#e9e5de]" style={{ perspective: "900px" }}>
      {/* back wall */}
      <div className="absolute inset-x-0 top-0 h-[68%]" style={{ ...wall.tex.css }}>
        <div className="absolute inset-0" style={{ backgroundImage: FINISH[finish].sheen }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(255,255,255,.35),transparent_60%)]" />
        <div className="absolute inset-y-0 left-[38%] w-px bg-black/10" />
        <div className="absolute left-[38%] top-0 h-full w-[18%] bg-gradient-to-r from-black/10 to-transparent" />
        {/* window light */}
        <div className="absolute right-[10%] top-[14%] h-[58%] w-[22%] rounded-sm bg-white/50 shadow-[inset_0_0_0_6px_rgba(40,40,40,.65)]" />
      </div>
      {/* skirting */}
      <div className="absolute inset-x-0 top-[68%] h-[2.2%] bg-white/80 shadow-sm" />
      {/* floor in perspective */}
      <div className="absolute inset-x-[-30%] bottom-[-18%] top-[70%] origin-top" style={{ ...floor.tex.css, transform: "rotateX(62deg)" }} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[70%] bg-gradient-to-b from-black/15 to-transparent" />
    </div>
  );
}

function Colour({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [a, setA] = useState({ wall: "offwhite", floor: "parquet", finish: "matte" as FinishKey });
  const [b, setB] = useState({ wall: "sage", floor: "darkwood", finish: "natural" as FinishKey });
  const col = (v: typeof a, set: (x: typeof a) => void, name: string) => (
    <Panel className="space-y-5">
      <p className="font-display text-[24px]">{t.option} {name}</p>
      <Corner wall={find(LIB.wallColour, v.wall)} floor={find(LIB.floor, v.floor)} finish={v.finish} />
      <Field label={t.wallColour}><Swatches list={LIB.wallColour} value={v.wall} onChange={(id) => set({ ...v, wall: id })} lang={lang} /></Field>
      <Field label={t.floor}><Swatches list={LIB.floor} value={v.floor} onChange={(id) => set({ ...v, floor: id })} lang={lang} /></Field>
      <Field label={t.finish}>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(FINISH) as FinishKey[]).map((f) => <button key={f} type="button" aria-pressed={v.finish === f} onClick={() => set({ ...v, finish: f })} className="chip !py-1.5 text-[13px]">{FINISH[f][lang]}</button>)}
        </div>
      </Field>
    </Panel>
  );
  const line = (v: typeof a, n: string) => `${t.option} ${n}: ${find(LIB.wallColour, v.wall).name[lang]} · ${find(LIB.floor, v.floor).name[lang]} · ${FINISH[v.finish][lang]}`;
  return (
    <div>
      <p className="mb-5 font-display text-[26px]">{t.compare}</p>
      <div className="grid gap-6 lg:grid-cols-2">{col(a, setA, "A")}{col(b, setB, "B")}</div>
      <p className="mt-5 text-[13px] text-muted">{t.note}</p>
      <div className="mt-5 max-w-md"><SaveActions lang={lang} entry={() => ({ kind: "material", title: t.entryColour, lines: [line(a, "A"), line(b, "B")] })} /></div>
    </div>
  );
}

export default function MaterialStudio({ lang, mode }: { lang: Lang; mode: "studio" | "colour" }) {
  return mode === "studio" ? <Studio lang={lang} /> : <Colour lang={lang} />;
}
