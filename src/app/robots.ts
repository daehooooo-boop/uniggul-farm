import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// API(봇 웹훅·예약 작업)는 색인할 필요가 없다
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${SITE.url}/sitemap.xml`, host: SITE.url };
}
