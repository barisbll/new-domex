import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { AnimatedSection } from "@/components/ui/animated-section";

type Props = { params: Promise<{ locale: string }> };

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <AboutContent />;
}

function AboutContent() {
  const t = useTranslations("about");

  return (
    <div className="pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection>
          <h1 className="text-3xl md:text-4xl font-light text-center text-primary mb-16 tracking-wide">
            {t("title")}
          </h1>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image with subtle parallax-like effect */}
          <AnimatedSection>
            <div className="rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/images/door-installment.jpg"
                alt="Door installation"
                width={800}
                height={600}
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </AnimatedSection>

          {/* Text */}
          <div className="space-y-6">
            <AnimatedSection delay={0.1}>
              <p className="text-base text-text-secondary leading-relaxed">
                {t("paragraph1")}
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <p className="text-base text-text-secondary leading-relaxed">
                {t("paragraph2")}
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <p className="text-base text-text-secondary leading-relaxed">
                {t("paragraph3")}
              </p>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </div>
  );
}
