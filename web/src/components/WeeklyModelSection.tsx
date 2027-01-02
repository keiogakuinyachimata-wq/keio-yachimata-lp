"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { RevealSection } from "@/components/RevealSection";
import { SITE_LINKS } from "@/config/siteLinks";

type WeeklyStageKey = "elementary" | "junior" | "high";

interface WeeklyStep {
  timing: string;
  title: string;
  detail: string;
}

interface WeeklyModelItem {
  key: WeeklyStageKey;
  tabLabel: string;
  tabSub: string;
  badge: string;
  headline: string;
  summary: string;
  schedule: WeeklyStep[];
  feeGuideLabel: string;
  feeGuideValue: string;
  feeGuideNote: string;
  supportTags: string[];
}

const WEEKLY_MODELS: WeeklyModelItem[] = [
  {
    key: "elementary",
    tabLabel: "小学生モデル",
    tabSub: "小4〜小6・中1ギャップ予防",
    badge: "WEEKLY MODEL｜小学生（週1〜2回＋送迎・家庭習慣）",
    headline:
      "ご家庭の送迎負担を抑えながら、「理由を説明できる」学習習慣を無理なく定着。",
    summary:
      "習い事や保護者の帰宅時間に合わせて週1〜2回からスタート。授業では「なぜその式・答えになるのか」を自力再現し、ご家庭で親が怒りながら教える負担を減らします。",
    schedule: [
      {
        timing: "通塾日（週1〜2回）",
        title: "無料送迎車を活用し、50分×1〜2コマで基礎と文章題を自力再現",
        detail:
          "個人（1対1）または個別（1対2〜3）でつまずきの前段階から整理。小中高一貫の視点で中学につながる算数の概念・国語の読解を固めます。",
      },
      {
        timing: "授業がない平日",
        title: "1日15〜20分の「最小単位」宿題＋わからない問題は公式LINEで質問",
        detail:
          "大量の詰め込みは行わず、「今日やる1ページ」を確実に終える習慣を設計。帰宅後に手が止まったら公式LINEから質問できます。",
      },
      {
        timing: "週末・季節の節目",
        title: "分散学習の振り返り＆興味を広げるHQE Jr.（謎解き科学探究）",
        detail:
          "少し間をあけて解き直す分散学習で記憶を定着させ、物語形式で仲間と課題解決するHQE Jr. で「学ぶ面白さ」を育てます。",
      },
    ],
    feeGuideLabel: "公開税込月謝の目安（小4〜小6・HP割引5%適用後）",
    feeGuideValue: "週1回 ¥15,730 ／ 週2回 ¥18,755",
    feeGuideNote:
      "※小1〜小3は週1回 ¥12,100〜／週2回 ¥15,125〜（いずれも税込・諸経費別）。無料体験 最大6回・入塾費用無料（通常 ¥11,000）対象。",
    supportTags: ["無料送迎車あり", "公式LINE質問OK", "iPad無料貸出（振替）"],
  },
  {
    key: "junior",
    tabLabel: "中学生モデル",
    tabSub: "部活両立・八街4中テスト防衛",
    badge: "WEEKLY MODEL｜中学生（部活後通塾＋自習ブース＋テスト前4日間対策）",
    headline:
      "部活と両立しながら、授業外の自習ブースと「ワーク3周×4日間対策」で内申を守る。",
    summary:
      "部活後の平日週2〜3回を軸に、授業がない日も毎日開放の個別自習ブースを活用。定期テスト2週間前からは八街市内4中学校準拠の土日対策へ自動切り替えします。",
    schedule: [
      {
        timing: "平日・部活後（週2〜3回）",
        title: "個別（1対2〜3）または小集団で、検索学習×自力再現チェック",
        detail:
          "「解説を聞いてわかったつもり」で終わらせず、見ずに解き直す確認まで教室内で完了。無料送迎車の利用も個別相談できます。",
      },
      {
        timing: "授業がない平日",
        title: "毎日開放の個別自習ブースで学校ワーク消化＆帰宅後は公式LINE質問",
        detail:
          "「家だとスマホを見てしまう」を静かな仕切り付き自習ブースで解消。その場で質問できるため提出物の遅れを防ぎます。",
      },
      {
        timing: "テスト2週間前・1週間前の土日",
        title: "八街4中準拠 定期テスト対策講座（計4日間・各日 8:55〜17:05）",
        detail:
          "1周目で×印を仕分け→2周目で解き直し→3周目で自力再現チェック。中3は塾内テスト（スカラシップ最大100%対象）で本番力を仕上げます。",
      },
    ],
    feeGuideLabel: "公開税込月謝の目安（中1〜中2・HP割引5%適用後）",
    feeGuideValue: "週2回 ¥22,990 ／ 週3回 ¥27,830",
    feeGuideNote:
      "※中1〜中2は週1回 ¥18,150〜、中3は週1回 ¥21,780〜／週2回 ¥27,830／週3回 ¥36,300（いずれも税込・諸経費別）。",
    supportTags: [
      "八街4中4日間テスト対策",
      "毎日開放の個別自習ブース",
      "スカラシップ最大100%",
    ],
  },
  {
    key: "high",
    tabLabel: "高校生モデル",
    tabSub: "電車通学×一般・推薦二刀流",
    badge: "WEEKLY MODEL｜高校生（八街駅前自習ブース直行＋1対1/個別二刀流）",
    headline:
      "佐倉・成田・千葉方面からの下校時にそのまま集中し、評定・一般・推薦を両立。",
    summary:
      "電車通学や部活で時間が限られる高校生こそ「仕組み化」が鍵。八街駅前の個別自習ブースと完全1対1／個別指導・公式LINE質問を組み合わせ、二刀流の進路戦略を回します。",
    schedule: [
      {
        timing: "平日・下校直後（毎日利用可）",
        title: "八街駅前の個別自習ブースへ直行し、帰宅前に学校課題と演習を完結",
        detail:
          "家に帰ると疲れて机に向かえない日も、下校ルート上で60〜120分の集中時間を確保。定期考査前は評定平均の防衛を最優先します。",
      },
      {
        timing: "授業日（1〜2講座〜）",
        title: "完全1対1／個別で系統学習（GPDCA）とHQE Sr.（個人探究）を両輪伴走",
        detail:
          "模試・過去問の失点分析による一般選抜対策と、総合型・学校推薦型選抜向けの一次データ検証・論文／口頭試問対策を同じ教室で一貫指導。",
      },
      {
        timing: "帰宅後・休日",
        title: "公式LINEでの随時質問＋全曜日開校の自習室でスキマ時間を味方に",
        detail:
          "自宅学習で詰まった問題もLINEでその日のうちに解消。大手予備校全国模試の基準達成で実施月の月謝キャッシュバック（最大100%）対象。",
      },
    ],
    feeGuideLabel: "公開税込月謝の目安（高1〜高3・高卒生・HP割引5%適用後）",
    feeGuideValue: "1講座 ¥24,200 ／ 2講座セット ¥36,300",
    feeGuideNote:
      "※個人（1対1）・個別（1対2〜3）・小集団（標準）の1〜2講座目安（税込・諸経費別）。3講座セット ¥48,400、小集団（速習）も選択可。",
    supportTags: [
      "全曜日開校・自習ブース",
      "一般×総合型・推薦二刀流",
      "帰宅後LINE質問OK",
    ],
  },
];

interface WeeklyModelSectionProps {
  onSectionJump?: (targetId: string) => void;
}

/**
 * 学年別「1週間リアル通塾モデル ＆ 安心月額ガイド」セクション。
 * 入塾後の生活リズム（部活・電車通学・送迎・自習ブース・LINE質問）と公開税込月謝の目安を
 * 3タブ切替で直感的に提示し、体験相談前の心理的ハードルを解消する。
 */
export function WeeklyModelSection({ onSectionJump }: WeeklyModelSectionProps) {
  const [activeStage, setActiveStage] = useState<WeeklyStageKey>("junior");
  const tabRefs = useRef<Record<WeeklyStageKey, HTMLButtonElement | null>>({
    elementary: null,
    junior: null,
    high: null,
  });

  const current =
    WEEKLY_MODELS.find((item) => item.key === activeStage) ?? WEEKLY_MODELS[1];

  const handleTabKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % WEEKLY_MODELS.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex =
        (currentIndex - 1 + WEEKLY_MODELS.length) % WEEKLY_MODELS.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = WEEKLY_MODELS.length - 1;
    }
    if (nextIndex !== null) {
      e.preventDefault();
      const nextKey = WEEKLY_MODELS[nextIndex].key;
      setActiveStage(nextKey);
      requestAnimationFrame(() => tabRefs.current[nextKey]?.focus());
    }
  };

  return (
    <RevealSection
      id="keio-weekly-model"
      className="keio-lp-section keio-weekly-section"
      delayMs={35}
    >
      <div className="keio-section-head">
        <span className="keio-section-eyebrow">
          REALISTIC WEEKLY RHYTHM｜通塾と生活のイメージ
        </span>
        <h2 className="keio-lp-section-title">
          入塾したらどんな1週間になる？ 学年別・リアル通塾モデル
        </h2>
        <p className="keio-section-lead">
          「部活や電車通学、ご家庭の送迎と本当に両立できる？」という不安にお応えするため、慶桜学院での1週間の過ごし方と公開月謝の目安を学年別にまとめました（※曜日・時間帯は一人ひとりの予定に合わせて個別に設計します）。
        </p>
      </div>

      <div
        className="keio-weekly-tabs"
        role="tablist"
        aria-label="学年別1週間通塾モデルの切替"
      >
        {WEEKLY_MODELS.map((item, idx) => {
          const isActive = item.key === activeStage;
          return (
            <button
              key={item.key}
              ref={(el) => {
                tabRefs.current[item.key] = el;
              }}
              id={`weekly-tab-${item.key}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="keio-weekly-tabpanel"
              tabIndex={isActive ? 0 : -1}
              className={`keio-weekly-tab keio-tap-feedback ${
                isActive ? "is-active" : ""
              }`}
              onClick={() => setActiveStage(item.key)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
            >
              <strong className="keio-weekly-tab-label">{item.tabLabel}</strong>
              <span className="keio-weekly-tab-sub">{item.tabSub}</span>
            </button>
          );
        })}
      </div>

      <div
        id="keio-weekly-tabpanel"
        className="keio-weekly-panel"
        role="tabpanel"
        aria-labelledby={`weekly-tab-${current.key}`}
      >
        <div className="keio-weekly-panel-top">
          <span className="keio-weekly-badge">{current.badge}</span>
          <h3 className="keio-weekly-headline">{current.headline}</h3>
          <p className="keio-weekly-summary">{current.summary}</p>
        </div>

        <ol className="keio-weekly-timeline">
          {current.schedule.map((step, idx) => (
            <li key={step.timing} className="keio-weekly-step">
              <div className="keio-weekly-step-meta">
                <span className="keio-weekly-step-num" aria-hidden="true">
                  0{idx + 1}
                </span>
                <span className="keio-weekly-step-timing">{step.timing}</span>
              </div>
              <div className="keio-weekly-step-body">
                <h4 className="keio-weekly-step-title">{step.title}</h4>
                <p className="keio-weekly-step-detail">{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="keio-weekly-footer">
          <div className="keio-weekly-fee-box">
            <span className="keio-weekly-fee-label">
              {current.feeGuideLabel}
            </span>
            <strong className="keio-weekly-fee-value">
              {current.feeGuideValue}
            </strong>
            <p className="keio-weekly-fee-note">{current.feeGuideNote}</p>
            <div className="keio-weekly-tags" aria-label="活用できるサポート">
              {current.supportTags.map((tag) => (
                <span key={tag} className="keio-weekly-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="keio-weekly-actions">
            <a
              href="#keio-tuition"
              className="keio-lp-btn keio-lp-btn--outline keio-tap-feedback"
              onClick={() => onSectionJump?.("keio-tuition")}
            >
              全学年の税込月謝表を見る ↓
            </a>
            <a
              href={SITE_LINKS.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="keio-lp-btn keio-lp-btn--line keio-tap-feedback"
            >
              公式LINEで通塾リズムを相談する ↗
            </a>
          </div>
        </div>
      </div>

      {/* 不登校・行き渋り・送迎・体調振替への安心サポート帯 */}
      <div
        className="keio-weekly-flex-note"
        role="note"
        aria-label="柔軟な通塾・個別サポートのご案内"
      >
        <span className="keio-weekly-flex-badge">柔軟な個別対応</span>
        <p className="keio-weekly-flex-text">
          部活や習い事との調整はもちろん、<strong>不登校・行き渋りや体調不良時のオンライン振替（iPad無料貸出）・無料送迎車のご確認</strong>も、ご家庭の状況に合わせて公式LINEまたはお電話で個別に設計できます。
        </p>
      </div>
    </RevealSection>
  );
}
