import { Star, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { HomeContent } from "@/content/types";

export function Hero({ content }: { content: HomeContent["hero"] }) {
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10 py-16 sm:py-24 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="flex flex-col gap-6 animate-hero-in">
          <h1 className="text-3xl sm:text-5xl font-semibold leading-tight text-balance">
            {content.title}
          </h1>
          <p className="text-text-light text-base sm:text-lg max-w-xl">{content.description}</p>
          {/* Ghost pill + separate arrow circle, matching the original hero CTA */}
          <Link
            href="/#contact"
            className="group self-start inline-flex items-center gap-3 rounded-full bg-white/10 hover:bg-white/15 transition-colors pl-6 pr-1.5 py-1.5 min-h-[44px]"
          >
            <span className="font-medium text-sm">{content.cta}</span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight size={16} />
            </span>
          </Link>
        </div>

        <div
          className="relative rounded-2xl overflow-hidden bg-bg-dark-mid aspect-[4/3] lg:aspect-[16/11] animate-hero-in"
          style={{ animationDelay: "0.15s" }}
        >
          <Image
            src="/images/hero-house.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute bottom-5 left-5 right-5 sm:right-auto sm:max-w-sm rounded-xl bg-ink/80 backdrop-blur p-5 flex flex-col gap-2">
            <div className="flex gap-1 text-white">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <p className="text-sm text-text-light">{content.floatingQuote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
