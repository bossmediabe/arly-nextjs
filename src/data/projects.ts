/** Before/after photo pairs from the v2 site (public/images/projects). Labels come from projectsUi.labels. */
const KEYS = ["woonkamer", "keuken", "badkamer", "trap"] as const;
/** Width / height of each "after" photo, so the slider frame shows the finished room uncropped. */
const AFTER_RATIO: Record<(typeof KEYS)[number], number> = { woonkamer: 1536 / 1024, keuken: 1448 / 1086, badkamer: 1122 / 1402, trap: 1122 / 1402 };

export function beforeAfterPairs(labels: string[]) {
  return KEYS.map((k, i) => ({
    key: k,
    label: labels[i] ?? k,
    before: `/images/projects/${k}-voor.webp`,
    after: `/images/projects/${k}-na.webp`,
    ratio: AFTER_RATIO[k],
  }));
}

/** Groups pairs into rows of two; each item grows by its ratio so a row shares one height without cropping. */
export function pairRows<T>(items: T[], size = 2): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += size) rows.push(items.slice(i, i + size));
  return rows;
}

export const galleryImages = [
  "/images/gallery/vloerverwarming.webp",
  "/images/gallery/ruwbouw.webp",
  "/images/gallery/gang-renovatie.webp",
  "/images/gallery/tuin-luchtfoto.webp",
  "/images/gallery/afbraak.webp",
];
