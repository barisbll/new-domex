import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/home/hero";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      {/* More sections will be added in Task 8 */}
      <section className="h-screen flex items-center justify-center">
        <p className="text-text-secondary">More content coming soon...</p>
      </section>
    </>
  );
}
