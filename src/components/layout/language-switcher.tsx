"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (newLocale: "pl" | "en") => {
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <div className="flex items-center gap-1 text-sm font-medium">
      <button
        onClick={() => switchLocale("pl")}
        className={`px-2 py-1 rounded transition-colors cursor-pointer ${
          locale === "pl"
            ? "bg-accent text-white"
            : "text-text-secondary hover:text-primary"
        }`}
      >
        PL
      </button>
      <span className="text-muted">|</span>
      <button
        onClick={() => switchLocale("en")}
        className={`px-2 py-1 rounded transition-colors cursor-pointer ${
          locale === "en"
            ? "bg-accent text-white"
            : "text-text-secondary hover:text-primary"
        }`}
      >
        EN
      </button>
    </div>
  );
}
