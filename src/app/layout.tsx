import type { Metadata, Viewport } from "next";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { T } from "@/components/i18n/T";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MotionLayer } from "@/components/motion/MotionLayer";
import { MidnightRadio } from "@/components/radio/MidnightRadio";
import { projects } from "@/data/projects";
import { navigation, owner, site } from "@/data/site";

const shareImage = { url: "/images/og.jpg", width: 1200, height: 630, alt: "A grand hotel at night in wine red, with lit windows, titled Metawee Maithong" };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: owner.name }],
  creator: owner.name,
  openGraph: { type: "website", siteName: site.name, locale: "en_US", images: [shareImage] },
  twitter: { card: "summary_large_image", images: [shareImage] },
};

export const viewport: Viewport = { themeColor: "#1b0a0f", colorScheme: "dark" };

/** Names shown on the curtain between pages. */
const labels = Object.fromEntries([
  ["/", [site.opening, site.opening]],
  ...navigation.map(({ href, label, thai }) => [href, [label, thai]]),
  ...projects.map(({ id, name }) => [`/works/${id}`, [name, name]]),
]);

/**
 * Runs before the first paint. It restores the chosen language and colour. Nothing is hidden unless motion is on, and content comes back
 * by itself if the page scripts never start.
 */
const startScript = `(function(h){try{var l=localStorage.getItem("lang"),t=localStorage.getItem("theme");if(l==="th"){h.dataset.lang=l;h.lang=l}if(t==="blue")h.dataset.theme=t}catch(e){}if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;h.classList.add("motion");try{if(!sessionStorage.getItem("arrived")){sessionStorage.setItem("arrived","1");h.classList.add("arriving")}}catch(e){}setTimeout(function(){if(!("ready" in h.dataset))h.classList.remove("motion")},6000)})(document.documentElement)`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="red" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: startScript }} />
        <a className="skip" href="#main"><T>Skip to content</T></a>
        <Header />
        <main id="main" tabIndex={-1} style={{ outline: "none" }}>{children}</main>
        <Footer />
        <MidnightRadio />
        <MotionLayer labels={labels} name={site.opening} owner={owner.name} />
      </body>
    </html>
  );
}
