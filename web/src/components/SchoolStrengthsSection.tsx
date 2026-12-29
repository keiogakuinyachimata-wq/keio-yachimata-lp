"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { RevealSection } from "@/components/RevealSection";
import { SITE_LINKS } from "@/config/siteLinks";
import {
  INSTRUCTION_FORMATS,
  SPECIAL_PROGRAMS,
  STUDENT_VOICES,
  SUPPORT_PILLARS,
  TARGET_SCHOOL_GROUPS,
} from "@/data/schoolInfoData";

type StrengthsTabKey = "formats" | "test-prep" | "targets";

const STRENGTHS_TABS: { key: StrengthsTabKey; label: string; sub: string }[] = [
  { key: "formats", label: "3つの指導形態", sub: "1対1・個別・小集団" },
  { key: "test-prep", label: "定期テスト・特別講座", sub: "八街4中対策・検定" },
  { key: "targets", label: "志望校・対応水準", sub: "県立上位〜難関大" },
];

const CHOICE_COMPARISON_ROWS = [
  {
    dilemma: "個別だと進度が不安／集団だと質問しにくい",
    solutionTitle: "小集団・個別・個人を同じ教室で選択＆季節講習も同一料金",
    solutionDetail:
      "学年や科目の得意・不得意に合わせて最適な形態を選べ、途中変更や併用も柔軟に対応できます。",
  },
  {
    dilemma: "送迎の負担が重い／家だと集中して勉強できない",
    solutionTitle: "無料送迎車 × 毎日開放の個別自習ブース × 公式LINE質問",
    solutionDetail:
      "授業がない日も自習室で学校ワークに取り組め、自宅学習中のつまずきもLINEでその日のうちに解消できます。",
  },
  {
    dilemma: "一般入試と総合型・推薦、どちらに備えるべきか迷う",
    solutionTitle: "小中高一貫の系統学習 × HQE（科学的探究）× キャリア探究の「二刀流」",
    solutionDetail:
      "評定平均・基礎学力の土台を守りながら、総合型・学校推薦型選抜でも通用する探究力と進路の軸を育てます。",
  },
] as const;

/**
 * 慶桜学院の信頼基盤（学習塾認証AAA）・塾選び3行対比・3つの指導形態・特別講座・志望校ターゲット（タブ切替）・
 * 5大サポート環境・生徒の声（合格体験談）を構造化して提示するセクション。
 */
export default function SchoolStrengthsSection() {
  const [activeTab, setActiveTab] = useState<StrengthsTabKey>("formats");
  const tabRefs = useRef<Record<StrengthsTabKey, HTMLButtonElement | null>>({
    formats: null,
    "test-prep": null,
    targets: null,
  });

  const handleTabKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % STRENGTHS_TABS.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex =
        (currentIndex - 1 + STRENGTHS_TABS.length) % STRENGTHS_TABS.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = STRENGTHS_TABS.length - 1;
    }
    if (nextIndex !== null) {
      e.preventDefault();
      const nextKey = STRENGTHS_TABS[nextIndex].key;
      setActiveTab(nextKey);
      requestAnimationFrame(() => tabRefs.current[nextKey]?.focus());
    }
  };

  return (
    <>
      {/* 1. 学習塾認証AAA 信頼バナー ＋ 塾選び3行対比 ＋ タブ切替（3指導形態・テスト対策・志望校） */}
      <RevealSection id="keio-formats" className="keio-lp-section">
        {/* 全国学習塾協会「学習塾認証AAA」公式信頼バナー */}
        <div
          className="keio-aaa-banner"
          role="region"
          aria-label="学習塾認証AAA取得のご案内"
        >
          <div className="keio-aaa-emblem" aria-hidden="true">
            <span className="keio-aaa-grade">AAA</span>
            <span className="keio-aaa-sub">認定塾</span>
          </div>
          <div className="keio-aaa-body">
            <span className="keio-aaa-eyebrow">
              OFFICIAL CERTIFICATION｜認証番号 {SITE_LINKS.certificationNumber}
            </span>
            <h2 className="keio-aaa-title">{SITE_LINKS.certificationLabel}</h2>
            <p className="keio-aaa-desc">
              第三者機関による審査基準を満たした安心・安全で面倒見の良い学習塾として認証を取得。
              5教科対応（英語・国語・算数/数学・理科・社会）に加え、科学的探究・フリースクール運営・地域連携まで一貫して支えます。
            </p>
          </div>
        </div>

        {/* 塾選びの迷いに答える 3行対比表（他社批判なしの誠実比較） */}
        <div
          className="keio-choice-compare"
          role="region"
          aria-labelledby="keio-choice-compare-title"
        >
          <div className="keio-choice-compare-head">
            <span className="keio-section-eyebrow">
              WHY KEIO GAKUIN｜八街エリアで選ばれる理由
            </span>
            <h2
              id="keio-choice-compare-title"
              className="keio-lp-section-title"
            >
              塾選びの「3つの迷い」に、慶桜学院の仕組みでお応えします
            </h2>
          </div>
          <div className="keio-choice-compare-list">
            {CHOICE_COMPARISON_ROWS.map((row, idx) => (
              <div key={row.dilemma} className="keio-choice-compare-row">
                <div className="keio-choice-compare-q">
                  <span className="keio-choice-compare-tag">
                    よくある迷い 0{idx + 1}
                  </span>
                  <p>{row.dilemma}</p>
                </div>
                <div className="keio-choice-compare-arrow" aria-hidden="true">
                  →
                </div>
                <div className="keio-choice-compare-a">
                  <span className="keio-choice-compare-tag keio-choice-compare-tag--keio">
                    慶桜学院の仕組み
                  </span>
                  <strong>{row.solutionTitle}</strong>
                  <p>{row.solutionDetail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 指導形態・定期テスト対策・志望校の3タブ切替（スマホ縦長疲れを大幅軽減） */}
        <div className="keio-section-head">
          <span className="keio-section-eyebrow">
            INSTRUCTION &amp; PROGRAMS
          </span>
          <h2 className="keio-lp-section-title">
            指導形態・定期テスト対策・志望校水準
          </h2>
          <p className="keio-section-lead">
            知りたい項目をタブで切り替えて確認できます。性格・学力・スケジュールに合わせて最適な学び方をご案内します。
          </p>
        </div>

        <div
          className="keio-strengths-tabs"
          role="tablist"
          aria-label="指導形態・テスト対策・志望校の切替"
        >
          {STRENGTHS_TABS.map((tab, idx) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                ref={(el) => {
                  tabRefs.current[tab.key] = el;
                }}
                id={`strengths-tab-${tab.key}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="keio-strengths-tabpanel"
                tabIndex={isActive ? 0 : -1}
                className={`keio-strengths-tab ${isActive ? "is-active" : ""}`}
                onClick={() => setActiveTab(tab.key)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
              >
                <span className="keio-strengths-tab-label">{tab.label}</span>
                <span className="keio-strengths-tab-sub">{tab.sub}</span>
              </button>
            );
          })}
        </div>

        <div
          id="keio-strengths-tabpanel"
          className="keio-strengths-tabpanel"
          role="tabpanel"
          aria-labelledby={`strengths-tab-${activeTab}`}
        >
          {activeTab === "formats" && (
            <div className="keio-formats-grid">
              {INSTRUCTION_FORMATS.map((fmt) => (
                <article key={fmt.id} className="keio-format-card">
                  <div className="keio-format-head">
                    <span className="keio-format-ratio">{fmt.ratioBadge}</span>
                    <span className="keio-format-sub">{fmt.subtitle}</span>
                  </div>
                  <h3 className="keio-format-title">{fmt.title}</h3>
                  {fmt.gradeTargetNote && (
                    <p className="keio-format-target-note">
                      {fmt.gradeTargetNote}
                    </p>
                  )}
                  <p className="keio-format-desc">{fmt.description}</p>
                  <ul className="keio-format-points">
                    {fmt.bestFor.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          )}

          {activeTab === "test-prep" && (
            <div className="keio-special-wrap keio-special-wrap--tabbed">
              <div className="keio-special-grid">
                {SPECIAL_PROGRAMS.map((prog) => (
                  <div key={prog.title} className="keio-special-card">
                    <span className="keio-special-badge">{prog.category}</span>
                    <h3 className="keio-special-card-title">{prog.title}</h3>
                    <p className="keio-special-card-desc">{prog.detail}</p>
                  </div>
                ))}
              </div>

              {/* 八街市内4中学校 完全準拠 定期テスト対策 ＋ ワーク3周×自力再現の型 */}
              <div
                className="keio-test-prep-detail"
                role="region"
                aria-label="八街市内4中学校 定期テスト対策の進め方"
              >
                <div className="keio-test-prep-head">
                  <span className="keio-test-prep-eyebrow">
                    YACHIMATA 4 JHS REGULAR TEST PREP
                  </span>
                  <h3 className="keio-test-prep-title">
                    八街市内4中学校 完全準拠の定期テスト対策講座 ＆「ワーク3周×自力再現」の型
                  </h3>
                  <p className="keio-test-prep-lead">
                    「テスト前に何をやればいいかわからない」「ワークを1周して終わってしまう」を仕組みで解消します。
                    <strong>八街中・八街中央中・八街南中・八街北中</strong>
                    の出題範囲・日程に合わせ、
                    <strong>
                      テスト2週間前・1週間前の土日（計4日間・8:55〜17:05）
                    </strong>
                    で徹底演習を行います。
                  </p>
                </div>

                <ol className="keio-test-prep-steps">
                  <li className="keio-test-prep-step">
                    <span className="keio-test-prep-step-badge">
                      1周目｜テスト2週間前まで
                    </span>
                    <strong className="keio-test-prep-step-title">
                      範囲を一通り終えて「×印」を仕分け
                    </strong>
                    <p className="keio-test-prep-step-desc">
                      学校ワークの提出範囲を早めに一巡し、解けた問題と「自力で解けなかった問題（×印）」を明確に切り分けます。
                    </p>
                  </li>
                  <li className="keio-test-prep-step">
                    <span className="keio-test-prep-step-badge">
                      2周目｜テスト1週間前まで
                    </span>
                    <strong className="keio-test-prep-step-title">
                      「×印」だけを重点的に解き直し
                    </strong>
                    <p className="keio-test-prep-step-desc">
                      つまずいた原因を講師と一緒に確認しながら解き直し、「解説を読めばわかる」状態から一歩進めます。
                    </p>
                  </li>
                  <li className="keio-test-prep-step">
                    <span className="keio-test-prep-step-badge">
                      3周目｜テスト直前の土日
                    </span>
                    <strong className="keio-test-prep-step-title">
                      何も見ずに「自力再現」して得点力を仕上げる
                    </strong>
                    <p className="keio-test-prep-step-desc">
                      仕上げの土日対策で、制限時間内にヒントなしで解けるかを確認。本番で手が止まらない状態を作ってテストに臨みます。
                    </p>
                  </li>
                </ol>
              </div>
            </div>
          )}

          {activeTab === "targets" && (
            <div className="keio-targets-wrap keio-targets-wrap--tabbed">
              <div className="keio-targets-grid">
                {TARGET_SCHOOL_GROUPS.map((group) => (
                  <article key={group.stage} className="keio-target-card">
                    <span className="keio-target-badge">{group.badge}</span>
                    <h3 className="keio-target-stage">{group.stage}</h3>
                    <p className="keio-target-desc">{group.description}</p>
                    <div className="keio-target-chips">
                      {group.schools.map((school) => (
                        <span key={school} className="keio-target-chip">
                          {school}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </RevealSection>

      {/* 2. 八街エリアの通塾・家庭学習を支える 5 大サポート環境 */}
      <RevealSection id="keio-support" className="keio-lp-section">
        <div className="keio-section-head">
          <span className="keio-section-eyebrow">LEARNING SUPPORT</span>
          <h2 className="keio-lp-section-title">
            ご家庭の負担を減らし、学びを止めない「5つの安心サポート」
          </h2>
          <p className="keio-section-lead">
            送迎・欠席時の振替・自宅学習の質問まで、八街エリアの保護者さまと生徒が安心して通い続けられる環境を整えています。
          </p>
        </div>

        <div className="keio-support-grid">
          {SUPPORT_PILLARS.map((item, idx) => (
            <article key={item.id} className="keio-support-card">
              <div className="keio-support-top">
                <span className="keio-support-num" aria-hidden="true">
                  0{idx + 1}
                </span>
                <span className="keio-support-tag">{item.tag}</span>
              </div>
              <h3 className="keio-support-title">{item.title}</h3>
              <p className="keio-support-desc">{item.description}</p>
            </article>
          ))}
        </div>

        {/* 実際の教室・自習室・学習環境ギャラリー（実写2枚＋学習イメージ3枚） */}
        <div className="keio-gallery-wrap">
          <div className="keio-special-head">
            <span className="keio-section-eyebrow">
              CLASSROOM &amp; STUDY SPACE
            </span>
            <h3 className="keio-special-title">
              集中できる教室・個別自習ブースと学びの環境
            </h3>
          </div>

          <div className="keio-gallery-primary">
            <figure className="keio-gallery-card">
              <img
                src="/images/gallery/classroom-real.webp"
                alt="慶桜学院の実際の教室風景（プロジェクター対応ホワイトボードと落ち着いた木目調の学習机）"
                width={960}
                height={720}
                className="keio-gallery-img"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="keio-gallery-cap">
                <strong>実際の教室風景</strong>
                <span>
                  プロジェクター対応ホワイトボードを備え、対話しながら理解を深める少人数・個別指導空間です。
                </span>
              </figcaption>
            </figure>

            <figure className="keio-gallery-card">
              <img
                src="/images/gallery/self-study-booth.webp"
                alt="慶桜学院の実際の個別自習ブース（木目調の仕切りと個別デスクライトで集中できる自習環境）"
                width={960}
                height={720}
                className="keio-gallery-img"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="keio-gallery-cap">
                <strong>毎日使える個別自習ブース</strong>
                <span>
                  仕切りとデスクライト付きの静かな自習ブース。授業がない日も学校ワークやテスト勉強に集中できます。
                </span>
              </figcaption>
            </figure>
          </div>

          <div className="keio-gallery-secondary">
            <figure className="keio-gallery-subcard">
              <img
                src="/images/gallery/science-data-study.webp"
                alt="科学的探究・データ分析の学習イメージ（研究データと文献資料）"
                width={960}
                height={720}
                className="keio-gallery-img"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="keio-gallery-subcap">
                科学的探究・データ読解（イメージ）
              </figcaption>
            </figure>

            <figure className="keio-gallery-subcard">
              <img
                src="/images/gallery/exam-daruma-study.webp"
                alt="志望校合格に向けた英語・受験学習のイメージ（英和辞書と赤だるま）"
                width={960}
                height={720}
                className="keio-gallery-img"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="keio-gallery-subcap">
                志望校合格への着実な演習（イメージ）
              </figcaption>
            </figure>

            <figure className="keio-gallery-subcard">
              <img
                src="/images/gallery/daily-notebook.webp"
                alt="日々のノートづくりと自走する学習習慣のイメージ"
                width={960}
                height={720}
                className="keio-gallery-img"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="keio-gallery-subcap">
                毎日の学習習慣と振り返り（イメージ）
              </figcaption>
            </figure>
          </div>
        </div>
      </RevealSection>

      {/* 3. 生徒の声・合格体験談 */}
      <RevealSection id="keio-voices" className="keio-lp-section">
        <div className="keio-section-head">
          <span className="keio-section-eyebrow">STUDENT VOICES</span>
          <h2 className="keio-lp-section-title">生徒の声・合格体験談</h2>
          <p className="keio-section-lead">
            自習室・LINE質問・丁寧な個別フォローを活かして大きく成績を伸ばし、志望校合格をつかんだ先輩の声をご紹介します。
          </p>
        </div>

        <div className="keio-voices-list">
          {STUDENT_VOICES.map((voice) => (
            <article key={voice.id} className="keio-voice-card">
              <div className="keio-voice-header">
                <span className="keio-voice-badge">{voice.resultBadge}</span>
                <span className="keio-voice-profile">{voice.profile}</span>
              </div>
              <h3 className="keio-voice-headline">{voice.headline}</h3>

              <div className="keio-voice-metrics">
                {voice.metrics.map((m) => (
                  <div key={m.label} className="keio-voice-metric">
                    <span className="keio-voice-metric-label">{m.label}</span>
                    <strong className="keio-voice-metric-value">
                      {m.value}
                    </strong>
                  </div>
                ))}
              </div>

              <p className="keio-voice-story">{voice.story}</p>

              <ul className="keio-voice-points">
                {voice.appreciatedPoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </RevealSection>
    </>
  );
}
