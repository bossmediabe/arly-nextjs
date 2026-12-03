import { Plus } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/Reveal";
import type { HomeContent } from "@/content/types";

export function Services({ content }: { content: HomeContent["services"] }) {
  return (
    <section id="services" className="bg-bg-light">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10 py-16 sm:py-24 grid lg:grid-cols-[380px_1fr] gap-10 lg:gap-16">
        <Reveal className="flex flex-col gap-4">
          <span className="inline-flex self-start rounded-full bg-bg-mid px-4 py-1.5 text-xs font-semibold text-ink-mid">
            {content.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-ink text-balance">
            {content.title}
          </h2>
          <p className="text-ink-mid">{content.description}</p>
          <div className="flex flex-col gap-3 mt-2 items-start">
            <Link
              href="/diensten"
              className="inline-flex items-center rounded-full bg-ink hover:bg-ink/90 transition-colors text-white text-sm font-semibold px-6 py-3 min-h-[44px]"
            >
              {content.viewAll}
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center rounded-full border border-border-mid hover:border-ink-mid transition-colors text-sm font-semibold px-6 py-3 min-h-[44px]"
            >
              {content.requestQuote}
            </Link>
          </div>
        </Reveal>

        {/* Accordion: each category is collapsed by default (light row, number + title + plus),
            and flips to a dark card with the description and its services as outlined pill tags
            when opened — only the clicked row's content needs rendering, so this stays cheap. */}
        <div className="flex flex-col gap-3">
          {content.categories.map((cat, i) => (
            <Reveal key={cat.number} delay={(i % 4) * 60}>
              <details className="group rounded-2xl bg-white open:bg-ink transition-colors">
                <summary className="flex items-center gap-4 cursor-pointer list-none px-6 py-5 min-h-[44px] font-semibold text-ink group-open:text-white">
                  <span className="text-ink-mid group-open:text-white/60 tabular-nums">
                    {cat.number}
                  </span>
                  <span className="flex-1">{cat.title}</span>
                  <Plus
                    size={20}
                    className="shrink-0 transition-transform group-open:rotate-45"
                  />
                </summary>
                <div className="px-6 pb-6 flex flex-col gap-4">
                  <p className="text-sm text-text-light leading-relaxed">{cat.description}</p>
                  <ul className="flex flex-wrap gap-2">
                    {cat.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-white/20 px-4 py-2 text-sm text-white"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
