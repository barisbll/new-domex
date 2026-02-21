import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/home/hero";
import { ProductCategories } from "@/components/home/product-categories";
import { FeaturedInstallations } from "@/components/home/featured-installations";
import { CallToAction } from "@/components/home/call-to-action";
import { PartnersBar } from "@/components/home/partners-bar";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <ProductCategories />
      <FeaturedInstallations />
      <CallToAction />
      <PartnersBar />
    </>
  );
}
