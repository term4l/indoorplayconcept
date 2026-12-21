import { Albert_Sans, Poppins, Roboto } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getSite } from "@/data/i18n";
import type { Lang } from "@/lib/locale";
import "@/app/globals.css";

const albert = Albert_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-albert",
  display: "swap",
});
const poppins = Poppins({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400"],
  variable: "--font-poppins",
  display: "swap",
});
const roboto = Roboto({
  subsets: ["latin", "latin-ext"],
  weight: ["300"],
  variable: "--font-roboto",
  display: "swap",
});

/**
 * Wspólny szkielet dokumentu (html/body, fonty, nagłówek, stopka) dla wszystkich root layoutów:
 * src/app/(pl)/layout.tsx (PL) i src/app/(intl)/[lang]/layout.tsx (pozostałe języki).
 */
export function RootDocument({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const site = getSite(lang);
  return (
    <html lang={site.htmlLang} data-scroll-behavior="smooth" className={`${albert.variable} ${poppins.variable} ${roboto.variable}`}>
      <body>
        <a href="#content" className="skip-link">
          {site.ui.skipToContent}
        </a>
        <Header lang={lang} />
        <main id="content">{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
