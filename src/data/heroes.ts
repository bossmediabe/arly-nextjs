/** Background photos for sub-page intros. All are ARLY's own project photos (from v2) or the brand intro image. */
/** soft: the photo is already dark (e.g. a designed banner), so it only gets a light veil behind the text. */
export interface HeroImage {
  src: string;
  pos?: string;
  overlay?: "soft";
  /** Photos shown side by side as slanted strips (a collage of our own work), sharp at any width. */
  strips?: string[];
}

const img = (src: string, pos = "center"): HeroImage => ({ src, pos });

/** Per-category photos: not shown at the moment (category pages use pageHero.services), kept for reuse. */
export const categoryHero: Record<string, HeroImage> = {
  "algemene-bouw-en-totaalrenovatie": img("/images/projects/woonkamer-na.webp"),
  "ruwbouw-en-structurele-werken": img("/images/gallery/ruwbouw.webp"),
  "dak-gevel-en-isolatiewerken": img("/images/services/dakrenovatie.webp"),
  binnenafwerking: img("/images/gallery/gang-renovatie.webp"),
  "elektriciteit-verlichting-en-zonne-energie": img("/images/services/zonnepanelen-en-omvormers.webp"),
  "sanitair-verwarming-warmtepompen-en-ventilatie": img("/images/services/warmtepompen.webp"),
  "badkamer-en-keukenrenovatie": img("/images/work/badkamerrenovatie.webp"),
  "buitenwerken-en-afwatering": img("/images/work/tuinpad.webp"),
  projectcoordinatie: img("/images/services/coordinatie-van-vakmensen.webp"),
};

export const toolHero: Record<string, HeroImage> = {
  ontwerpstudio: img("/images/tools/ontwerpstudio-hero.webp"),
  kostencalculator: img("/images/gallery/afbraak.webp"),
  "voor-na": img("/images/projects/keuken-na.webp"),
  renovatiecheck: img("/images/gallery/gang-renovatie.webp"),
  "keuken-badkamer-studio": img("/images/projects/keuken-na.webp", "center 60%"),
  "kleur-materiaal": img("/images/work/moderne-woonkamer.webp"),
  "energie-premies": img("/images/gallery/vloerverwarming.webp"),
  "woningwaarde-planning": img("/images/gallery/tuin-luchtfoto.webp"),
  "mijn-project": img("/images/gallery/ruwbouw.webp"),
  renovatiecoach: img("/images/hero/sfeer-woonkamer.webp"),
};

/** Slanted collage of our own work: the projects intro, also used on /diensten and every page under it. */
const workCollage: HeroImage = {
  src: "/images/hero/sfeer-woonkamer.webp",
  strips: [
    "/images/hero/sfeer-woonkamer.webp",
    "/images/gallery/ruwbouw.webp",
    "/images/gallery/vloerverwarming.webp",
    "/images/projects/badkamer-na.webp",
    "/images/projects/trap-na.webp",
    "/images/gallery/afbraak.webp",
    "/images/work/tuinpad.webp",
    "/images/projects/keuken-na.webp",
    "/images/work/moderne-woonkamer.webp",
  ],
};

export const pageHero = {
  services: workCollage,
  projects: workCollage,
  contact: img("/images/hero/sfeer-woonkamer.webp", "center 40%"),
  tools: img("/images/work/moderne-woonkamer.webp"),
  quote: img("/images/projects/woonkamer-na.webp"),
};

/** Generated service photos live in /images/services/<slug>.webp; these services use one of our own project photos instead. */
const ownPhoto: Record<string, HeroImage> = {
  "totaalrenovatie-van-woningen": img("/images/projects/woonkamer-na.webp"),
  "gedeeltelijke-renovaties": img("/images/projects/keuken-na.webp"),
  "verbouwingen-en-herindeling": img("/images/gallery/gang-renovatie.webp"),
  "afbraak-en-voorbereidende-werken": img("/images/gallery/afbraak.webp"),
  metselwerken: img("/images/gallery/ruwbouw.webp"),
  "vloer-en-betonwerken": img("/images/gallery/vloerverwarming.webp"),
  "binnen-en-buitenverlichting": img("/images/hero/sfeer-woonkamer.webp"),
  "vloerverwarming-en-radiatoren": img("/images/gallery/vloerverwarming.webp"),
  "badkamer-volledig-renoveren": img("/images/projects/badkamer-na.webp", "center 55%"),
  "sanitair-en-badkamerinstallaties": img("/images/work/badkamerrenovatie.webp"),
  "inloopdouches-en-baden": img("/images/projects/badkamer-na.webp", "center 40%"),
  "tegelwerken-in-badkamer-en-keuken": img("/images/work/badkamerrenovatie.webp", "center 70%"),
  "keukenrenovatie-en-nieuwe-indeling": img("/images/projects/keuken-na.webp"),
  "terrassen-en-verhardingen": img("/images/gallery/tuin-luchtfoto.webp"),
  "opritten-en-tuinpaden": img("/images/work/tuinpad.webp"),
  "buitenmuren-en-gevelafwerking": img("/images/hero/sfeer-woonkamer.webp"),
  "renovatie-van-buitenruimtes": img("/images/gallery/tuin-luchtfoto.webp", "center 60%"),
};

/** Not shown at the moment (service pages use pageHero.services), kept for reuse.
 * Banner photo for a service page: our own photo when one fits the subject, otherwise its dedicated service photo. */
export const serviceHero = (slug: string): HeroImage => ownPhoto[slug] ?? img(`/images/services/${slug}.webp`);
