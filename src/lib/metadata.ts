import type { Metadata } from "next";

/** Page metadata with a matching canonical address and social title. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "BLUE NOIR", title, description, url: path, images: ["/images/og.jpg"] },
  };
}
