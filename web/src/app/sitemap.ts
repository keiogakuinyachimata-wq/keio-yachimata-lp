import type { MetadataRoute } from "next";

const SITE_BASE_URL = "https://keio-hp-web--keio-hp.asia-east1.hosted.app";

// 公開中ルートのサイトマップ（トップページ・科学的探究 HQE 特設ページ）
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-28");

  return [
    {
      url: SITE_BASE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_BASE_URL}/inquiry`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
