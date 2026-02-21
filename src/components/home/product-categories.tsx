"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { AnimatedSection } from "@/components/ui/animated-section";

const categories = [
  {
    key: "insideDoors",
    href: "/inside-doors",
    image:
      "https://sendeckidrzwi.pl/wp-content/uploads/2015/10/Arches-144x300.png",
  },
  {
    key: "roomDoors",
    href: "/room-doors",
    image:
      "https://sendeckidrzwi.pl/wp-content/uploads/2015/10/D2-144x300.png",
  },
  {
    key: "steelDoors",
    href: "/steel-doors",
    image:
      "https://sendeckidrzwi.pl/wp-content/uploads/2015/10/K20-144x300.png",
  },
  {
    key: "stalDoors",
    href: "/stal-doors",
    image: "/images/doors/stal/01-1-B.png",
  },
] as const;

export function ProductCategories() {
  const t = useTranslations("home.categories");

  return (
    <section className="py-24 px-6 lg:px-8 max-w-7xl mx-auto">
      <AnimatedSection>
        <h2 className="text-3xl md:text-4xl font-light text-center text-primary mb-16 tracking-wide">
          {t("title")}
        </h2>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map((cat, index) => (
          <AnimatedSection key={cat.key} delay={index * 0.1}>
            <Link href={cat.href} className="group block">
              <div className="relative h-72 md:h-80 rounded-lg overflow-hidden bg-muted">
                <div
                  className="absolute inset-0 bg-center bg-contain bg-no-repeat transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url(${cat.image})` }}
                />
                <div className="absolute inset-0 bg-primary/40 group-hover:bg-primary/30 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-2xl md:text-3xl font-light text-white tracking-wide">
                    {t(cat.key)}
                  </h3>
                </div>
              </div>
            </Link>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
