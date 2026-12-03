"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "@/i18n/navigation";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";

const NAV_KEYS = ["services", "ourWork", "projects", "faq", "about"] as const;
const NAV_HASH: Record<(typeof NAV_KEYS)[number], string> = {
  services: "/#services",
  ourWork: "/#our-work",
  projects: "/projects",
  faq: "/#faq",
  about: "/#about",
};

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Portals need a client-only mount flag — SSR has no `document` to portal into.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);

  // Close the mobile menu on route change, so a stale open menu never blocks taps on the next page.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  const menuPanel = (
    <div
      id="mobile-menu"
      className={`lg:hidden fixed inset-x-0 top-20 bottom-0 z-[60] bg-ink transition-transform duration-200 ease-out ${
        open ? "translate-x-0" : "translate-x-full pointer-events-none"
      }`}
      aria-hidden={!open}
    >
      <nav className="flex flex-col gap-1 px-5 pt-6 pb-4 overflow-y-auto h-full">
        {NAV_KEYS.map((key) => (
          <Link
            key={key}
            href={NAV_HASH[key]}
            onClick={() => setOpen(false)}
            className="rounded-lg px-3 py-4 text-lg text-white active:bg-white/10 min-h-[44px]"
          >
            {t(key)}
          </Link>
        ))}
        <Link
          href="/#contact"
          onClick={() => setOpen(false)}
          className="mt-4 rounded-full bg-accent text-white text-center font-semibold px-6 py-4 min-h-[44px]"
        >
          {t("contact")}
        </Link>
        <div className="mt-6 pt-6 border-t border-border-dark">
          <LanguageSwitcher dark large />
        </div>
      </nav>
    </div>
  );

  return (
    // Not sticky — scrolls away with the page like the original. Solid bg-ink (no
    // blur/opacity) so it merges seamlessly into the dark hero directly below it,
    // which shares the exact same background colour.
    <header className="relative z-50 bg-ink">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10 h-20 flex items-center justify-between gap-4">
        <Logo dark showTagline={false} />

        {/* Desktop nav — plain text links, "Contact" included inline like the others */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_KEYS.map((key) => (
            <Link
              key={key}
              href={NAV_HASH[key]}
              className="text-sm text-text-light hover:text-white transition-colors"
            >
              {t(key)}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="text-sm text-text-light hover:text-white transition-colors"
          >
            {t("contact")}
          </Link>
        </nav>

        <div className="hidden lg:flex items-center">
          <LanguageSwitcher dark />
        </div>

        {/* Mobile hamburger — generous 44px+ tap target, single toggle, no hidden overlap */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full text-white active:bg-white/10"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/*
        Rendered via a portal straight into <body>, deliberately OUTSIDE this header.
        The header uses backdrop-blur, and any ancestor with backdrop-filter/filter/
        transform/perspective becomes the containing block for `position: fixed`
        descendants — so a fixed menu panel nested inside it collapses to the
        header's own (80px) box instead of the viewport. Portal it out so the
        mobile menu's positioning can never be silently broken by header styling
        again, no matter what effects get added to the header later.
      */}
      {mounted && createPortal(menuPanel, document.body)}
    </header>
  );
}
