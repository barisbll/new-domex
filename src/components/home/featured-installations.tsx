"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { AnimatedSection } from "@/components/ui/animated-section";

const featuredImages = Array.from({ length: 8 }, (_, i) => ({
  src: `/images/installations/realisation_${i + 1}.jpeg`,
  alt: `Installation ${i + 1}`,
}));

export function FeaturedInstallations() {
  const t = useTranslations("home.installations");

  return (
    <section className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection>
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl md:text-4xl font-light text-primary tracking-wide">
              {t("title")}
            </h2>
            <Link
              href="/installations"
              className="text-sm font-medium text-accent hover:text-accent-light transition-colors"
            >
              {t("viewAll")} &rarr;
            </Link>
          </div>
        </AnimatedSection>
      </div>

      <AnimatedSection>
        <div className="flex gap-4 overflow-x-auto pb-4 px-6 lg:px-8 snap-x snap-mandatory scrollbar-hide">
          {featuredImages.map((img, i) => (
            <div
              key={i}
              className="flex-none w-72 h-48 md:w-80 md:h-56 rounded-lg overflow-hidden snap-start"
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={320}
                height={224}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </AnimatedSection>
    </section>
  );
}
