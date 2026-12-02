import { useTranslations, useLocale } from "next-intl";
import { InstagramIcon, YoutubeIcon } from "./icons/SocialIcons";
import { Logo } from "./Logo";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const QUICK_LINKS_LEFT = [
  { key: "about", href: "/#about" },
  { key: "ourWork", href: "/#our-work" },
  { key: "services", href: "/#services" },
] as const;

const QUICK_LINKS_RIGHT = [
  { key: "testimonials", href: "/#testimonials" },
  { key: "faq", href: "/#faq" },
  { key: "contact", href: "/#contact" },
] as const;

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const locale = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10 pt-14 pb-10">
        {/* 3 real columns: Logo | Contact+Social | Links+Language — flex-wraps on narrow screens instead of overlapping */}
        <div className="flex flex-wrap gap-x-10 gap-y-12 justify-between">
          {/* Column 1: Logo */}
          <div className="min-w-[220px]">
            <Logo dark />
          </div>

          {/* Column 2: Contact + Social */}
          <div className="flex flex-col gap-7 w-[280px]">
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between gap-4">
                <span className="font-semibold">{t("email")}</span>
                <a
                  href="mailto:info@arlyconstruct.be"
                  className="text-text-light hover:text-white transition-colors"
                >
                  info@arlyconstruct.be
                </a>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-semibold">{t("phone")}</span>
                <a
                  href="tel:+32465777481"
                  className="text-text-light hover:text-white transition-colors"
                >
                  +32 465 77 74 81
                </a>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-semibold">{t("followUs")}</span>
              <div className="flex items-center gap-4">
                <a
                  href="https://www.instagram.com/arly_construct/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 hover:border-white/40 transition-colors"
                >
                  <InstagramIcon size={18} />
                </a>
                <a
                  href="https://www.youtube.com/watch?v=mGqWlRorv34"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink"
                >
                  <YoutubeIcon size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Column 3: Quick links + Language, Language sits BELOW quick links */}
          <div className="flex flex-col gap-6 min-w-[260px]">
            <div>
              <h4 className="font-semibold mb-5">{t("quickLinks")}</h4>
              <div className="flex gap-16">
                <ul className="flex flex-col gap-3">
                  {QUICK_LINKS_LEFT.map((item) => (
                    <li key={item.key}>
                      <Link
                        href={item.href}
                        className="text-text-light hover:text-white transition-colors"
                      >
                        {tNav(item.key)}
                      </Link>
                    </li>
                  ))}
                </ul>
                <ul className="flex flex-col gap-3">
                  {QUICK_LINKS_RIGHT.map((item) => (
                    <li key={item.key}>
                      <Link
                        href={item.href}
                        className="text-text-light hover:text-white transition-colors"
                      >
                        {tNav(item.key)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3">{t("language")}</h4>
              <div className="flex items-center gap-2 text-sm">
                {routing.locales.map((loc, i) => (
                  <span key={loc} className="flex items-center">
                    {i > 0 && <span className="mx-1.5 text-white/30">|</span>}
                    <Link
                      href="/"
                      locale={loc}
                      className={
                        loc === locale
                          ? "text-white font-semibold min-h-[32px] inline-flex items-center px-1"
                          : "text-white/60 hover:text-white min-h-[32px] inline-flex items-center px-1"
                      }
                    >
                      {loc}
                    </Link>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border-dark flex flex-col sm:flex-row gap-3 justify-between text-sm text-text-light">
          <span>{t("copyright", { year })}</span>
          <span>{t("credit")}</span>
        </div>
      </div>
    </footer>
  );
}
