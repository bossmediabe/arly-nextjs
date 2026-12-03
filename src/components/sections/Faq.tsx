import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/Reveal";
import type { HomeContent } from "@/content/types";

export function Faq({ content }: { content: HomeContent["faq"] }) {
  return (
    <section id="faq" className="bg-white">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10 py-16 sm:py-24 grid lg:grid-cols-[340px_1fr] gap-10 lg:gap-16">
        <Reveal className="flex flex-col gap-4">
          <span className="inline-flex self-start rounded-full bg-bg-mid px-4 py-1.5 text-xs font-semibold text-ink-mid">
            {content.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-ink text-balance">
            {content.title}
          </h2>
          <p className="text-ink-mid">{content.description}</p>
          <Link
            href="/#contact"
            className="group self-start inline-flex items-center gap-3 rounded-full bg-bg-mid hover:bg-bg-mid/70 transition-colors pl-6 pr-1.5 py-1.5 min-h-[44px] mt-2"
          >
            <span className="font-medium text-sm text-ink">{content.cta}</span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-white shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight size={16} />
            </span>
          </Link>
        </Reveal>

        {/* Two independent columns (not a CSS grid) so one item expanding taller
            never pushes its row-neighbour in the other column down too. */}
        <div className="grid sm:grid-cols-2 gap-4 items-start">
          {[0, 1].map((col) => (
            <Reveal key={col} delay={100 + col * 60} className="flex flex-col gap-4">
              {content.items
                .filter((_, i) => i % 2 === col)
                .map((item) => (
                  <details
                    key={item.q}
                    className="group rounded-2xl border border-border-light bg-white px-5 py-4 open:border-ink-mid"
                  >
                    <summary className="flex items-center justify-between gap-4 cursor-pointer list-none min-h-[44px] font-semibold text-ink">
                      <span>{item.q}</span>
                      <span className="shrink-0 text-xl leading-none transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-sm text-ink-mid leading-relaxed">{item.a}</p>
                  </details>
                ))}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
