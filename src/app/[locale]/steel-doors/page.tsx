import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { AnimatedSection } from "@/components/ui/animated-section";

type Props = { params: Promise<{ locale: string }> };

export default async function SteelDoorsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <SteelDoorsContent />;
}

function SteelDoorsContent() {
  const t = useTranslations("steelDoors");

  return (
    <div className="pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection>
          <h1 className="text-3xl md:text-4xl font-light text-center text-primary mb-12 tracking-wide">
            {t("title")}
          </h1>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <AnimatedSection>
            <h2 className="text-xl font-medium text-primary mb-3">{t("home.title")}</h2>
            <p className="text-sm text-text-secondary leading-relaxed mb-3">{t("home.description1")}</p>
            <p className="text-sm text-text-secondary leading-relaxed">{t("home.description2")}</p>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <p className="text-sm text-text-secondary leading-relaxed">{t("quality.description")}</p>
          </AnimatedSection>
        </div>

        <AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="rounded-lg overflow-hidden shadow-md">
              <Image
                src="/images/catalogues/stalprodukt-catalogue.png"
                alt={t("catalog.title")}
                width={600}
                height={400}
                className="w-full h-auto"
              />
            </div>
            <div className="space-y-4">
              <h2 className="text-2xl font-light text-primary">{t("catalog.title")}</h2>
              <a
                href="/pdf/stalprodukt-catalogue.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-3 rounded-full font-medium transition-all duration-300 text-sm tracking-wide bg-accent text-white hover:bg-accent-light hover:shadow-[0_0_20px_rgba(184,134,11,0.4)]"
              >
                {t("catalog.openCatalog")}
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
