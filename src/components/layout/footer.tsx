import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Image from "next/image";

export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");

  return (
    <footer className="bg-primary text-white/80">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="text-2xl font-semibold text-white tracking-wide">
              DOMEX
            </Link>
            <p className="mt-3 text-sm text-white/60">
              {nav("home") === "Strona G\u0142\u00f3wna"
                ? "Solidne drzwi i profesjonalny monta\u017c"
                : "Quality doors and professional installation"}
            </p>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              {t("products")}
            </h3>
            <div className="flex flex-col gap-2">
              <Link href="/inside-doors" className="text-sm hover:text-accent transition-colors">
                {nav("insideDoors")}
              </Link>
              <Link href="/room-doors" className="text-sm hover:text-accent transition-colors">
                {nav("roomDoors")}
              </Link>
              <Link href="/steel-doors" className="text-sm hover:text-accent transition-colors">
                {nav("steelDoors")}
              </Link>
              <Link href="/stal-doors" className="text-sm hover:text-accent transition-colors">
                {nav("stalDoors")}
              </Link>
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              {t("company")}
            </h3>
            <div className="flex flex-col gap-2">
              <Link href="/installations" className="text-sm hover:text-accent transition-colors">
                {nav("installations")}
              </Link>
              <Link href="/about" className="text-sm hover:text-accent transition-colors">
                {nav("about")}
              </Link>
              <Link href="/contact" className="text-sm hover:text-accent transition-colors">
                {nav("contact")}
              </Link>
            </div>
          </div>

          {/* Partners */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              {t("partners")}
            </h3>
            <div className="flex flex-col gap-3">
              <a href="https://www.artusdrzwi.pl/" target="_blank" rel="noopener noreferrer">
                <Image src="/images/partners/artusdrzwi.png" alt="Artus Drzwi" width={96} height={28} className="opacity-70 hover:opacity-100 transition-opacity" />
              </a>
              <a href="https://futryna.com.pl/" target="_blank" rel="noopener noreferrer">
                <Image src="/images/partners/stalprodukt.svg" alt="Stalprodukt" width={120} height={28} className="opacity-70 hover:opacity-100 transition-opacity invert" />
              </a>
              <a href="https://sendeckidrzwi.pl/" target="_blank" rel="noopener noreferrer">
                <Image src="/images/partners/sendeckidrzwi.jpg" alt="Sendecki Drzwi" width={96} height={28} className="opacity-70 hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-white/10 text-center text-xs text-white/40">
          &copy; {new Date().getFullYear()} DOMEX. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
