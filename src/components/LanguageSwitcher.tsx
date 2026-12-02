"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import clsx from "clsx";
import { useParams } from "next/navigation";

export function LanguageSwitcher({
  dark = false,
  large = false,
}: {
  dark?: boolean;
  large?: boolean;
}) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();

  return (
    <div className={clsx("flex items-center", large ? "gap-3 text-base" : "gap-1.5 text-sm")}>
      {routing.locales.map((loc, i) => (
        <span key={loc} className="flex items-center">
          {i > 0 && (
            <span className={clsx("mx-1.5", dark ? "text-white/30" : "text-ink-mid/40")}>
              |
            </span>
          )}
          <button
            type="button"
            onClick={() =>
              router.replace(
                // @ts-expect-error -- pathname + params are dynamic per route
                { pathname, params },
                { locale: loc }
              )
            }
            className={clsx(
              "min-h-[32px] px-1 transition-colors",
              loc === locale
                ? dark
                  ? "text-white font-semibold"
                  : "text-ink font-semibold"
                : dark
                  ? "text-white/60 hover:text-white"
                  : "text-ink-mid hover:text-ink"
            )}
          >
            {loc}
          </button>
        </span>
      ))}
    </div>
  );
}
