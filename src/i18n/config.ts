export const LOCALES = ["nl", "fr", "en"] as const;
export type Lang = (typeof LOCALES)[number];
export const DEFAULT_LANG: Lang = "nl";

export const LANG_LABELS: Record<Lang, { short: string; name: string; htmlLang: string; ogLocale: string }> = {
  nl: { short: "NL", name: "Nederlands", htmlLang: "nl-BE", ogLocale: "nl_BE" },
  fr: { short: "FR", name: "Français", htmlLang: "fr-BE", ogLocale: "fr_BE" },
  en: { short: "EN", name: "English", htmlLang: "en", ogLocale: "en_GB" },
};

export function isLang(value: unknown): value is Lang {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/** Dutch has no prefix (/diensten), the others do (/fr/diensten) — same as the v2 site, so old links keep working. */
export function localizePath(path: string, lang: Lang): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (lang === DEFAULT_LANG) return clean;
  return clean === "/" ? `/${lang}` : `/${lang}${clean}`;
}

/** Strip the locale prefix from a pathname: "/fr/diensten" -> "/diensten". */
export function stripLang(pathname: string): string {
  const m = pathname.match(/^\/(fr|en)(\/|$)/);
  if (!m) return pathname || "/";
  const rest = pathname.slice(m[0].length - (m[2] === "/" ? 1 : 0));
  return rest || "/";
}

export function langFromPath(pathname: string): Lang {
  const m = pathname.match(/^\/(fr|en)(\/|$)/);
  return m ? (m[1] as Lang) : DEFAULT_LANG;
}

/** getStaticPaths helper for the prefixed copies of each page. */
export const prefixedLangPaths = () => [{ params: { lang: "fr" } }, { params: { lang: "en" } }];
