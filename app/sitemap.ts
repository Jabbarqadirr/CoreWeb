import type { MetadataRoute } from "next";
import { business } from "@/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/services", "/pricing", "/about", "/contact"];
  return routes.map((path) => ({
    url: `${business.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
