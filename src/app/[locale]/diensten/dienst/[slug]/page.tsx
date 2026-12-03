import { notFound } from "next/navigation";
import { Home } from "lucide-react";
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

  return (
    <>
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-10 py-16 sm:py-24 flex flex-col gap-5">
          <nav className="text-xs text-text-light flex items-center gap-2 flex-wrap">
            <Link href="/" aria-label={dienstenUi.home} className="hover:text-white transition-colors">
              <Home size={14} />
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
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-10 py-16 sm:py-24 flex flex-col gap-10">
          <Reveal>
            <RichText paragraphs={service.body} className="flex flex-col gap-5 max-w-2xl" />
          </Reveal>

          <div className="flex items-center justify-between gap-4 border-t border-border-light pt-6">
            {category ? (
              <Link
                href={`/diensten/categorie/${category.slug}`}
                className="text-sm font-semibold text-ink-mid hover:text-ink transition-colors"
              >
                ← {dienstenUi.backToCategory} {category.title}
              </Link>
            ) : (
              <span />
            )}
            <Link
              href="/diensten"
              className="text-sm font-semibold text-ink-mid hover:text-ink transition-colors"
            >
              {dienstenUi.servicesCrumb} →
            </Link>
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
