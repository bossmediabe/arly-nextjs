import { notFound } from "next/navigation";
import { Home } from "lucide-react";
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
            <Link href="/" aria-label={dienstenUi.home} className="hover:text-white transition-colors">
              <Home size={14} />
            </Link>
            <span>/</span>
            <Link href="/diensten" className="hover:text-white transition-colors">
              {dienstenUi.servicesCrumb}
            </Link>
            <span>/</span>
            <span className="text-white">{category.title}</span>
          </nav>
          <h1 className="text-2xl sm:text-4xl font-semibold text-balance">{category.title}</h1>
          <p className="text-text-light max-w-xl text-base sm:text-lg">{category.intro}</p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-10 py-16 sm:py-24 flex flex-col gap-8">
          <Link
            href="/diensten"
            className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-ink-mid hover:text-ink transition-colors"
          >
            ← {dienstenUi.backToServices}
          </Link>

          {/* Flat alternating light/dark cards, not a uniform grid — matching the original. */}
          <div className="grid sm:grid-cols-2 gap-5">
            {catServices.map((service, i) => {
              const dark = i % 2 === 1;
              return (
                <Reveal key={service.id} delay={(i % 4) * 70}>
                  <Link
                    href={`/diensten/dienst/${service.slug}`}
                    className={`flex flex-col gap-3 rounded-2xl p-6 sm:p-8 h-full transition-opacity hover:opacity-90 ${
                      dark ? "bg-ink text-white" : "bg-bg-light text-ink"
                    }`}
                  >
                    <h3 className="font-semibold text-lg leading-snug">{service.title}</h3>
                    <p
                      className={`text-sm leading-relaxed ${dark ? "text-text-light" : "text-ink-mid"}`}
                    >
                      {service.shortDescription}
                    </p>
                  </Link>
                </Reveal>
              );
            })}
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
