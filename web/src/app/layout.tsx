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

export const metadata: Metadata = {
  title: "理系・文系総合進学塾 慶桜学院 | 系統学習×探究学習の八の字スパイラル",
  description:
    "八街市エリア対応の理系・文系総合進学塾 慶桜学院。科学的学習法による「系統学習」と、科学探究・キャリア探究（HATSUGA QUEST EDUCATION）を連動させた「八の字スパイラル学習カリキュラム」で、確かな基礎学力と主体性を育てます。",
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
