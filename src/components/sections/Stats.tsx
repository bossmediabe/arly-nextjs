import { Reveal } from "@/components/Reveal";
import type { HomeContent } from "@/content/types";

export function Stats({ items }: { items: HomeContent["stats"] }) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10 pb-16 sm:pb-24">
        {/* CSS grid with auto-fit + a sane min width: scales smoothly across every screen size
            instead of snapping from 4 columns to 2 at one hard-coded breakpoint. */}
        <div className="grid gap-x-8 gap-y-10 grid-cols-[repeat(auto-fit,minmax(180px,1fr))]">
          {items.map((stat, i) => (
            <Reveal key={stat.title} delay={i * 80} className="flex flex-col gap-2">
              <h3 className="text-lg sm:text-xl font-semibold text-ink text-balance">
                {stat.title}
              </h3>
              <p className="text-sm text-ink-mid leading-relaxed">{stat.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
