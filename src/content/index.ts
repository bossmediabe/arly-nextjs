import type { HomeContent } from "./types";
import nl from "./nl/home";
import fr from "./fr/home";
import en from "./en/home";

const home: Record<string, HomeContent> = { nl, fr, en };

export function getHomeContent(locale: string): HomeContent {
  return home[locale] ?? home.nl;
}
