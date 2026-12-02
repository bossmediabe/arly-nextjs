import { Check } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/Reveal";
import type { HomeContent } from "@/content/types";

export function Services({ content }: { content: HomeContent["services"] }) {
  return (
    <section id="services" className="bg-bg-light">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10 py-16 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div className="flex flex-col gap-4 max-w-xl">
            <span className="inline-flex self-start rounded-full bg-bg-mid px-4 py-1.5 text-xs font-semibold text-ink-mid">
              {content.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-ink text-balance">
              {content.title}
            </h2>
            <p className="text-ink-mid">{content.description}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/diensten"
              className="inline-flex items-center rounded-full border border-border-mid hover:border-ink-mid transition-colors text-sm font-semibold px-5 py-3 min-h-[44px]"
            >
              {content.viewAll}
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center rounded-full bg-ink text-white text-sm font-semibold px-5 py-3 min-h-[44px]"
            >
              {content.requestQuote}
            </Link>
          </div>
        </div>

        {/* No accordion: every category's details are always shown, per the earlier decision
            to remove the collapse/expand behaviour entirely. Uniform card background — no zebra striping. */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {content.categories.map((cat, i) => (
            <Reveal
              key={cat.number}
              delay={(i % 3) * 80}
              className="flex flex-col gap-4 rounded-2xl bg-white border border-border-light p-6 transition-shadow hover:shadow-lg hover:shadow-ink/5 hover:border-border-mid"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink text-white text-sm font-semibold shrink-0">
                  {cat.number}
                </span>
                <h3 className="font-semibold text-ink leading-snug">{cat.title}</h3>
              </div>
              <p className="text-sm text-ink-mid leading-relaxed">{cat.description}</p>
              <ul className="flex flex-col gap-2 mt-1">
                {cat.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-ink-mid">
                    <Check size={16} className="text-accent shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
