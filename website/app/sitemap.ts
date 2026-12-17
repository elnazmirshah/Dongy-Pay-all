import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/pricing", "/pricing/card-fees", "/privacy", "/terms"].map(path => ({url: `https://dongypay.com${path || "/"}`}));
}
