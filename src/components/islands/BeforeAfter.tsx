import { useCallback, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

interface Props {
  before: string;
  after: string;
  beforeLabel: string;
  afterLabel: string;
  alt?: string;
  className?: string;
  /** Fixed frame, e.g. "aspect-[4/3]". Leave out to follow the after photo's own proportions (never cropped). */
  aspect?: string;
  /** Known width/height of the after photo (avoids a layout shift before it loads). */
  ratio?: number;
  /** Auto frames only: tallest the frame may get (CSS length). The width shrinks to keep the photo whole. */
  maxHeight?: string;
}

const noPointer = typeof window !== "undefined" && !("PointerEvent" in window);

/** Draggable before/after comparison (pointer + keyboard accessible). */
export default function BeforeAfter({ before, after, beforeLabel, afterLabel, alt = "", className = "", aspect, ratio, maxHeight = "82vh" }: Props) {
  const [pos, setPos] = useState(50);
  const [natural, setNatural] = useState<number | undefined>(ratio);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const move = useCallback((clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  }, []);

  return (
    <div
      ref={box}
      className={`relative select-none overflow-hidden rounded-[var(--radius-card)] bg-sand ${aspect ?? ""} ${className}`}
      // Auto frames never grow taller than maxHeight (default ~82% of the screen): width shrinks with the ratio instead of cropping.
      // vh rather than svh: phones without svh support would drop the whole rule.
      style={{ touchAction: "pan-y", ...(aspect ? {} : { maxWidth: `calc(${maxHeight} * ${natural ?? 4 / 5})`, marginLeft: "auto", marginRight: "auto" }) }}
      onPointerDown={(e) => { if (e.button > 0) return; dragging.current = true; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); move(e.clientX); }}
      onPointerMove={(e) => dragging.current && move(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
      // Fallback for phones without Pointer Events (older iOS): plain touch events.
      onTouchStart={noPointer ? (e) => move(e.touches[0].clientX) : undefined}
      onTouchMove={noPointer ? (e) => move(e.touches[0].clientX) : undefined}
    >
      {/* Height comes from a padding spacer, not aspect-ratio: older phones without aspect-ratio support would otherwise get a 0px tall frame. */}
      {!aspect && <div aria-hidden="true" style={{ paddingTop: `${100 / (natural ?? 4 / 5)}%` }} />}
      <img
        src={after}
        alt={alt ? `${alt} — ${afterLabel}` : afterLabel}
        className="absolute inset-0 size-full object-cover"
        loading="lazy"
        draggable={false}
        onLoad={(e) => !aspect && setNatural(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)}
      />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={before} alt={alt ? `${alt} — ${beforeLabel}` : beforeLabel} className="absolute inset-0 size-full object-cover" loading="lazy" draggable={false} />
      </div>
      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur">{beforeLabel}</span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-brass px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white">{afterLabel}</span>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgb(0_0_0/0.35)]" style={{ left: `${pos}%` }} />
      <button
        type="button"
        role="slider"
        aria-label={`${beforeLabel} / ${afterLabel}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5));
          if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5));
        }}
        className="absolute top-1/2 inline-flex size-12 touch-none -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full bg-white text-ink shadow-[var(--shadow-lift)]"
        style={{ left: `${pos}%` }}
      >
        <MoveHorizontal className="size-5" />
      </button>
    </div>
  );
}
