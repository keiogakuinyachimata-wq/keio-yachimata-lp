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
        logo: "https://keio-hp-web--keio-hp.asia-east1.hosted.app/images/logos/keio-emblem-logo.webp",
        image:
          "https://keio-hp-web--keio-hp.asia-east1.hosted.app/images/editorial/yotsuba-spiral-v3.webp",
        telephone: "+81-43-497-3769",
        email: SITE_LINKS.email,
        address: {
          "@type": "PostalAddress",
          addressCountry: "JP",
          postalCode: "289-1115",
          addressRegion: "千葉県",
          addressLocality: "八街市",
          streetAddress: "八街ほ835-25 大平商店 2F",
        },
        sameAs: [SITE_LINKS.youtubeChannelUrl, SITE_LINKS.instagramUrl],
        areaServed: {
          "@type": "City",
          name: "八街市",
        },
        description:
          "千葉県八街市の小学生・中学生・高校生対応の総合進学塾。系統学習・科学的探究（HatsugaQuestEducation）・キャリア探究・自律学習の4つの学びを循環させる「四つ葉スパイラル学習指導プログラム」で、一般選抜から総合型・学校推薦型選抜まで対応する確かな学力と自走力を育てます。",
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "08:00",
            closes: "21:40",
          },
        ],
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

// 日本時間（Asia/Tokyo）基準で「YYYY-MM-DD」と西暦年を算出（SSR/クライアント初期描画一致用）
function getServerTodayJst(): { todayJstKey: string; currentYear: number } {
  const todayJstKey = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  const currentYear = Number(todayJstKey.slice(0, 4));
  return { todayJstKey, currentYear };
}

export default async function HomePage() {
  const jsonLd = buildStructuredDataJson();
  const latestVideo = await fetchLatestPublicYouTubeVideo();
  const { todayJstKey, currentYear } = getServerTodayJst();

  return (
    <>
      <script
        type="application/ld+json"
        // 静的定数 + Unicode エスケープ済みの構造化データのみ出力（外部入力なし）
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <KeioLp
        latestVideo={latestVideo}
        initialTodayJstKey={todayJstKey}
        initialYear={currentYear}
      />
    </>
  );
}
