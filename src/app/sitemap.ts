import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { navigation, site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...navigation.map(({ href }) => href), ...projects.map(({ id }) => `/works/${id}`)].map((path) => ({ url: `${site.url}${path}/` }));
}
