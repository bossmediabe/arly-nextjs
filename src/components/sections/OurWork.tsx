import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import type { HomeContent } from "@/content/types";

export function OurWork({ content }: { content: HomeContent["ourWork"] }) {
  return (
    <section id="our-work" className="bg-white">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10 py-16 sm:py-24">
        <Reveal className="flex flex-col gap-4 max-w-xl mb-12">
          <span className="inline-flex self-start rounded-full bg-bg-mid px-4 py-1.5 text-xs font-semibold text-ink-mid">
            {content.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-ink text-balance">
            {content.title}
          </h2>
          <p className="text-ink-mid">{content.description}</p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8">
          {content.projects.map((project, i) => (
            <Reveal as="article" key={project.title} delay={i * 100} className="flex flex-col gap-4 group">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-bg-mid">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center gap-2 text-xs text-ink-mid">
                <span className="rounded-full bg-bg-mid px-3 py-1">{project.category}</span>
                <span className="rounded-full bg-bg-mid px-3 py-1">{project.duration}</span>
              </div>
              <h3 className="font-semibold text-lg text-ink">{project.title}</h3>
              <p className="text-sm text-ink-mid leading-relaxed">{project.description}</p>
              <blockquote className="border-l-2 border-accent pl-4 text-sm text-ink-mid italic">
                “{project.testimonial}”
                <footer className="not-italic font-semibold text-ink mt-2">
                  {project.author}
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
