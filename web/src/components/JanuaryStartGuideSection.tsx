"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { RevealSection } from "@/components/RevealSection";
import { SITE_LINKS } from "@/config/siteLinks";

type JanStageKey = "elem6" | "jhs12" | "jhs3" | "high";

interface JanStageItem {
  key: JanStageKey;
  tabLabel: string;
  tabSub: string;
  badge: string;
  headline: string;
  milestoneLabel: string;
  milestoneText: string;
  firstActionTitle: string;
  firstActionBody: string;
  pillarTags: string[];
  lineTemplate: string;
  secondaryHref: string;
  secondaryLabel: string;
}

const JANUARY_STAGES: JanStageItem[] = [
  {
    key: "elem6",
    tabLabel: "小学生・新中1",
    tabSub: "中1ギャップ予防",
    badge: "2027年1月｜新中1「0学期」スタート",
    headline:
      "春の中学進学前に「自分で解き直す型」を作り、中1最初の定期テストを安心して迎える。",
    milestoneLabel: "今月の節目",
    milestoneText:
      "1/7(木) 新学期スタート。小6の3学期は、算数・国語のつまずきを小中高一貫の視点で整え、中学英語・数学の土台へ接続する最適な3ヶ月です。",
    firstActionTitle: "慶桜学院で1月に始める最初の一歩",
    firstActionBody:
      "学校のカラーテストやドリルを1冊お持ちください。「なぜその式・答えになるのか」を自分の言葉で説明する練習から始め、小1〜小6のどの学年でも無理なく自信を育てます。",
    pillarTags: ["小中高一貫カリキュラム", "科学的学習法", "HQE Jr.（謎解き科学探究）"],
    lineTemplate: "小6（新中1準備）の無料体験・学習相談を希望します。",
    secondaryHref: "#keio-courses",
    secondaryLabel: "小学生コースの詳細を見る ↓",
  },
  {
    key: "jhs12",
    tabLabel: "中1・中2",
    tabSub: "1/8テスト・学年末対策",
    badge: "2027年1月｜学年末テスト＆新学年0学期",
    headline:
      "1/8(金)の新年テスト答案を起点に、2月の学年末テストで通知表と自信をしっかり守る。",
    milestoneLabel: "確定スケジュール（八街市内中学校）",
    milestoneText:
      "1/7(木) 新学期開始 → 1/8(金) 八街中・中央中・北中 総合学力調査／学力テスト → 1/30(土)・31(日)・2/6(土)・7(日) 第4回定期テスト対策講座（計4日間 8:55〜17:05）。",
    firstActionTitle: "慶桜学院で1月に始める最初の一歩",
    firstActionBody:
      "冬休み明けテストや直近の答案を1冊持参いただくだけで、GPDCA視点で「次に直す単元」を特定。学校ワーク3周×自力再現の仕組みで、2/9〜12の学年末テストへ備えます。",
    pillarTags: ["八街4中 4日間テスト対策", "検索・分散学習", "毎日開放の自習ブース"],
    lineTemplate:
      "中2・1/7新学期からの無料体験と学年末テスト対策について相談したいです。",
    secondaryHref: "#keio-exam-calendar",
    secondaryLabel: "八街4中のテスト日程を見る ↓",
  },
  {
    key: "jhs3",
    tabLabel: "中3（受験生）",
    tabSub: "1/12出願・2/16本番",
    badge: "2027年1月｜千葉県公立高校入試 直前仕上げ",
    headline:
      "1/12(火)からのWeb出願確認と直前過去問の自力再現で、本番の得点力を最後まで積み上げる。",
    milestoneLabel: "確定スケジュール（令和9年度 千葉県公立高入試）",
    milestoneText:
      "1/10(日) 中3塾内テスト（8:00〜12:30）→ 1/12(火)〜2/1(月) 出願情報登録・納付 → 2/16(火)・17(水) 本検査 → 3/2(火) 午前9時 合格発表。",
    firstActionTitle: "慶桜学院で1月に確認・実践すること",
    firstActionBody:
      "令和9年度から調査書の原則電子提出・収入証紙終了に伴うオンライン決済等へ変更されています。直前の過去問・リスニング・記述の失点箇所を切り分け、本番まで伴走します。",
    pillarTags: ["1/12出願変更点まとめ", "中3塾内テスト・スカラシップ", "直前個別演習"],
    lineTemplate:
      "中3・入試直前の学習相談（無料体験）について問い合わせたいです。",
    secondaryHref: "#keio-notices",
    secondaryLabel: "1/12出願変更点のお知らせを見る ↓",
  },
  {
    key: "high",
    tabLabel: "高1・高2・高3",
    tabSub: "1/16共通テスト・受験0学期",
    badge: "2027年1月｜共通テスト本試験 ＆ 高1・高2「受験0学期」",
    headline:
      "1/16・17の共通テストを節目に、評定防衛・一般選抜・総合型／推薦の「二刀流」を始動する。",
    milestoneLabel: "確定スケジュール（大学入試センター・高校）",
    milestoneText:
      "1/7(木) 新学期開始 → 1/16(土)・17(日) 令和9年度 大学入学共通テスト本試験（高1・高2は受験0学期スタート）→ 2月下旬 学年末考査・国公立二次（2/25〜）。",
    firstActionTitle: "慶桜学院で1月に始める最初の一歩",
    firstActionBody:
      "電車通学や部活帰りに直行できる個別自習ブースと帰宅後の公式LINE質問で、無理なく学習時間を確保。系統学習で評定と一般学力を守りつつ、HQE Sr.（個人探究）・キャリア探究で推薦入試の軸も育てます。",
    pillarTags: ["一般×総合型・推薦 二刀流", "HQE Sr.（個人探究）", "毎日使える自習ブース"],
    lineTemplate:
      "高2・受験0学期の学習計画と自習室・二刀流指導について相談したいです。",
    secondaryHref: "#keio-admissions",
    secondaryLabel: "大学入試「二刀流」方針を見る ↓",
  },
];

interface JanuaryStartGuideSectionProps {
  onSectionJump?: (targetId: string) => void;
}

/**
 * 2027年1月 新学期（1/7〜）・受験0学期 学年別スタートガイド。
 * 元日〜1月に訪問した親子が「今月、自分の学年でまず何を始めればよいか」と
 * 公式LINEで最初に送る一言を迷わず確認できる軽量エディトリアルUI。
 */
export function JanuaryStartGuideSection({
  onSectionJump,
}: JanuaryStartGuideSectionProps) {
  const [activeStage, setActiveStage] = useState<JanStageKey>("jhs12");
  const [copiedKey, setCopiedKey] = useState<JanStageKey | null>(null);
  const tabRefs = useRef<Record<JanStageKey, HTMLButtonElement | null>>({
    elem6: null,
    jhs12: null,
    jhs3: null,
    high: null,
  });

  const current =
    JANUARY_STAGES.find((item) => item.key === activeStage) ??
    JANUARY_STAGES[1];

  const handleTabKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % JANUARY_STAGES.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex =
        (currentIndex - 1 + JANUARY_STAGES.length) % JANUARY_STAGES.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = JANUARY_STAGES.length - 1;
    }
    if (nextIndex !== null) {
      e.preventDefault();
      const nextKey = JANUARY_STAGES[nextIndex].key;
      setActiveStage(nextKey);
      requestAnimationFrame(() => tabRefs.current[nextKey]?.focus());
    }
  };

  const handleCopyLineText = async (key: JanStageKey, text: string) => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        setCopiedKey(key);
        window.setTimeout(() => {
          setCopiedKey((prev) => (prev === key ? null : prev));
        }, 2400);
      }
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <RevealSection
      id="keio-january-start"
      className="keio-jan-guide-section"
      delayMs={20}
    >
      <div className="keio-jan-guide-head">
        <span className="keio-section-eyebrow">
          JANUARY 2027 START GUIDE｜1/7(木) 新学期・受験0学期
        </span>
        <h2 className="keio-lp-section-title">
          2027年1月、学年別「今すぐ始める最初の一歩」
        </h2>
        <p className="keio-section-lead">
          新学期（1/7〜）や1月のテスト・入試日程に合わせて、今の学年に合った始め方を1画面で確認できます。お正月や夜間でも公式LINEから一言送るだけで相談できます。
        </p>
      </div>

      <div
        className="keio-jan-guide-tabs"
        role="tablist"
        aria-label="2027年1月 学年別スタートガイド切替"
      >
        {JANUARY_STAGES.map((item, idx) => {
          const isActive = item.key === activeStage;
          return (
            <button
              key={item.key}
              ref={(el) => {
                tabRefs.current[item.key] = el;
              }}
              id={`jan-stage-tab-${item.key}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="keio-jan-guide-panel"
              tabIndex={isActive ? 0 : -1}
              className={`keio-jan-guide-tab keio-tap-feedback ${
                isActive ? "is-active" : ""
              }`}
              onClick={() => setActiveStage(item.key)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
            >
              <strong className="keio-jan-guide-tab-label">
                {item.tabLabel}
              </strong>
              <span className="keio-jan-guide-tab-sub">{item.tabSub}</span>
            </button>
          );
        })}
      </div>

      <div
        id="keio-jan-guide-panel"
        className="keio-jan-guide-panel"
        role="tabpanel"
        aria-labelledby={`jan-stage-tab-${current.key}`}
      >
        <div className="keio-jan-guide-panel-main">
          <span className="keio-jan-guide-badge">{current.badge}</span>
          <h3 className="keio-jan-guide-headline">{current.headline}</h3>

          <dl className="keio-jan-guide-facts">
            <div className="keio-jan-guide-fact-row">
              <dt>{current.milestoneLabel}</dt>
              <dd>{current.milestoneText}</dd>
            </div>
            <div className="keio-jan-guide-fact-row">
              <dt>{current.firstActionTitle}</dt>
              <dd>{current.firstActionBody}</dd>
            </div>
          </dl>

          <div
            className="keio-jan-guide-tags"
            aria-label="この学年に活きる仕組み"
          >
            {current.pillarTags.map((tag) => (
              <span key={tag} className="keio-jan-guide-tag">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="keio-jan-guide-action-box">
          <span className="keio-jan-guide-action-label">
            そのまま使える公式LINEのひと言例
          </span>
          <p className="keio-jan-guide-template-quote">
            「{current.lineTemplate}」
          </p>
          <div className="keio-jan-guide-action-btns">
            <button
              type="button"
              className="keio-jan-copy-btn keio-tap-feedback"
              onClick={() =>
                handleCopyLineText(current.key, current.lineTemplate)
              }
            >
              {copiedKey === current.key
                ? "✓ 文面をコピーしました"
                : "この一言をコピーする"}
            </button>
            <a
              href={SITE_LINKS.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="keio-lp-btn keio-lp-btn--line keio-tap-feedback"
            >
              公式LINEで送る（24時間受付） ↗
            </a>
          </div>
          <p className="keio-jan-guide-micro" aria-live="polite">
            {copiedKey === current.key
              ? "コピーした文面を公式LINEのトーク画面に貼り付けてお送りください。"
              : "※学年＋一言だけでOK。強引な勧誘・個人情報の事前入力は一切ありません。"}
          </p>
          <a
            href={current.secondaryHref}
            className="keio-jan-secondary-link keio-tap-feedback"
            onClick={() => {
              if (current.secondaryHref.startsWith("#")) {
                onSectionJump?.(current.secondaryHref.replace(/^#/, ""));
              }
            }}
          >
            {current.secondaryLabel}
          </a>
        </div>
      </div>
    </RevealSection>
  );
}
