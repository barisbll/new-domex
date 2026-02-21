import { setRequestLocale } from "next-intl/server";
import { CallToAction } from "@/components/home/call-to-action";

type Props = { params: Promise<{ locale: string }> };

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="pt-20">
      <CallToAction />
    </div>
  );
}
