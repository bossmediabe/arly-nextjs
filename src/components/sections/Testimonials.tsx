import { Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import type { HomeContent } from "@/content/types";

export function Testimonials({ content }: { content: HomeContent["testimonials"] }) {
  return (
    <section id="testimonials" className="bg-bg-light">
      <div className="mx-auto max-w-[1360px] py-16 sm:py-24">
        <Reveal className="flex flex-col items-center gap-4 text-center px-5 sm:px-10 mb-12">
          <span className="inline-flex self-center rounded-full bg-bg-mid px-4 py-1.5 text-xs font-semibold text-ink-mid">
            {content.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-ink text-balance max-w-2xl">
            {content.title}
          </h2>
          <p className="text-ink-mid max-w-xl">{content.description}</p>
        </Reveal>

        {/* Auto-scrolling marquee, not a manual swipe row — the list is duplicated so the
            doubled-width track can loop seamlessly from 0 to -50%. */}
        <div className="overflow-hidden">
          <div
            className="flex gap-5 w-max animate-marquee px-5 sm:px-10"
            style={{ "--marquee-duration": "40s" } as React.CSSProperties}
          >
            {[...content.items, ...content.items].map((item, i) => (
              <figure
                key={`${item.author}-${i}`}
                className="flex flex-col gap-4 rounded-2xl bg-white border border-border-light p-6 shrink-0 w-[300px] sm:w-[340px]"
              >
                <div className="flex gap-1 text-ink">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} size={16} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <blockquote className="text-sm text-ink-mid leading-relaxed">
                  “{item.quote}”
                </blockquote>
                <figcaption className="font-semibold text-ink text-sm mt-auto">
                  {item.author}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
