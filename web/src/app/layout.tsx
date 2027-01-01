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
  "千葉県八街市の進学塾 慶桜学院（小・中・高）｜四つ葉スパイラル学習指導プログラム";
const SITE_DESCRIPTION =
  "千葉県八街市の小学生・中学生・高校生対応の理系・文系総合進学塾 慶桜学院。系統学習・科学的探究（HatsugaQuestEducation）・キャリア探究・自律学習を循環させる「四つ葉スパイラル学習指導プログラム」で、確かな基礎学力と自ら未来を選び取る力を育てます。";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_BASE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  // Google Search Console 所有権確認用（恒久保護・既存タグ含め削除禁止）
  verification: {
    google: [
      "23oeFgHOyek9_r_viioTHXD7DnE1Ob-9X2xl9COazeI",
      "SDEsVj4f5k5aC2vB1J6Zc5XWQ8Y5CwG3G6f6y7f7q9c",
      "SDEsYTHLXZOLwH7M12u3l1fPNPetffzdSIpcaQUzt5o",
    ],
  },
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
        url: "/images/editorial/yotsuba-spiral-v3.webp",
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
    images: ["/images/editorial/yotsuba-spiral-v3.webp"],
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
