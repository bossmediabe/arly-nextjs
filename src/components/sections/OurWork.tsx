import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import type { HomeContent } from "@/content/types";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function OurWork({ content }: { content: HomeContent["ourWork"] }) {
  return (
    <section id="our-work" className="bg-white">
      <Reveal className="mx-auto max-w-[1360px] px-5 sm:px-10 pt-16 sm:pt-24 pb-12 flex flex-col items-center gap-4 text-center">
        <span className="inline-flex self-center rounded-full bg-bg-mid px-4 py-1.5 text-xs font-semibold text-ink-mid">
          {content.badge}
        </span>
        <h2 className="text-3xl sm:text-4xl font-semibold text-ink text-balance max-w-2xl">
          {content.title}
        </h2>
        <p className="text-ink-mid max-w-xl">{content.description}</p>
      </Reveal>

      {content.projects.map((project, i) => {
        const dark = i % 2 === 1;
        return (
          <div key={project.title} className={dark ? "bg-ink text-white" : "bg-bg-light"}>
            <Reveal className="mx-auto max-w-[1360px] px-5 sm:px-10 py-16 sm:py-20 grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-bg-mid group">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col gap-4">
                <h3 className={`text-2xl sm:text-3xl font-semibold ${dark ? "text-white" : "text-ink"}`}>
                  {project.title}
                </h3>
                <p className={dark ? "text-text-light leading-relaxed" : "text-ink-mid leading-relaxed"}>
                  {project.description}
                </p>
                <div className="flex items-center gap-2 text-xs">
                  <span
                    className={
                      dark
                        ? "rounded-full border border-white/25 px-3 py-1.5"
                        : "rounded-full bg-ink text-white px-3 py-1.5"
                    }
                  >
                    {project.category}
                  </span>
                  <span
                    className={
                      dark
                        ? "rounded-full border border-white/25 px-3 py-1.5"
                        : "rounded-full bg-ink text-white px-3 py-1.5"
                    }
                  >
                    {project.duration}
                  </span>
                </div>

                <blockquote className="flex flex-col gap-3 mt-2">
                  <p className={dark ? "text-text-light leading-relaxed" : "text-ink-mid leading-relaxed"}>
                    <span className="text-2xl text-accent leading-none align-top mr-1">“</span>
                    {project.testimonial}
                  </p>
                  <footer className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                        dark ? "bg-white/10 text-white" : "bg-bg-mid text-ink-mid"
                      }`}
                    >
                      {initials(project.author)}
                    </span>
                    <span className="font-semibold text-sm not-italic">{project.author}</span>
                  </footer>
                </blockquote>
              </div>
            </Reveal>
          </div>
        );
      })}
    </section>
  );
}
