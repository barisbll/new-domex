"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { AnimatedSection } from "@/components/ui/animated-section";

const partners = [
  {
    name: "Artus Drzwi",
    logo: "/images/partners/artusdrzwi.png",
    url: "https://www.artusdrzwi.pl/",
  },
  {
    name: "Stalprodukt",
    logo: "/images/partners/stalprodukt.svg",
    url: "https://futryna.com.pl/",
  },
  {
    name: "Sendecki Drzwi",
    logo: "/images/partners/sendeckidrzwi.jpg",
    url: "https://sendeckidrzwi.pl/",
  },
];

// Duplicate for seamless infinite scroll
const allPartners = [...partners, ...partners, ...partners, ...partners];

export function PartnersBar() {
  const t = useTranslations("home.partners");

  return (
    <section className="py-16 bg-surface overflow-hidden">
      <AnimatedSection>
        <h2 className="text-center text-sm font-medium text-text-secondary uppercase tracking-widest mb-8">
          {t("title")}
        </h2>
      </AnimatedSection>

      <div className="relative">
        <div className="flex animate-marquee gap-16 items-center">
          {allPartners.map((partner, i) => (
            <a
              key={i}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-none"
            >
              <Image
                src={partner.logo}
                alt={partner.name}
                width={120}
                height={40}
                className="h-8 w-auto object-contain opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
