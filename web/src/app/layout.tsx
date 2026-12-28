import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Shippori_Mincho } from "next/font/google";
import "./globals.css";

// 見出し用の品格ある明朝体（Next.js ビルド時にセルフホスト配信）
const shipporiMincho = Shippori_Mincho({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display-serif",
  display: "swap",
});

// 英字アイブロウ・番号・ステップラベル用の洗練されたサンセリフ
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-eyebrow-sans",
  display: "swap",
});

const SITE_BASE_URL = "https://keio-hp-web--keio-hp.asia-east1.hosted.app";
const SITE_TITLE =
  "理系・文系総合進学塾 慶桜学院 | 四つ葉スパイラル学習カリキュラム";
const SITE_DESCRIPTION =
  "八街市エリア対応の理系・文系総合進学塾 慶桜学院。系統学習・科学的探究・キャリア探究・自律学習の4つの学びを循環させる「四つ葉スパイラル学習カリキュラム」で、一般入試から総合型・学校推薦型選抜まで対応する確かな学力と自走する力を育てます。";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_BASE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: "/",
    siteName: "理系・文系総合進学塾 慶桜学院",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/images/editorial/yotsuba-spiral-v2.webp",
        width: 1400,
        height: 1064,
        alt: "理系・文系総合進学塾 慶桜学院 四つ葉スパイラル学習指導プログラム",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/images/editorial/yotsuba-spiral-v2.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${shipporiMincho.variable} ${plusJakartaSans.variable}`}
    >
      <body className="keio-lp-body">{children}</body>
    </html>
  );
}
