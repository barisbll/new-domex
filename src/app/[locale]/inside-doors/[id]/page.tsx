import { setRequestLocale } from "next-intl/server";
import { INSIDE_DOORS } from "@/data/inside-doors";
import { notFound } from "next/navigation";
import { InsideDoorDetail } from "./door-detail";

type Props = {
  params: Promise<{ locale: string; id: string }>;
};

export function generateStaticParams() {
  return INSIDE_DOORS.map((door) => ({ id: door.id }));
}

export default async function InsideDoorPage({ params }: Props) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const door = INSIDE_DOORS.find((d) => d.id === id);
  if (!door) {
    notFound();
  }

  return <InsideDoorDetail door={door} />;
}
