import { Link } from "@/i18n/navigation";
import type { HomeContent } from "@/content/types";

export function Faq({ content }: { content: HomeContent["faq"] }) {
  return (
    <section id="faq" className="bg-white">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10 py-16 sm:py-24 grid lg:grid-cols-[320px_1fr] gap-10 lg:gap-16">
        <div className="flex flex-col gap-4">
          <span className="inline-flex self-start rounded-full bg-bg-mid px-4 py-1.5 text-xs font-semibold text-ink-mid">
            {content.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-ink text-balance">
            {content.title}
          </h2>
          <p className="text-ink-mid">{content.description}</p>
          <Link
            href="/#contact"
            className="self-start rounded-full bg-ink text-white text-sm font-semibold px-6 py-3 min-h-[44px] inline-flex items-center mt-2"
          >
            {content.cta}
          </Link>
        </div>

        {/* Native <details>: accessible, no JS needed, generous tap target on the whole row */}
        <div className="flex flex-col divide-y divide-border-light">
          {content.items.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none min-h-[44px] font-semibold text-ink">
                <span>{item.q}</span>
                <span className="shrink-0 text-xl leading-none transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm text-ink-mid leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
