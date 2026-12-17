import { KeioLp } from "@/components/KeioLp";
import { LP_DATA } from "@/data/lpData";
import { SITE_LINKS } from "@/config/siteLinks";
import { fetchLatestPublicYouTubeVideo } from "@/lib/youtubeFeed";

// 15分ごとにサーバー側で再検証（YouTube へ動画が公開されたら自動反映）
export const revalidate = 900;

// 承認済み原稿（LP_DATA）のみから生成する静的な検索エンジン向け構造化データ
function buildStructuredDataJson(): string {
  const allFaqs = [...LP_DATA.student.faqs, ...LP_DATA.parent.faqs].map(
    (faq) => ({
      "@type": "Question",
      name: faq.q.replace(/^Q\.\s*/, ""),
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a.replace(/^A\.\s*/, ""),
      },
    })
  );

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        name: "理系・文系総合進学塾 慶桜学院",
        url: "https://keio-hp-web--keio-hp.asia-east1.hosted.app",
        sameAs: [SITE_LINKS.youtubeChannelUrl, SITE_LINKS.instagramUrl],
        areaServed: {
          "@type": "City",
          name: "八街市",
        },
        description:
          "科学的学習法による「系統学習」と、科学探究・キャリア探究（HATSUGA QUEST EDUCATION）を連動させた「八の字スパイラル学習カリキュラム」で、基礎学力と主体性を育てる総合進学塾。",
      },
      {
        "@type": "FAQPage",
        mainEntity: allFaqs,
      },
    ],
  };

  // </script> 注入リスクを完全に防ぐため '<' を Unicode エスケープ
  return JSON.stringify(structuredData).replace(/</g, "\\u003c");
}

export default async function HomePage() {
  const jsonLd = buildStructuredDataJson();
  const latestVideo = await fetchLatestPublicYouTubeVideo();

  return (
    <>
      <script
        type="application/ld+json"
        // 静的定数 + Unicode エスケープ済みの構造化データのみ出力（外部入力なし）
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <KeioLp latestVideo={latestVideo} />
    </>
  );
}
