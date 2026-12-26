import type { Metadata } from "next";
import { site } from "@/data/site";

/** Page metadata with a matching canonical address and social title. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, title, description, url: path, images: ["/images/og.jpg"] },
  };
}
