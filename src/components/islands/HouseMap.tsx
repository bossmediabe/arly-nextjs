import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import type { UI } from "@/i18n/ui";
import { localizePath, type Lang } from "@/i18n/config";

type RoomKey = keyof UI["rooms"]["list"];

interface Props {
  lang: Lang;
  t: UI["rooms"];
  /** room -> category slug + category title (for the service link and the quote prefill) */
  links: Record<RoomKey, { slug: string; work: string }>;
}

/**
 * Line-drawn cross-section of a Belgian house with clickable rooms.
 * Every part of the home — the brief: "they renovate every part of the house".
 */
/** "whole" has no shape of its own: its pill sits beside the roof and selecting it highlights every room. */
const AREAS: Array<{ key: RoomKey; d?: string; label: [number, number] }> = [
  { key: "whole", label: [190, 70] },
  { key: "roof", d: "M110 190 L400 52 L690 190 Z", label: [400, 150] },
  { key: "facade", d: "M690 190 L740 190 L740 520 L690 520 Z", label: [805, 300] },
  { key: "bedroom", d: "M130 200 L395 200 L395 330 L130 330 Z", label: [262, 270] },
  { key: "bathroom", d: "M405 200 L670 200 L670 330 L405 330 Z", label: [537, 270] },
  { key: "living", d: "M130 340 L395 340 L395 500 L130 500 Z", label: [262, 425] },
  { key: "kitchen", d: "M405 340 L670 340 L670 500 L405 500 Z", label: [537, 425] },
  { key: "basement", d: "M130 530 L540 530 L540 620 L130 620 Z", label: [335, 578] },
  { key: "technical", d: "M550 530 L670 530 L670 620 L550 620 Z", label: [610, 578] },
  { key: "garden", d: "M20 520 L110 520 L110 540 L20 540 Z M750 520 L860 520 L860 540 L750 540 Z", label: [805, 582] },
];

export default function HouseMap({ lang, t, links }: Props) {
  const [active, setActive] = useState<RoomKey>("whole");
  // On phones the drawing is ~40% of its size, so the "whole house" label (in open space beside the roof) is drawn larger to stay readable.
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = matchMedia("(max-width: 639px)");
    const sync = () => setMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  const room = t.list[active];

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.35fr_1fr]">
      <div className="relative">
        <svg viewBox="0 0 880 640" className="w-full" role="group" aria-label={t.title}>
          <defs>
            <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" strokeWidth="1" opacity="0.18" />
            </pattern>
          </defs>
          {/* ground + earth */}
          <rect x="0" y="520" width="880" height="120" fill="url(#hatch)" className="text-ink" />
          <line x1="0" y1="520" x2="880" y2="520" stroke="#0c1529" strokeWidth="2" />
          {/* tree + hedge, garden */}
          <circle cx="800" cy="430" r="48" fill="none" stroke="#0c1529" strokeWidth="1.5" />
          <circle cx="780" cy="410" r="26" fill="none" stroke="#0c1529" strokeWidth="1" opacity="0.5" />
          <line x1="800" y1="478" x2="800" y2="520" stroke="#0c1529" strokeWidth="2" />
          <path d="M30 520 q15 -30 30 0 q15 -30 30 0" fill="none" stroke="#0c1529" strokeWidth="1.5" />
          {/* chimney */}
          <path d="M560 120 L560 70 L600 70 L600 140" fill="none" stroke="#0c1529" strokeWidth="2" />

          {AREAS.map((a) => {
            const on = a.key === active;
            const lit = on || active === "whole";
            const big = mobile && a.key === "whole";
            const k = big ? 1.6 : 1;
            const [lx, ly] = big ? [170, 52] : a.label;
            const len = t.list[a.key].name.length;
            return (
              <g
                key={a.key}
                tabIndex={0}
                role="button"
                aria-pressed={on}
                aria-label={t.list[a.key].name}
                onMouseEnter={() => setActive(a.key)}
                onFocus={() => setActive(a.key)}
                onClick={() => {
                  setActive(a.key);
                  if (mobile) location.href = localizePath(`/diensten/categorie/${links[a.key].slug}`, lang);
                }}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setActive(a.key)}
                className="cursor-pointer outline-none"
              >
                {a.d && (
                  <path
                    d={a.d}
                    fill={lit ? "#7b1f2e" : "#fbf9f8"}
                    fillOpacity={lit ? 0.22 : 1}
                    stroke={lit ? "#7b1f2e" : "#0c1529"}
                    strokeWidth={lit ? 3 : 2}
                    className="transition-all duration-300 hover:fill-[#ebe3d6]"
                  />
                )}
                <circle cx={lx} cy={ly - 18 * k} r={6 * k} fill={on ? "#7b1f2e" : "#0c1529"}>
                  {on && <animate attributeName="r" values={`${6 * k};${10 * k};${6 * k}`} dur="1.6s" repeatCount="indefinite" />}
                </circle>
                <rect x={lx - (len * 4.6 + 10) * k} y={ly - 7 * k} width={(len * 9.2 + 20) * k} height={22 * k} rx={11 * k} fill={on ? "#0c1529" : "#fbf9f8"} stroke={on ? "none" : "#e2d9d4"} />
                <text x={lx} y={ly + 8 * k} textAnchor="middle" className="select-none" fontFamily="Figtree Variable, sans-serif" fontSize={15 * k} fontWeight="600" fill={on ? "#ffffff" : "#0c1529"}>
                  {t.list[a.key].name}
                </text>
              </g>
            );
          })}
          {/* floors, windows (decorative, on top) */}
          <g pointerEvents="none" stroke="#0c1529" fill="none" opacity="0.55">
            <rect x="148" y="222" width="44" height="62" strokeWidth="1.5" />
            <line x1="170" y1="222" x2="170" y2="284" strokeWidth="1" />
            <rect x="145" y="380" width="46" height="120" strokeWidth="1.5" />
            <path d="M418 318 h64 v-16 a32 15 0 0 0 -64 0z" strokeWidth="1.2" />
            <rect x="628" y="222" width="28" height="44" strokeWidth="1.2" />
            <path d="M418 462 h238 M418 462 v38 M656 462 v38 M600 352 h44 v26 h-44z" strokeWidth="1.2" />
            <path d="M352 500 l36 -150" strokeWidth="1" strokeDasharray="4 4" />
            <path d="M560 612 h100 M575 612 v-10 M645 612 v-10" strokeWidth="1.2" />
            <path d="M740 300 h18" strokeWidth="1" strokeDasharray="3 3" />
          </g>
        </svg>
      </div>

      {/* Hidden on phones: there a tap on a room goes straight to its service category. */}
      <div className="card p-7 shadow-[var(--shadow-soft)] max-sm:hidden sm:p-9" aria-live="polite">
        <span className="eyebrow">{t.eyebrow}</span>
        <h3 className="mt-4 text-[34px] leading-tight">{room.name}</h3>
        <p className="mt-3 text-[16.5px] leading-relaxed text-muted">{room.text}</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
          <a href={`${localizePath("/offerte", lang)}?werk=${encodeURIComponent(links[active].work)}`} className="btn-brass">
            {t.quote}<ArrowRight className="size-4" />
          </a>
          <a href={localizePath(`/diensten/categorie/${links[active].slug}`, lang)} className="btn-ghost">{t.see}</a>
        </div>
        <div className="mt-8 flex flex-wrap gap-2 border-t border-line pt-6">
          {(Object.keys(t.list) as RoomKey[]).map((k) => (
            <button key={k} type="button" aria-pressed={k === active} onClick={() => setActive(k)} className="chip !py-1.5 text-[13px]">
              {t.list[k].name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
