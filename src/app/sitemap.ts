import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

const paths: readonly string[] = ["", "/aviso-legal", "/politica-privacidad"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${siteConfig.siteUrl}${path}`,
    changeFrequency: path === "" ? "monthly" : "yearly",
    priority: path === "" ? 1 : 0.3,
  }));
}
