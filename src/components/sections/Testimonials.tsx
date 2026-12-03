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

        {/* Horizontal scroll row, matching the original's card carousel rather than a wrapping grid */}
        <div className="flex gap-5 overflow-x-auto px-5 sm:px-10 pb-2 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {content.items.map((item, i) => (
            <Reveal
              as="figure"
              key={item.author}
              delay={(i % 4) * 60}
              className="flex flex-col gap-4 rounded-2xl bg-white border border-border-light p-6 shrink-0 w-[300px] sm:w-[340px] snap-start transition-shadow hover:shadow-lg hover:shadow-ink/5"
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
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
