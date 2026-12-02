import { MessageCircle } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import type { HomeContent } from "@/content/types";
import { Gallery } from "./Gallery";

export function About({ content }: { content: HomeContent["about"] }) {
  return (
    <section id="about" className="bg-white">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10 py-16 sm:py-24 flex flex-col gap-16">
        {/* Title | Content — real two-column flex that only wraps when it truly can't fit,
            never snaps to a fixed breakpoint like the old site did. */}
        <Reveal as="div" className="flex flex-wrap gap-10 lg:gap-16">
          <div className="flex-1 min-w-[280px] basis-[320px] flex flex-col gap-5">
            <span className="inline-flex self-start rounded-full bg-bg-mid px-4 py-1.5 text-xs font-semibold text-ink-mid">
              {content.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-ink text-balance">
              {content.title}
            </h2>
            <div className="flex flex-wrap gap-6 mt-2">
              <div className="flex flex-col gap-2 items-start">
                <span className="text-xs text-ink-mid">{content.ctaQuestionLabel}</span>
                <a
                  href="https://wa.me/32456970448"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#128C7E] hover:bg-accent-hover transition-colors text-white text-sm font-semibold px-5 py-3 min-h-[44px]"
                >
                  <MessageCircle size={16} />
                  {content.ctaWhatsapp}
                </a>
              </div>
              <div className="flex flex-col gap-2 items-start">
                <span className="text-xs text-ink-mid">{content.ctaGeneralLabel}</span>
                <a
                  href="#contact"
                  className="inline-flex items-center rounded-full border border-border-mid hover:border-ink-mid transition-colors text-sm font-semibold px-5 py-3 min-h-[44px]"
                >
                  {content.ctaContact}
                </a>
              </div>
            </div>
          </div>

          <div className="flex-[1.6] min-w-[280px] basis-[500px] flex items-center">
            <p className="text-ink-mid text-base sm:text-lg leading-relaxed">
              {content.paragraph}
            </p>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <Gallery />
        </Reveal>
      </div>
    </section>
  );
}
