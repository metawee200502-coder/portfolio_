import type { Metadata } from "next";
import { site } from "@/data/site";

/** Chat apps keep a picture by its address for a long time. When the picture changes, give the file a new name.
 * og.jpg is a copy at the first address, for apps that still ask for it. */
export const shareImage = { url: "/images/share-metawee-red.jpg", width: 1200, height: 630, alt: "A grand hotel at night in wine red, with lit windows, titled Metawee Maithong" };

/** Page metadata with a matching canonical address and social title. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, title, description, url: path, images: [shareImage] },
  };
}
