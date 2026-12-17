"use client";

import { useRef, useState } from "react";
import { LP_DATA, type AudienceKey } from "@/data/lpData";
import { SITE_LINKS, resolveSafeHref } from "@/config/siteLinks";
import { Hero3DStage } from "@/components/web3d/Hero3DStage";
import { RevealSection } from "@/components/RevealSection";
import { YouTubeIntroSection } from "@/components/YouTubeIntroSection";
import { NoticesBulletinSection } from "@/components/NoticesBulletinSection";
import { ExamCalendarSection } from "@/components/ExamCalendarSection";
import type { LatestYouTubeVideo } from "@/lib/youtubeFeed";

interface KeioLpProps {
  latestVideo?: LatestYouTubeVideo | null;
}

export function KeioLp({ latestVideo = null }: KeioLpProps) {
  const [audience, setAudience] = useState<AudienceKey>("student");
  const titleRef = useRef<HTMLHeadingElement>(null);
  const data = LP_DATA[audience];
  const primaryCtaLink = resolveSafeHref(
    SITE_LINKS.trialAccountApplyUrl,
    "#keio-flow"
  );
  const loginLink = resolveSafeHref(
    SITE_LINKS.trialAccountLoginUrl,
    "#keio-flow"
  );

  const handleSelectAudience = (nextAudience: AudienceKey) => {
    setAudience(nextAudience);
    // タブ切替後に見出しへフォーカスを移動（スクロール位置は維持）
    requestAnimationFrame(() => {
      const el = titleRef.current;
      if (!el) return;
      try {
        el.focus({ preventScroll: true });
      } catch {
        // preventScroll 未サポート環境向けフォールバック
        el.focus();
      }
    });
  };

  return (
    <div className="keio-page-shell">
      {/* スティッキー表示対象切替バー */}
      <header className="keio-header">
        <div
          className="keio-lp-audience-bar"
          role="region"
          aria-label="表示対象の切り替え"
        >
          <div className="keio-brand-block">
            <img
              src="/images/logos/keio-main-logo.webp"
              alt="理系・文系総合進学塾 慶桜学院 ロゴ"
              width={40}
              height={40}
              className="keio-header-logo"
              decoding="async"
            />
            <div className="keio-brand-texts">
              <span className="keio-brand-sub">理系・文系総合進学塾</span>
              <span className="keio-lp-audience-label">
                慶桜学院（八街市エリア対応）
              </span>
            </div>
          </div>
          <div className="keio-lp-tabs" role="tablist">
            <button
              id="tab-student"
              type="button"
              className="keio-lp-tab"
              role="tab"
              aria-selected={audience === "student"}
              data-audience="student"
              onClick={() => handleSelectAudience("student")}
            >
              生徒向け
            </button>
            <button
              id="tab-parent"
              type="button"
              className="keio-lp-tab"
              role="tab"
              aria-selected={audience === "parent"}
              data-audience="parent"
              onClick={() => handleSelectAudience("parent")}
            >
              保護者向け
            </button>
          </div>
        </div>
      </header>

      <main className="keio-lp-wrap">
        {/* 視覚的目印（Differentiation Anchor）：ページ全体を縦貫する∞スパイラル軌道ライン */}
        <div className="keio-spiral-rail" aria-hidden="true">
          <span className="keio-spiral-rail-progress" />
        </div>

        {/* ダイナミック Web3D ヒーローセクション */}
        <section className="keio-lp-hero" aria-live="polite">
          <Hero3DStage audience={audience} />
          <div className="keio-hero-scrim" aria-hidden="true" />
          <div className="keio-hero-content">
            <span id="lp-badge" className="keio-lp-badge">
              {data.badge}
            </span>
            <h1
              id="lp-hero-title"
              ref={titleRef}
              className="keio-lp-hero-title"
              tabIndex={-1}
            >
              {data.heroTitle}
            </h1>
            <p id="lp-hero-sub" className="keio-lp-hero-sub">
              {data.heroSub}
            </p>
            <div className="keio-lp-cta-group">
              <a
                id="lp-cta-primary"
                className="keio-lp-btn keio-lp-btn--primary"
                href={primaryCtaLink.href}
                target={primaryCtaLink.isExternal ? "_blank" : undefined}
                rel={
                  primaryCtaLink.isExternal ? "noopener noreferrer" : undefined
                }
                data-section="flow"
              >
                {data.ctaPrimary}
              </a>
              <a
                id="lp-cta-secondary"
                className="keio-lp-btn keio-lp-btn--secondary"
                href="#keio-courses"
                data-section="courses"
              >
                {data.ctaSecondary}
              </a>
            </div>
            <p className="keio-cta-note keio-cta-note--hero">{data.ctaNote}</p>
          </div>
        </section>

        {/* ページ内クイックナビゲーション（モバイル44pxタップ最適化・JSゼロ） */}
        <nav className="keio-quick-nav" aria-label="ページ内ショートカット">
          <a href="#keio-spiral" className="keio-quick-nav-link">
            八の字カリキュラム
          </a>
          <a href="#keio-notices" className="keio-quick-nav-link">
            お知らせ
          </a>
          <a href="#keio-exam-calendar" className="keio-quick-nav-link">
            テスト・模試日程
          </a>
          <a
            href="#keio-flow"
            className="keio-quick-nav-link keio-quick-nav-link--accent"
          >
            体験・相談の流れ
          </a>
        </nav>

        {/* ② 共感と壁（ストーリーブランディング：主役の不安を受け止める） */}
        <RevealSection
          id="keio-empathy"
          className="keio-lp-section"
          delayMs={20}
        >
          <div className="keio-section-head">
            <span className="keio-section-eyebrow">WE UNDERSTAND</span>
            <h2 className="keio-lp-section-title">{data.empathyHeading}</h2>
            <p className="keio-section-lead">{data.empathyLead}</p>
          </div>
          <div className="keio-empathy-grid">
            {data.empathyItems.map((item, idx) => (
              <article
                key={item.tag}
                className="keio-empathy-card"
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <span className="keio-empathy-tag">{item.tag}</span>
                <p className="keio-empathy-worry">{item.worry}</p>
                <p className="keio-empathy-answer">{item.guideAnswer}</p>
              </article>
            ))}
          </div>
        </RevealSection>

        {/* 八の字スパイラル学習カリキュラム 視覚ガイド（∞多重リング＋公式ロゴ円形メダリオン） */}
        <RevealSection id="keio-spiral" className="keio-spiral-banner">
          <div className="keio-spiral-visual">
            {/* デスクトップ用：左右の円を滑らかに結ぶ3重「∞（八の字）」軌道SVG */}
            <svg
              className="keio-spiral-svg"
              viewBox="0 0 920 340"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="keio-infinity-grad-outer"
                  x1="40"
                  y1="170"
                  x2="880"
                  y2="170"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#8db4e8" stopOpacity="0.45" />
                  <stop offset="46%" stopColor="#94a3b8" stopOpacity="0.32" />
                  <stop offset="54%" stopColor="#d9b26f" stopOpacity="0.36" />
                  <stop offset="100%" stopColor="#efc77a" stopOpacity="0.52" />
                </linearGradient>
                <linearGradient
                  id="keio-infinity-grad-mid"
                  x1="60"
                  y1="170"
                  x2="860"
                  y2="170"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#6c9ce0" stopOpacity="0.62" />
                  <stop offset="48%" stopColor="#a0b0cc" stopOpacity="0.48" />
                  <stop offset="52%" stopColor="#d8b578" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#eab85e" stopOpacity="0.68" />
                </linearGradient>
                <linearGradient
                  id="keio-infinity-grad-inner"
                  x1="80"
                  y1="170"
                  x2="840"
                  y2="170"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#a8c7f0" stopOpacity="0.52" />
                  <stop offset="50%" stopColor="#cbd5e1" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#f4d494" stopOpacity="0.58" />
                </linearGradient>
              </defs>

              {/* 外側・中間・内側の3重∞ループ軌道 */}
              <path
                d="M 460 170 C 402 68, 326 16, 232 16 C 122 16, 46 84, 46 170 C 46 256, 122 324, 232 324 C 326 324, 402 272, 460 170 C 518 68, 594 16, 688 16 C 798 16, 874 84, 874 170 C 874 256, 798 324, 688 324 C 594 324, 518 272, 460 170 Z"
                stroke="url(#keio-infinity-grad-outer)"
                strokeWidth="3.5"
              />
              <path
                d="M 460 170 C 404 78, 328 28, 234 28 C 132 28, 60 91, 60 170 C 60 249, 132 312, 234 312 C 328 312, 404 262, 460 170 C 516 78, 592 28, 686 28 C 788 28, 860 91, 860 170 C 860 249, 788 312, 686 312 C 592 312, 516 262, 460 170 Z"
                stroke="url(#keio-infinity-grad-mid)"
                strokeWidth="6"
              />
              <path
                d="M 460 170 C 406 88, 332 42, 236 42 C 142 42, 74 99, 74 170 C 74 241, 142 298, 236 298 C 332 298, 406 252, 460 170 C 514 88, 588 42, 684 42 C 778 42, 846 99, 846 170 C 846 241, 778 298, 684 298 C 588 298, 514 252, 460 170 Z"
                stroke="url(#keio-infinity-grad-inner)"
                strokeWidth="2.5"
              />
            </svg>

            {/* 左メダリオン：PILLAR 01 系統学習コース */}
            <div className="keio-spiral-medallion keio-spiral-medallion--blue">
              <img
                src="/images/logos/keio-systematic-logo.webp"
                alt="慶桜学院 系統学習コース ロゴ"
                width={116}
                height={116}
                className="keio-pillar-logo"
                loading="lazy"
                decoding="async"
              />
              <span className="keio-spiral-tag">PILLAR 01</span>
              <h2 className="keio-spiral-heading">系統学習コース</h2>
            </div>

            {/* 中央メダリオン：∞ 八の字スパイラル */}
            <div className="keio-spiral-connector" aria-hidden="true">
              <span className="keio-spiral-orbit">
                <span className="keio-spiral-infinity">∞</span>
                <span className="keio-spiral-loop-label">八の字スパイラル</span>
              </span>
            </div>

            {/* 右メダリオン：PILLAR 02 科学探究・キャリア探究 */}
            <div className="keio-spiral-medallion keio-spiral-medallion--gold">
              <img
                src="/images/logos/keio-inquiry-logo.webp"
                alt="慶桜学院 科学探究・キャリア探究 HATSUGA QUEST EDUCATION ロゴ"
                width={104}
                height={128}
                className="keio-pillar-logo keio-pillar-logo--tall"
                loading="lazy"
                decoding="async"
              />
              <span className="keio-spiral-tag">
                PILLAR 02｜HATSUGA QUEST EDUCATION
              </span>
              <h2 className="keio-spiral-heading">科学探究・キャリア探究</h2>
            </div>
          </div>

          {/* 下段：2カラム説明カード */}
          <div className="keio-spiral-desc-grid">
            <div className="keio-spiral-desc-card keio-spiral-desc-card--blue">
              <span className="keio-spiral-desc-label">PILLAR 01</span>
              <p className="keio-spiral-desc">
                科学的学習法 × 問題解決型指導で、揺るがない基礎学力と認知能力を養成。
              </p>
            </div>
            <div className="keio-spiral-desc-card keio-spiral-desc-card--gold">
              <span className="keio-spiral-desc-label">PILLAR 02</span>
              <p className="keio-spiral-desc">
                科学的探究 × キャリア探究で、答えのない問いに挑む主体性と非認知能力を養成。
              </p>
            </div>
          </div>
        </RevealSection>

        {/* 学びの3つの特徴 */}
        <RevealSection id="keio-features" className="keio-lp-section">
          <div className="keio-section-head">
            <span className="keio-section-eyebrow">CURRICULUM FEATURES</span>
            <h2 id="lp-features-heading" className="keio-lp-section-title">
              {data.featuresHeading}
            </h2>
          </div>
          <div id="lp-features-grid" className="keio-lp-grid">
            {data.features.map((item, idx) => (
              <article
                key={item.title}
                className="keio-lp-card"
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <span className="keio-card-index" aria-hidden="true">
                  0{idx + 1}
                </span>
                <h3 className="keio-lp-card-title">{item.title}</h3>
                <p>{item.p1}</p>
                <p>{item.p2}</p>
              </article>
            ))}
          </div>
        </RevealSection>

        {/* 対象学年・コース案内 */}
        <RevealSection
          id="keio-courses"
          className="keio-lp-section"
          delayMs={40}
        >
          <div className="keio-section-head">
            <span className="keio-section-eyebrow">COURSES & GRADES</span>
            <h2 id="lp-courses-heading" className="keio-lp-section-title">
              {data.coursesHeading}
            </h2>
            <p className="keio-section-lead">{data.coursesLead}</p>
          </div>
          <div className="keio-course-grid">
            {data.courses.map((course, idx) => (
              <article
                key={course.gradeLabel}
                className="keio-course-card"
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className="keio-course-top">
                  <span className="keio-course-grade">{course.gradeLabel}</span>
                  <span className="keio-course-tag">{course.focusTag}</span>
                </div>
                <h3 className="keio-course-title">{course.title}</h3>
                <p className="keio-course-summary">{course.summary}</p>
                <ul className="keio-course-points">
                  {course.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </RevealSection>

        {/* 慶桜学院からのお知らせ掲示板（模試・季節講習・英検/数検・キャリアセミナー等） */}
        <NoticesBulletinSection />

        {/* 定期テスト・実力テスト・模試カレンダー */}
        <ExamCalendarSection />

        {/* 公式 YouTube 紹介動画セクション（公開動画を自動検出） */}
        <YouTubeIntroSection latestVideo={latestVideo} />

        {/* ⑤ 変化のビジョン（ストーリーブランディング：Before -> After） */}
        <RevealSection
          id="keio-vision"
          className="keio-lp-section"
          delayMs={45}
        >
          <div className="keio-section-head">
            <span className="keio-section-eyebrow">VISION OF CHANGE</span>
            <h2 className="keio-lp-section-title">{data.visionHeading}</h2>
            <p className="keio-section-lead">{data.visionLead}</p>
          </div>
          <div className="keio-vision-grid">
            {data.visionItems.map((item, idx) => (
              <article
                key={item.beforeText}
                className="keio-vision-card"
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className="keio-vision-before">
                  <span className="keio-vision-badge keio-vision-badge--before">
                    {item.beforeLabel}
                  </span>
                  <p>{item.beforeText}</p>
                </div>
                <div className="keio-vision-arrow" aria-hidden="true">
                  ↓
                </div>
                <div className="keio-vision-after">
                  <span className="keio-vision-badge keio-vision-badge--after">
                    {item.afterLabel}
                  </span>
                  <p>{item.afterText}</p>
                </div>
              </article>
            ))}
          </div>
        </RevealSection>

        {/* 体験・入塾までの流れ（体験生用アカウント連携） */}
        <RevealSection id="keio-flow" className="keio-lp-section" delayMs={50}>
          <div className="keio-section-head">
            <span className="keio-section-eyebrow">
              TRIAL & ONBOARDING FLOW
            </span>
            <h2 id="lp-flow-heading" className="keio-lp-section-title">
              {data.flowHeading}
            </h2>
            <p className="keio-section-lead">{data.flowLead}</p>
          </div>
          <ol className="keio-flow-grid">
            {data.flowSteps.map((step) => (
              <li
                key={step.stepNumber}
                className={`keio-flow-card ${
                  step.highlight ? "keio-flow-card--featured" : ""
                }`}
              >
                <span className="keio-flow-step-badge">{step.stepNumber}</span>
                <h3 className="keio-flow-title">{step.title}</h3>
                <p className="keio-flow-desc">{step.description}</p>
                {step.highlight && (
                  <p className="keio-flow-highlight">{step.highlight}</p>
                )}
              </li>
            ))}
          </ol>
          {loginLink.isExternal && (
            <div className="keio-flow-account-note">
              <a
                className="keio-lp-btn keio-lp-btn--ghost-dark"
                href={loginLink.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                すでに体験生アカウントをお持ちの方（ログイン）
              </a>
            </div>
          )}
        </RevealSection>

        {/* よくある質問 */}
        <RevealSection id="keio-faq" className="keio-lp-section" delayMs={60}>
          <div className="keio-section-head">
            <span className="keio-section-eyebrow">QUESTIONS & ANSWERS</span>
            <h2 id="lp-faq-heading" className="keio-lp-section-title">
              {data.faqHeading}
            </h2>
          </div>
          <div id="lp-faq-list" className="keio-lp-faq-list">
            {data.faqs.map((faq) => (
              <div key={faq.q} className="keio-lp-faq-item">
                <h3 className="keio-lp-faq-q">{faq.q}</h3>
                <p className="keio-lp-faq-a">{faq.a}</p>
              </div>
            ))}
          </div>
        </RevealSection>

        {/* 下部アクション導線 */}
        <RevealSection className="keio-bottom-cta" delayMs={80}>
          <div className="keio-bottom-cta-inner">
            <p className="keio-bottom-cta-eyebrow">NEXT STEP</p>
            <h2 className="keio-bottom-cta-title">
              {audience === "student"
                ? "自分のペースで、「わかる」と「おもしろい」を始めよう。"
                : "基礎学力と将来の主体性、どちらも大切にする学びをご案内します。"}
            </h2>
            <div className="keio-lp-cta-group keio-bottom-cta-actions">
              <a
                className="keio-lp-btn keio-lp-btn--primary"
                href={primaryCtaLink.href}
                target={primaryCtaLink.isExternal ? "_blank" : undefined}
                rel={
                  primaryCtaLink.isExternal ? "noopener noreferrer" : undefined
                }
                data-section="flow"
              >
                {data.ctaPrimary}
              </a>
              <button
                type="button"
                className="keio-lp-btn keio-lp-btn--ghost-dark"
                onClick={() =>
                  handleSelectAudience(
                    audience === "student" ? "parent" : "student"
                  )
                }
              >
                {audience === "student"
                  ? "保護者向けのご案内を見る"
                  : "生徒向けのご案内を見る"}
              </button>
            </div>
            <p className="keio-cta-note keio-cta-note--bottom">
              {data.ctaNote}
            </p>
          </div>
        </RevealSection>
      </main>

      <footer className="keio-footer">
        <div className="keio-footer-brand">
          <img
            src="/images/logos/keio-main-logo.webp"
            alt="理系・文系総合進学塾 慶桜学院 ロゴ"
            width={48}
            height={48}
            className="keio-footer-logo"
            loading="lazy"
            decoding="async"
          />
          <p className="keio-footer-name">理系・文系総合進学塾 慶桜学院</p>
        </div>
        <nav className="keio-footer-sns" aria-label="公式SNSリンク">
          <a
            href={SITE_LINKS.youtubeChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="keio-footer-sns-link"
          >
            公式 YouTube
          </a>
          <span aria-hidden="true">／</span>
          <a
            href={SITE_LINKS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="keio-footer-sns-link"
          >
            公式 Instagram（{SITE_LINKS.instagramHandle}）
          </a>
        </nav>
        <p className="keio-footer-copy">
          © {new Date().getFullYear()} 慶桜学院（八街市エリア対応）
        </p>
      </footer>
    </div>
  );
}
