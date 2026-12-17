import type { NextConfig } from "next";

// 全ルート共通の HTTP セキュリティヘッダー
const securityHeaders = [
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "Content-Security-Policy",
    value:
      "frame-ancestors 'none'; frame-src 'self' https://www.youtube-nocookie.com; base-uri 'self'; form-action 'self'; object-src 'none';",
  },
];

// 3D モデル・Draco デコーダ向けの直リンク防止＆キャッシュ最適化ヘッダー
const static3dHeaders = [
  {
    key: "Cross-Origin-Resource-Policy",
    value: "same-origin",
  },
  {
    key: "Cache-Control",
    value: "public, max-age=31536000, immutable",
  },
];

const nextConfig: NextConfig = {
  // Firebase App Hosting 向けの基本設定
  reactStrictMode: true,
  // X-Powered-By: Next.js ヘッダーを非表示にしてフレームワーク情報を隠蔽
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        source: "/models/:path*.glb",
        headers: [
          ...static3dHeaders,
          {
            key: "Content-Type",
            value: "model/gltf-binary",
          },
        ],
      },
      {
        source: "/draco/:path*.wasm",
        headers: [
          ...static3dHeaders,
          {
            key: "Content-Type",
            value: "application/wasm",
          },
        ],
      },
      {
        source: "/draco/:path*.js",
        headers: static3dHeaders,
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cross-Origin-Resource-Policy",
            value: "same-origin",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
