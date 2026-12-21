import type { Metadata } from "next";
import ScientificInquiryLp from "@/components/ScientificInquiryLp";

export const metadata: Metadata = {
  title:
    "科学的探究（HQE Jr. / Sr.）｜理系・文系総合進学塾 慶桜学院（千葉県八街市）",
  description:
    "慶桜学院（八街校）の科学的探究プログラム「HATSUGA QUEST EDUCATION（HQE Jr. / Sr.）」。小・中学生のグループ探究から高校生の個人探究・総合型選抜対策まで、5教科の系統学習と両立しながら「自分の頭で考える力」を育てます。",
};

export default function ScientificInquiryPage() {
  return <ScientificInquiryLp />;
}
