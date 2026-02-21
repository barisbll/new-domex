import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { INSIDE_DOORS } from "@/data/inside-doors";
import { ProductGrid } from "@/components/products/product-grid";
import { AnimatedSection } from "@/components/ui/animated-section";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function InsideDoorsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <InsideDoorsContent />;
}

function InsideDoorsContent() {
  const t = useTranslations("insideDoors");

  return (
    <div className="pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection>
          <h1 className="text-3xl md:text-4xl font-light text-center text-primary mb-12 tracking-wide">
            {t("title")}
          </h1>
        </AnimatedSection>

        {/* Description sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <AnimatedSection>
            <h2 className="text-xl font-medium text-primary mb-3">{t("durability.title")}</h2>
            <p className="text-sm text-text-secondary leading-relaxed">{t("durability.description")}</p>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h2 className="text-xl font-medium text-primary mb-3">{t("functionality.title")}</h2>
            <p className="text-sm text-text-secondary leading-relaxed">{t("functionality.description")}</p>
          </AnimatedSection>
        </div>

        {/* Product Grid */}
        <ProductGrid doors={INSIDE_DOORS} />
      </div>
    </div>
  );
}
