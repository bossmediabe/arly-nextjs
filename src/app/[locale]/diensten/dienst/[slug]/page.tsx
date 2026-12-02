import { notFound } from "next/navigation";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getDienstenContent, getHomeContent } from "@/content";
import { RichText } from "@/components/RichText";
import { Contact } from "@/components/sections/Contact";
import { Reveal } from "@/components/Reveal";

export default async function DienstPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const { categories, services, dienstenUi } = getDienstenContent(locale);
  const contact = getHomeContent(locale).contact;

  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const category = categories.find((c) => c.slug === service.categorySlug);
  const related = services
    .filter((s) => s.categorySlug === service.categorySlug && s.id !== service.id)
    .slice(0, 3);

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
            {category && (
              <>
                <span>/</span>
                <Link
                  href={`/diensten/categorie/${category.slug}`}
                  className="hover:text-white transition-colors"
                >
                  {category.title}
                </Link>
              </>
            )}
            <span>/</span>
            <span className="text-white">{service.title}</span>
          </nav>
          <h1 className="text-2xl sm:text-4xl font-semibold text-balance max-w-2xl">
            {service.title}
          </h1>
          <p className="text-text-light max-w-xl text-base sm:text-lg">
            {service.shortDescription}
          </p>
          <a
            href="https://wa.me/32456970448"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full bg-[#128C7E] hover:bg-accent-hover transition-colors text-white text-sm font-semibold px-5 py-3 min-h-[44px] mt-2"
          >
            <MessageCircle size={16} />
            {dienstenUi.requestQuote}
          </a>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-10 py-16 sm:py-24 grid lg:grid-cols-[1fr_320px] gap-16">
          <Reveal>
            <RichText paragraphs={service.body} className="flex flex-col gap-5 max-w-2xl" />
          </Reveal>

          <div className="flex flex-col gap-6">
            {category && (
              <Link
                href={`/diensten/categorie/${category.slug}`}
                className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-ink-mid hover:text-ink transition-colors"
              >
                {dienstenUi.backToCategory} {category.title}
              </Link>
            )}

            {related.length > 0 && (
              <div className="flex flex-col gap-3 rounded-2xl bg-bg-light border border-border-light p-6">
                <h3 className="text-sm font-semibold text-ink-mid">{dienstenUi.relatedServices}</h3>
                <ul className="flex flex-col gap-3">
                  {related.map((r) => (
                    <li key={r.id}>
                      <Link
                        href={`/diensten/dienst/${r.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent transition-colors"
                      >
                        <ArrowRight size={14} className="shrink-0" />
                        {r.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      <Contact content={contact} />
    </>
  );
}

export async function generateStaticParams() {
  const { services } = getDienstenContent("nl");
  return services.map((s) => ({ slug: s.slug }));
}
