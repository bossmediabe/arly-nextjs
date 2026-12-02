import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getDienstenContent } from "@/content";
import { getHomeContent } from "@/content";
import { Contact } from "@/components/sections/Contact";
import { Reveal } from "@/components/Reveal";

export default async function DienstenPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const { categories, services, dienstenUi } = getDienstenContent(locale);
  const contact = getHomeContent(locale).contact;

  return (
    <>
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-10 py-16 sm:py-24 flex flex-col gap-5">
          <nav className="text-xs text-text-light flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">
              {dienstenUi.home}
            </Link>
            <span>/</span>
            <span className="text-white">{dienstenUi.servicesCrumb}</span>
          </nav>
          <h1 className="text-3xl sm:text-5xl font-semibold text-balance max-w-2xl">
            {dienstenUi.pageTitle}
          </h1>
          <p className="text-text-light max-w-xl text-base sm:text-lg">{dienstenUi.pageIntro}</p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-10 py-16 sm:py-24 flex flex-col gap-16">
          {categories.map((cat) => {
            const catServices = services.filter((s) => s.categorySlug === cat.slug);
            return (
              <div key={cat.id} className="flex flex-col gap-6">
                <Reveal className="flex flex-col gap-3 max-w-2xl">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink text-white text-sm font-semibold shrink-0">
                      {cat.number}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-semibold text-ink">{cat.title}</h2>
                  </div>
                  <p className="text-ink-mid leading-relaxed">{cat.intro}</p>
                  <Link
                    href={`/diensten/categorie/${cat.slug}`}
                    className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-accent hover:text-accent-hover transition-colors mt-1"
                  >
                    {dienstenUi.viewCategory}
                    <ArrowRight size={14} />
                  </Link>
                </Reveal>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {catServices.map((service, i) => (
                    <Reveal key={service.id} delay={(i % 3) * 80} as="div">
                      <Link
                        href={`/diensten/dienst/${service.slug}`}
                        className="flex flex-col gap-3 rounded-2xl bg-bg-light border border-border-light p-6 h-full hover:border-ink-mid hover:-translate-y-0.5 hover:shadow-lg hover:shadow-ink/5 transition-all"
                      >
                        <h3 className="font-semibold text-ink leading-snug">{service.title}</h3>
                        <p className="text-sm text-ink-mid leading-relaxed line-clamp-3">
                          {service.shortDescription}
                        </p>
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent mt-1">
                          {dienstenUi.viewDetails}
                          <ArrowRight size={14} />
                        </span>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <Contact content={contact} />
    </>
  );
}
