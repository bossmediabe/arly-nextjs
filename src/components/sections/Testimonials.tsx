import type { HomeContent } from "@/content/types";

export function Testimonials({ content }: { content: HomeContent["testimonials"] }) {
  return (
    <section id="testimonials" className="bg-bg-light">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10 py-16 sm:py-24">
        <div className="flex flex-col gap-4 max-w-xl mb-12">
          <span className="inline-flex self-start rounded-full bg-bg-mid px-4 py-1.5 text-xs font-semibold text-ink-mid">
            {content.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-ink text-balance">
            {content.title}
          </h2>
          <p className="text-ink-mid">{content.description}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {content.items.map((item) => (
            <figure
              key={item.author}
              className="flex flex-col gap-4 rounded-2xl bg-white border border-border-light p-6"
            >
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
    </section>
  );
}
