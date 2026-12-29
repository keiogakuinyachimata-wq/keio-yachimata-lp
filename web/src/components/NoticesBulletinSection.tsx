"use client";

import { useState } from "react";
import {
  KEIO_NOTICES,
  NOTICE_CATEGORIES,
  type NoticeCategory,
  type NoticeStatusTag,
} from "@/data/noticesData";
import { RevealSection } from "@/components/RevealSection";

function getStatusToneClass(status: NoticeStatusTag): string {
  switch (status) {
    case "重要":
      return "keio-notice-status--important";
    case "受付中":
      return "keio-notice-status--open";
    case "締切間近":
      return "keio-notice-status--urgent";
    case "準備中":
      return "keio-notice-status--prep";
    default:
      return "keio-notice-status--info";
  }
}

const INITIAL_VISIBLE_NOTICES = 3;

export function NoticesBulletinSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<NoticeCategory>("すべて");
  const [showAllNotices, setShowAllNotices] = useState(false);

  // 公開承認済み（published）の項目のみを安全に抽出
  const publishedNotices = KEIO_NOTICES.filter(
    (item) => item.publishState === "published"
  );

  const visibleNotices =
    selectedCategory === "すべて"
      ? publishedNotices
      : publishedNotices.filter((item) => item.category === selectedCategory);

  const shouldCollapse =
    selectedCategory === "すべて" &&
    !showAllNotices &&
    visibleNotices.length > INITIAL_VISIBLE_NOTICES;

  const displayedNotices = shouldCollapse
    ? visibleNotices.slice(0, INITIAL_VISIBLE_NOTICES)
    : visibleNotices;

  const hiddenCount = Math.max(
    0,
    visibleNotices.length - INITIAL_VISIBLE_NOTICES
  );

  return (
    <RevealSection id="keio-notices" className="keio-lp-section" delayMs={35}>
      <div className="keio-section-head">
        <span className="keio-section-eyebrow">NOTICES & EVENTS</span>
        <h2 id="lp-notices-heading" className="keio-lp-section-title">
          慶桜学院からのお知らせ
        </h2>
        <p className="keio-section-lead">
          模試・季節講習・英検／数検対策・キャリアセミナーなど、塾内行事や重要なお知らせをまとめて確認できます。
        </p>
      </div>

      {/* カテゴリフィルタ */}
      <div
        className="keio-notice-filters"
        role="group"
        aria-label="お知らせカテゴリの絞り込み"
      >
        {NOTICE_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              className={`keio-notice-filter-btn ${
                isActive ? "is-active" : ""
              }`}
              aria-pressed={isActive}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* 掲示板リスト */}
      {displayedNotices.length > 0 ? (
        <>
          <div className="keio-notice-list">
            {displayedNotices.map((notice) => (
              <details key={notice.id} className="keio-notice-item">
                <summary className="keio-notice-summary">
                  <div className="keio-notice-meta">
                    <span
                      className={`keio-notice-status ${getStatusToneClass(
                        notice.statusTag
                      )}`}
                    >
                      {notice.statusTag}
                    </span>
                    <span className="keio-notice-category">
                      {notice.category}
                    </span>
                    <time
                      className="keio-notice-date"
                      dateTime={notice.updatedAt}
                    >
                      {notice.updatedAt}
                    </time>
                  </div>
                  <div className="keio-notice-head-row">
                    <h3 className="keio-notice-title">{notice.title}</h3>
                    <span className="keio-notice-toggle-hint" aria-hidden="true">
                      詳細を見る
                    </span>
                  </div>
                  <p className="keio-notice-lead">{notice.summary}</p>
                </summary>

                <div className="keio-notice-body">
                  <dl className="keio-notice-facts">
                    <div className="keio-notice-fact-row">
                      <dt>対象</dt>
                      <dd>{notice.target}</dd>
                    </div>
                    <div className="keio-notice-fact-row">
                      <dt>日程・時期</dt>
                      <dd>{notice.schedule}</dd>
                    </div>
                    <div className="keio-notice-fact-row">
                      <dt>申込期限</dt>
                      <dd>{notice.deadline}</dd>
                    </div>
                  </dl>

                  {notice.details.length > 0 && (
                    <ul className="keio-notice-points">
                      {notice.details.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  )}

                  <p className="keio-notice-apply">
                    <strong>お申し込み・確認方法：</strong>
                    {notice.howToApply}
                  </p>
                </div>
              </details>
            ))}
          </div>

          {selectedCategory === "すべて" && hiddenCount > 0 && (
            <div className="keio-notice-more-wrap">
              <button
                type="button"
                className="keio-notice-more-btn keio-tap-feedback"
                aria-expanded={showAllNotices}
                onClick={() => setShowAllNotices((prev) => !prev)}
              >
                {showAllNotices
                  ? "最新3件のみ表示に戻す −"
                  : `その他のお知らせ・常設案内を見る（＋${hiddenCount}件）`}
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="keio-notice-empty">
          <p>
            現在、「{selectedCategory}」カテゴリの公開中のお知らせは準備中です。日程が確定次第、こちらへ掲載いたします。
          </p>
        </div>
      )}
    </RevealSection>
  );
}
