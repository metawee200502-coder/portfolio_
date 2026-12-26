import type { Metadata, Viewport } from "next";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MidnightRadio } from "@/components/radio/MidnightRadio";
import { owner, site } from "@/data/site";

const shareImage = { url: "/images/og.jpg", width: 1200, height: 630, alt: "A grand hotel at blue hour with lit windows, titled BLUE NOIR" };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: owner.name }],
  creator: owner.name,
  openGraph: { type: "website", siteName: site.name, locale: "en_US", images: [shareImage] },
  twitter: { card: "summary_large_image", images: [shareImage] },
};

export const viewport: Viewport = { themeColor: "#101923", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1} style={{ outline: "none" }}>{children}</main>
        <Footer />
        <MidnightRadio />
      </body>
    </html>
  );
}
