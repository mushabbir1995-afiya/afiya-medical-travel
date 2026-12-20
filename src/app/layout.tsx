import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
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

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Niyyah Medical Travel | Treatment in Hyderabad",
    template: "%s | Niyyah Medical Travel",
  },
  description:
    "World-class treatment in Hyderabad, fully arranged. Free treatment quotes, visa invitation letters, interpreters, and hospital coordination for international patients.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const wa = whatsappHref();

  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sans.variable} ${serif.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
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
