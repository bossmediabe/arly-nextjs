"use client";

import { useTranslations } from "next-intl";
import { MessageCircle } from "lucide-react";

export function FloatingWhatsApp() {
  const t = useTranslations("common");

  return (
    <a
      href="https://wa.me/32456970448"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-[70] inline-flex items-center gap-2 rounded-full bg-accent hover:bg-accent-hover transition-colors text-white text-sm font-semibold pl-4 pr-5 py-3 min-h-[44px] shadow-lg shadow-ink/20"
    >
      <MessageCircle size={18} />
      {t("whatsapp")}
    </a>
  );
}
