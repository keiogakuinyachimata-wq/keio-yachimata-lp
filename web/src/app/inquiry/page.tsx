import type { Metadata } from "next";
import ScientificInquiryLp from "@/components/ScientificInquiryLp";

const INQUIRY_TITLE =
  "科学的探究（HatsugaQuestEducation / HQE Jr.・Sr.）｜慶桜学院（千葉県八街市）";
const INQUIRY_DESCRIPTION =
  "慶桜学院（千葉県八街市）の科学的探究教育プログラム「HatsugaQuestEducation（HQE）」。小・中学生の劇場型謎解き科学探究（HQE Jr.）から高校生の個人探究（HQE Sr.）・総合型／学校推薦型選抜対策まで、系統学習と両立しながら非認知能力と課題解決力を育てます。";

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
        url: "/images/editorial/yotsuba-spiral-v3.webp",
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
    images: ["/images/editorial/yotsuba-spiral-v3.webp"],
  },
};

export default function ScientificInquiryPage() {
  return <ScientificInquiryLp />;
}
