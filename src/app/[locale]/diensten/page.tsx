import { Home } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getDienstenContent, getHomeContent } from "@/content";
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
            <Link href="/" aria-label={dienstenUi.home} className="hover:text-white transition-colors">
              <Home size={14} />
            </Link>
            <span>/</span>
            <span className="text-white">{dienstenUi.servicesCrumb}</span>
          </nav>
          <h1 className="text-3xl sm:text-5xl font-semibold text-balance max-w-2xl">
            {dienstenUi.pageTitle}
          </h1>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-10 py-16 sm:py-24 flex flex-col gap-10">
          <p className="text-ink-mid max-w-2xl">{dienstenUi.pageIntro}</p>

          {categories.map((cat, ci) => {
            const catServices = services.filter((s) => s.categorySlug === cat.slug);
            return (
              <Reveal
                key={cat.id}
                delay={(ci % 3) * 80}
                className="flex flex-col gap-5 rounded-2xl bg-bg-light p-6 sm:p-8"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <span className="text-ink-mid tabular-nums">{cat.number}</span>
                    <h2 className="text-xl font-semibold text-ink">{cat.title}</h2>
                  </div>
                  <p className="text-ink-mid leading-relaxed">{cat.intro}</p>
                </div>

                <div className="flex flex-wrap gap-3">
                  {catServices.map((service) => (
                    <Link
                      key={service.id}
                      href={`/diensten/dienst/${service.slug}`}
                      className="rounded-full bg-white border border-border-mid hover:border-ink-mid hover:bg-bg-mid transition-colors px-4 py-2.5 text-sm text-ink min-h-[44px] inline-flex items-center"
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <Contact content={contact} />
    </>
  );
}
