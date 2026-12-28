import type { MetadataRoute } from "next";

const SITE_BASE_URL = "https://keio-hp-web--keio-hp.asia-east1.hosted.app";

// 検索エンジンクローラー向け制御ルール（API ルートを除外し、サイトマップを案内）
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${SITE_BASE_URL}/sitemap.xml`,
    host: SITE_BASE_URL,
  };
}
