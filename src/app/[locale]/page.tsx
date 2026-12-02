import { getHomeContent } from "@/content";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Stats } from "@/components/sections/Stats";
import { Services } from "@/components/sections/Services";
import { OurWork } from "@/components/sections/OurWork";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const content = getHomeContent(locale);

  return (
    <>
      <Hero content={content.hero} />
      <About content={content.about} />
      <Stats items={content.stats} />
      <Services content={content.services} />
      <OurWork content={content.ourWork} />
      <Testimonials content={content.testimonials} />
      <Faq content={content.faq} />
      <Contact content={content.contact} />
    </>
  );
}
