import type { MetadataRoute } from "next";
import { site, preview } from "../lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.href, images: [preview] }];
}
