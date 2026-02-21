import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { STAL_DOORS } from "@/data/stal-doors";
import { ImageGallery } from "@/components/gallery/image-gallery";
import { AnimatedSection } from "@/components/ui/animated-section";

type Props = { params: Promise<{ locale: string }> };

export default async function StalDoorsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <StalDoorsContent />;
}

function StalDoorsContent() {
  const t = useTranslations("stalDoors");

  const galleryImages = STAL_DOORS.map((door) => ({
    id: door.id,
    bigSrc: door.bigImgSrc,
    smallSrc: door.smallImgSrc,
  }));

  return (
    <div className="pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection>
          <h1 className="text-3xl md:text-4xl font-light text-center text-primary mb-12 tracking-wide">
            {t("title")}
          </h1>
        </AnimatedSection>

        <AnimatedSection>
          <ImageGallery images={galleryImages} />
        </AnimatedSection>
      </div>
    </div>
  );
}
