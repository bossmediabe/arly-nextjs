import Image from "next/image";
import { getHomeContent } from "@/content";
import { Contact } from "@/components/sections/Contact";
import { Reveal } from "@/components/Reveal";

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const content = getHomeContent(locale);
  const { ourWork, contact } = content;

  return (
    <>
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-10 py-16 sm:py-24 flex flex-col gap-5">
          <span className="inline-flex self-start rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold">
            {ourWork.badge}
          </span>
          <h1 className="text-3xl sm:text-5xl font-semibold text-balance max-w-2xl">
            {ourWork.title}
          </h1>
          <p className="text-text-light max-w-xl text-base sm:text-lg">{ourWork.description}</p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-10 py-16 sm:py-24 flex flex-col gap-16">
          {ourWork.projects.map((project, i) => (
            <Reveal
              as="article"
              key={project.title}
              className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
                i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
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
                <div className="flex items-center gap-2 text-xs text-ink-mid">
                  <span className="rounded-full bg-bg-mid px-3 py-1">{project.category}</span>
                  <span className="rounded-full bg-bg-mid px-3 py-1">{project.duration}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-semibold text-ink">{project.title}</h2>
                <p className="text-ink-mid leading-relaxed">{project.description}</p>
                <blockquote className="border-l-2 border-accent pl-4 text-sm text-ink-mid italic mt-2">
                  “{project.testimonial}”
                  <footer className="not-italic font-semibold text-ink mt-2">
                    {project.author}
                  </footer>
                </blockquote>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Contact content={contact} />
    </>
  );
}
