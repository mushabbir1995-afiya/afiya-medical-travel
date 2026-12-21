import type { Metadata } from "next";
import { Fraunces, Noto_Sans_Arabic, Source_Sans_3 } from "next/font/google";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { LanguageSync } from "@/components/LanguageSync";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SkipLink } from "@/components/SkipLink";
import { getSiteUrl, whatsappHref } from "@/lib/config";
import "./globals.css";

const sans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans",
});

const serif = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
});

const arabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Niyyah Medical Travel | Treatment in Hyderabad",
    template: "%s | Niyyah Medical Travel",
  },
  description:
    "World-class treatment in Hyderabad, fully arranged. Free treatment quotes, visa invitation letters, interpreters, and hospital coordination for international patients.",
};

const LANGUAGE_BOOTSTRAP = `(function(){try{var language=localStorage.getItem("niyyah_language");var locales={Spanish:"es",German:"de",Arabic:"ar",French:"fr",Swahili:"sw"};var locale=locales[language];if(!locale)return;document.documentElement.lang=locale;document.documentElement.dir=language==="Arabic"?"rtl":"ltr";document.documentElement.setAttribute("data-lang-pending","");setTimeout(function(){document.documentElement.removeAttribute("data-lang-pending");},2500);}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  const wa = whatsappHref();

  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sans.variable} ${serif.variable} ${arabic.variable} h-full`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANGUAGE_BOOTSTRAP }} />
      </head>
      <body className="flex min-h-full flex-col antialiased">
        <LanguageSync />
        <SkipLink />
        <SiteHeader whatsappHref={wa} />
        <div id="main" className="flex-1">
          {children}
        </div>
        <SiteFooter whatsappHref={wa} />
        <FloatingWhatsApp href={wa} />
      </body>
    </html>
  );
}
