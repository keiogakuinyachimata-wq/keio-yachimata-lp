import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="ja">
      <body className="keio-lp-body">{children}</body>
    </html>
  );
}
