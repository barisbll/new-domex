import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "DOMEX - Solidne drzwi i profesjonalny montaż",
  description: "Domex - sprzedaż i montaż drzwi najwyższej jakości",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body className={`${inter.variable} font-sans antialiased bg-background text-primary`}>
        {children}
      </body>
    </html>
  );
}
