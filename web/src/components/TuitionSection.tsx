"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { RevealSection } from "@/components/RevealSection";
import { SITE_LINKS } from "@/config/siteLinks";
import {
  ELEMENTARY_TUITION_GROUPS,
  HIGH_TUITION_ROWS,
  HP_CAMPAIGN_BENEFITS,
  JUNIOR_TUITION_GROUPS,
  SCHOLARSHIP_ITEMS,
  TUITION_META,
  TUITION_NOTES,
  type ElementaryJuniorGroup,
  type TuitionStageKey,
} from "@/data/tuitionData";

const STAGE_TABS: { key: TuitionStageKey; label: string; sub: string }[] = [
  { key: "elementary", label: "小学生", sub: "小1〜小6" },
  { key: "junior", label: "中学生", sub: "中1〜中3" },
  { key: "high", label: "高校生・高卒生", sub: "高1〜高3・高卒" },
];

function ElementaryJuniorTable({ group }: { group: ElementaryJuniorGroup }) {
  return (
    <div className="keio-tuition-table-card">
      <div className="keio-tuition-card-head">
        <h3 className="keio-tuition-grade-title">{group.gradeLabel}</h3>
        {group.note && <span className="keio-tuition-grade-note">{group.note}</span>}
      </div>
      <div className="keio-tuition-scroll" role="region" aria-label={`${group.gradeLabel} 授業料表`} tabIndex={0}>
        <table className="keio-tuition-table">
          <thead>
            <tr>
              <th scope="col">指導形態</th>
              <th scope="col">1コマ</th>
              <th scope="col">1回コマ数</th>
              <th scope="col">教科</th>
              <th scope="col">週1回</th>
              <th scope="col">週2回</th>
              <th scope="col" className="is-accent">週3回</th>
            </tr>
          </thead>
          <tbody>
            {group.rows.map((row) => (
              <tr key={row.format}>
                <th scope="row" className="keio-tuition-format-cell">
                  {row.format}
                </th>
                <td>{row.unitMinutes}</td>
                <td>{row.sessionsPerDay}</td>
                <td>{row.subjects}</td>
                <td className="keio-tuition-price">{row.week1}</td>
                <td className="keio-tuition-price">{row.week2}</td>
                <td className="keio-tuition-price is-accent">{row.week3}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/**
 * 慶桜学院 授業料一覧・スカラシップ制度・HP限定特典セクション。
 * 学年タブ切替でスマートフォンでも見やすく、税込・HP割引適用後の月謝を一目で確認できる。
 */
export default function TuitionSection() {
  const [stage, setStage] = useState<TuitionStageKey>("junior");
  const tabRefs = useRef<Record<TuitionStageKey, HTMLButtonElement | null>>({
    elementary: null,
    junior: null,
    high: null,
  });

  // WAI-ARIA タブリスト準拠のキーボード操作（左右矢印・Home・End）
  const handleTabKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % STAGE_TABS.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + STAGE_TABS.length) % STAGE_TABS.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = STAGE_TABS.length - 1;
    }
    if (nextIndex !== null) {
      e.preventDefault();
      const nextKey = STAGE_TABS[nextIndex].key;
      setStage(nextKey);
      requestAnimationFrame(() => tabRefs.current[nextKey]?.focus());
    }
  };

  return (
    <RevealSection id="keio-tuition" className="keio-lp-section">
      <div className="keio-section-head">
        <span className="keio-section-eyebrow">TUITION &amp; SCHOLARSHIP</span>
        <h2 className="keio-lp-section-title">授業料一覧・スカラシップ制度</h2>
        <p className="keio-section-lead">
          {TUITION_META.asOf}の通常コース月謝です。{TUITION_META.taxNote}
        </p>
      </div>

      {/* HP限定 3大特典バー */}
      <div className="keio-campaign-box" role="region" aria-label="ホームページ限定特典">
        <div className="keio-campaign-head">
          <span className="keio-campaign-pill">ホームページを見た方限定</span>
          <h3 className="keio-campaign-title">
            「ホームページを見た」でお得にスタートできる 3 大特典
          </h3>
        </div>
        <div className="keio-campaign-grid">
          {HP_CAMPAIGN_BENEFITS.map((item) => (
            <div key={item.badge} className="keio-campaign-card">
              <span className="keio-campaign-badge">{item.badge}</span>
              <strong className="keio-campaign-card-title">{item.title}</strong>
              <p className="keio-campaign-card-desc">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 学年タブ切替 */}
      <div className="keio-tuition-tabs" role="tablist" aria-label="学年区分を選択">
        {STAGE_TABS.map((tab, index) => {
          const isActive = stage === tab.key;
          return (
            <button
              key={tab.key}
              ref={(el) => {
                tabRefs.current[tab.key] = el;
              }}
              id={`tuition-tab-${tab.key}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="keio-tuition-tabpanel"
              tabIndex={isActive ? 0 : -1}
              className={`keio-tuition-tab ${isActive ? "is-active" : ""}`}
              onClick={() => setStage(tab.key)}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
            >
              <span className="keio-tuition-tab-label">{tab.label}</span>
              <span className="keio-tuition-tab-sub">{tab.sub}</span>
            </button>
          );
        })}
      </div>

      <p className="keio-tuition-scroll-hint">
        ← 表を左右にスワイプして週1〜週3（各講座）の税込月謝をご確認いただけます →
      </p>

      {/* 学年別 料金テーブル */}
      <div
        id="keio-tuition-tabpanel"
        className="keio-tuition-panel"
        role="tabpanel"
        aria-labelledby={`tuition-tab-${stage}`}
      >
        {stage === "elementary" && (
          <div className="keio-tuition-group-stack">
            {ELEMENTARY_TUITION_GROUPS.map((group) => (
              <ElementaryJuniorTable key={group.gradeLabel} group={group} />
            ))}
          </div>
        )}

        {stage === "junior" && (
          <div className="keio-tuition-group-stack">
            {JUNIOR_TUITION_GROUPS.map((group) => (
              <ElementaryJuniorTable key={group.gradeLabel} group={group} />
            ))}
          </div>
        )}

        {stage === "high" && (
          <div className="keio-tuition-table-card">
            <div className="keio-tuition-card-head">
              <h3 className="keio-tuition-grade-title">高1〜高3・高卒生 通常コース</h3>
              <span className="keio-tuition-grade-note">
                ※一般選抜から総合型・学校推薦型選抜まで対応
              </span>
            </div>
            <div
              className="keio-tuition-scroll"
              role="region"
              aria-label="高校生・高卒生 授業料表"
              tabIndex={0}
            >
              <table className="keio-tuition-table">
                <thead>
                  <tr>
                    <th scope="col">指導形態</th>
                    <th scope="col">1コマ</th>
                    <th scope="col">1講座 週コマ数</th>
                    <th scope="col">教科</th>
                    <th scope="col">1講座</th>
                    <th scope="col">2講座セット</th>
                    <th scope="col" className="is-accent">3講座セット</th>
                  </tr>
                </thead>
                <tbody>
                  {HIGH_TUITION_ROWS.map((row) => (
                    <tr key={row.format}>
                      <th scope="row" className="keio-tuition-format-cell">
                        {row.format}
                      </th>
                      <td>{row.unitMinutes}</td>
                      <td>{row.weeklySessions}</td>
                      <td>{row.subjects}</td>
                      <td className="keio-tuition-price">{row.course1}</td>
                      <td className="keio-tuition-price">{row.course2}</td>
                      <td className="keio-tuition-price is-accent">{row.course3}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* スカラシップ制度（成績優秀者キャッシュバック） */}
      <div className="keio-scholarship-box">
        <div className="keio-scholarship-head">
          <span className="keio-scholarship-badge">SCHOLARSHIP｜成績優秀者応援制度</span>
          <h3 className="keio-scholarship-title">
            頑張る生徒を応援する「スカラシップ制度（実施月の月謝 最大100%キャッシュバック）」
          </h3>
          <p className="keio-scholarship-lead">
            目標に向かって努力し一定の成績基準を達成した生徒には、<strong>模試・テストを実施した月の月謝</strong>から 50%〜100% をキャッシュバックいたします。
          </p>
        </div>
        <div className="keio-scholarship-grid">
          {SCHOLARSHIP_ITEMS.map((item) => (
            <div key={item.target} className="keio-scholarship-card">
              <div className="keio-scholarship-card-head">
                <span className="keio-scholarship-target">{item.target}</span>
                <span className="keio-scholarship-exam">{item.examLabel}</span>
              </div>
              <dl className="keio-scholarship-tiers">
                {item.tiers.map((tier) => (
                  <div
                    key={tier.condition}
                    className={`keio-scholarship-tier-row ${
                      tier.highlight ? "is-highlight" : ""
                    }`}
                  >
                    <dt className="keio-scholarship-cond">{tier.condition}</dt>
                    <dd className="keio-scholarship-benefit">{tier.benefit}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>

      {/* 諸経費・注記 */}
      <div className="keio-tuition-notes-box">
        <h3 className="keio-tuition-notes-title">諸経費・受講に関するご案内</h3>
        <ul className="keio-tuition-notes-list">
          {TUITION_NOTES.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </div>

      {/* 料金表直下の相談ブリッジ CTA */}
      <div className="keio-tuition-cta-bridge">
        <p className="keio-tuition-cta-text">
          お子さまの学年・志望校に合わせた最適なコースと総額のお見積りは、無料学習相談にて丁寧にご案内いたします。LINEから「中2・月謝相談」「無料体験希望」と一言送るだけでもOKです（お正月・夜間も24時間受付）。
        </p>
        <div className="keio-tuition-cta-actions">
          <a
            href={SITE_LINKS.lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="keio-lp-btn keio-lp-btn--line"
          >
            公式 LINE で料金・体験を相談する ↗
          </a>
          <a
            href={SITE_LINKS.phoneHref}
            className="keio-lp-btn keio-lp-btn--secondary"
          >
            電話で問い合わせ（{SITE_LINKS.phoneDisplay}）
          </a>
        </div>
      </div>
    </RevealSection>
  );
}
