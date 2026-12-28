import type { Metadata } from "next";
import ScientificInquiryLp from "@/components/ScientificInquiryLp";

const INQUIRY_TITLE =
  "科学的探究（HQE Jr. / Sr.）｜理系・文系総合進学塾 慶桜学院（千葉県八街市）";
const INQUIRY_DESCRIPTION =
  "慶桜学院（八街校）の科学的探究プログラム「HATSUGA QUEST EDUCATION（HQE Jr. / Sr.）」。小・中学生のグループ探究から高校生の個人探究・総合型選抜対策まで、5教科の系統学習と両立しながら「自分の頭で考える力」を育てます。";

export const metadata: Metadata = {
  title: INQUIRY_TITLE,
  description: INQUIRY_DESCRIPTION,
  alternates: {
    canonical: "/inquiry",
  },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: "/inquiry",
    siteName: "理系・文系総合進学塾 慶桜学院",
    title: INQUIRY_TITLE,
    description: INQUIRY_DESCRIPTION,
    images: [
      {
        url: "/images/editorial/yotsuba-spiral-v2.webp",
        width: 1400,
        height: 1064,
        alt: "慶桜学院 科学的探究プログラム HatsugaQuestEducation（HQE Jr. / Sr.）",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: INQUIRY_TITLE,
    description: INQUIRY_DESCRIPTION,
    images: ["/images/editorial/yotsuba-spiral-v2.webp"],
  },
};

export default function ScientificInquiryPage() {
  return <ScientificInquiryLp />;
}
