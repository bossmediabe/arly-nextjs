import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getDienstenContent, getHomeContent } from "@/content";
import { Contact } from "@/components/sections/Contact";
import { Reveal } from "@/components/Reveal";

export default async function CategoriePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const { categories, services, dienstenUi } = getDienstenContent(locale);
  const contact = getHomeContent(locale).contact;

  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const catServices = services.filter((s) => s.categorySlug === slug);

  return (
    <>
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-10 py-16 sm:py-24 flex flex-col gap-5">
          <nav className="text-xs text-text-light flex items-center gap-2 flex-wrap">
            <Link href="/" className="hover:text-white transition-colors">
              {dienstenUi.home}
            </Link>
            <span>/</span>
            <Link href="/diensten" className="hover:text-white transition-colors">
              {dienstenUi.servicesCrumb}
            </Link>
            <span>/</span>
            <span className="text-white">{category.title}</span>
          </nav>
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-sm font-semibold shrink-0">
              {category.number}
            </span>
            <h1 className="text-2xl sm:text-4xl font-semibold text-balance">{category.title}</h1>
          </div>
          <p className="text-text-light max-w-xl text-base sm:text-lg">{category.intro}</p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-10 py-16 sm:py-24 flex flex-col gap-8">
          <Link
            href="/diensten"
            className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-ink-mid hover:text-ink transition-colors"
          >
            {dienstenUi.backToServices}
          </Link>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {catServices.map((service, i) => (
              <Reveal key={service.id} delay={(i % 3) * 80}>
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
      </section>

      <Contact content={contact} />
    </>
  );
}

export async function generateStaticParams() {
  const { categories } = getDienstenContent("nl");
  return categories.map((c) => ({ slug: c.slug }));
}
