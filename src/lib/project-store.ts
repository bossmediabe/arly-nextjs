/**
 * "Mijn project" (tool 9): one project file in localStorage that every tool can add to.
 * Client-side only. Images are stored as downscaled JPEG data URLs to stay well under the ~5 MB quota.
 */
export type ProjectEntryKind = "calculator" | "check" | "design" | "studio" | "material" | "energy" | "value" | "note";

export interface ProjectEntry {
  id: string;
  kind: ProjectEntryKind;
  room?: string;
  title: string;
  /** Human-readable lines, already in the visitor's language. */
  lines: string[];
  /** Optional images (data URLs): [before, after] for designs. */
  images?: string[];
  createdAt: number;
}

export interface ProjectFile {
  name: string;
  area?: number;
  entries: ProjectEntry[];
  updatedAt: number;
}

const KEY = "arly-project-v1";
const EVENT = "arly-project-change";

export function loadProject(): ProjectFile {
  if (typeof localStorage === "undefined") return { name: "", entries: [], updatedAt: 0 };
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as ProjectFile;
  } catch {
    /* corrupted or blocked storage: start fresh */
  }
  return { name: "", entries: [], updatedAt: 0 };
}

export function saveProject(p: ProjectFile) {
  p.updatedAt = Date.now();
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    // Quota exceeded: drop images from the oldest designs and retry once.
    const slim = { ...p, entries: p.entries.map((e, i) => (i < p.entries.length - 2 ? { ...e, images: undefined } : e)) };
    localStorage.setItem(KEY, JSON.stringify(slim));
  }
  window.dispatchEvent(new CustomEvent(EVENT));
}

export function addEntry(entry: Omit<ProjectEntry, "id" | "createdAt">) {
  const p = loadProject();
  p.entries.push({ ...entry, id: Math.random().toString(36).slice(2, 10), createdAt: Date.now() });
  saveProject(p);
}

export function removeEntry(id: string) {
  const p = loadProject();
  p.entries = p.entries.filter((e) => e.id !== id);
  saveProject(p);
}

export function onProjectChange(cb: () => void) {
  const handler = () => cb();
  window.addEventListener(EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

/** Plain-text version for emails and the quote form. */
export function projectToText(p: ProjectFile): string {
  const out = [`Project: ${p.name || "—"}${p.area ? ` (${p.area} m²)` : ""}`];
  for (const e of p.entries) {
    out.push("", `■ ${e.title}${e.room ? ` — ${e.room}` : ""}`);
    for (const l of e.lines) out.push(`  • ${l}`);
  }
  return out.join("\n");
}

/** Downscale an image file/data URL to a JPEG data URL (max side `max`). */
export async function downscale(src: Blob | string, max = 720, quality = 0.78): Promise<string> {
  const url = typeof src === "string" ? src : URL.createObjectURL(src);
  try {
    const img = await new Promise<HTMLImageElement>((res, rej) => {
      const i = new Image();
      i.onload = () => res(i);
      i.onerror = rej;
      i.src = url;
    });
    const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement("canvas");
    c.width = Math.round(img.naturalWidth * scale);
    c.height = Math.round(img.naturalHeight * scale);
    c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", quality);
  } finally {
    if (typeof src !== "string") URL.revokeObjectURL(url);
  }
}

export const euro = (n: number, lang: string) =>
  new Intl.NumberFormat(lang === "en" ? "en-IE" : `${lang}-BE`, { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
