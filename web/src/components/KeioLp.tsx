"use client";

import { useRef, useState } from "react";
import { LP_DATA, type AudienceKey } from "@/data/lpData";
import { SITE_LINKS, resolveSafeHref } from "@/config/siteLinks";
import { Hero3DStage } from "@/components/web3d/Hero3DStage";
import { RevealSection } from "@/components/RevealSection";
import { YouTubeIntroSection } from "@/components/YouTubeIntroSection";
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

        {/* 八の字スパイラル学習カリキュラム 視覚ガイド（公式コースロゴ付き） */}
        <RevealSection className="keio-spiral-banner">
          <div className="keio-spiral-node">
            <div className="keio-spiral-node-head">
              <img
                src="/images/logos/keio-systematic-logo.webp"
                alt="慶桜学院 系統学習コース ロゴ"
                width={84}
                height={84}
                className="keio-pillar-logo"
                loading="lazy"
                decoding="async"
              />
              <div>
                <span className="keio-spiral-tag">PILLAR 01</span>
                <h2 className="keio-spiral-heading">系統学習コース</h2>
              </div>
            </div>
            <p className="keio-spiral-desc">
              科学的学習法 × 問題解決型指導で、揺るがない基礎学力と認知能力を養成。
            </p>
          </div>
          <div className="keio-spiral-connector" aria-hidden="true">
            <span className="keio-spiral-orbit">
              <span className="keio-spiral-infinity">∞</span>
            </span>
            <span className="keio-spiral-loop-label">八の字スパイラル</span>
          </div>
          <div className="keio-spiral-node keio-spiral-node--accent">
            <div className="keio-spiral-node-head">
              <img
                src="/images/logos/keio-inquiry-logo.webp"
                alt="慶桜学院 科学探究・キャリア探究 HATSUGA QUEST EDUCATION ロゴ"
                width={72}
                height={108}
                className="keio-pillar-logo keio-pillar-logo--tall"
                loading="lazy"
                decoding="async"
              />
              <div>
                <span className="keio-spiral-tag">
                  PILLAR 02｜HATSUGA QUEST EDUCATION
                </span>
                <h2 className="keio-spiral-heading">科学探究・キャリア探究</h2>
              </div>
            </div>
            <p className="keio-spiral-desc">
              科学的探究 × キャリア探究で、答えのない問いに挑む主体性と非認知能力を養成。
            </p>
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
