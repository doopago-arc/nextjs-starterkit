import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

// 페이지를 추가하면 여기에도 주소를 추가해 주세요
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteConfig.url }];
}
