import type { HomeContent, DienstenCategory, DienstItem } from "./types";
import nl from "./nl/home";
import fr from "./fr/home";
import en from "./en/home";
import * as dienstenNl from "./nl/diensten";
import * as dienstenFr from "./fr/diensten";
import * as dienstenEn from "./en/diensten";

const home: Record<string, HomeContent> = { nl, fr, en };

export function getHomeContent(locale: string): HomeContent {
  return home[locale] ?? home.nl;
}

interface DienstenContent {
  categories: DienstenCategory[];
  services: DienstItem[];
  dienstenUi: typeof dienstenNl.dienstenUi;
  projectsUi: typeof dienstenNl.projectsUi;
}

const diensten: Record<string, DienstenContent> = {
  nl: dienstenNl,
  fr: dienstenFr,
  en: dienstenEn,
};

export function getDienstenContent(locale: string): DienstenContent {
  return diensten[locale] ?? diensten.nl;
}
