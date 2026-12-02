import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["nl", "fr", "en"],
  defaultLocale: "nl",
  localePrefix: "as-needed",
  // Matches the original site: "/" is always Dutch, never auto-redirected
  // based on the visitor's browser language.
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];
