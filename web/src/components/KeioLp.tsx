"use client";

import { useRef, useState } from "react";
import { LP_DATA, type AudienceKey } from "@/data/lpData";
import { SITE_LINKS, resolveSafeHref } from "@/config/siteLinks";
import { Hero3DStage } from "@/components/web3d/Hero3DStage";
import { RevealSection } from "@/components/RevealSection";
import { YouTubeIntroSection } from "@/components/YouTubeIntroSection";
import { NoticesBulletinSection } from "@/components/NoticesBulletinSection";
import { ExamCalendarSection } from "@/components/ExamCalendarSection";
import SchoolStrengthsSection from "@/components/SchoolStrengthsSection";
import TuitionSection from "@/components/TuitionSection";
import AccessContactSection from "@/components/AccessContactSection";
import { FloatingNavControls } from "@/components/FloatingNavControls";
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
            <div className="keio-hero-badges">
              <span id="lp-badge" className="keio-lp-badge">
                {data.badge}
              </span>
              <span className="keio-hero-cert-pill">
                全国学習塾協会 学習塾認証AAA（{SITE_LINKS.certificationNumber}）取得
              </span>
            </div>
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

        {/* ページ内クイックナビゲーション（横スクロールなし・メニューボタン一覧） */}
        <nav className="keio-quick-nav" aria-label="ページ内メニュー">
          <div className="keio-quick-nav-head">
            <span className="keio-quick-nav-eyebrow">MENU</span>
            <span className="keio-quick-nav-caption">
              知りたい項目をタップして移動できます
            </span>
          </div>
          <div className="keio-quick-nav-grid">
            <a href="#keio-spiral" className="keio-quick-nav-link">
              <span>八の字カリキュラム</span>
              <span className="keio-quick-nav-arrow" aria-hidden="true">
                ↓
              </span>
            </a>
            <a href="#keio-formats" className="keio-quick-nav-link">
              <span>指導形態・サポート</span>
              <span className="keio-quick-nav-arrow" aria-hidden="true">
                ↓
              </span>
            </a>
            <a href="#keio-tuition" className="keio-quick-nav-link">
              <span>授業料一覧</span>
              <span className="keio-quick-nav-arrow" aria-hidden="true">
                ↓
              </span>
            </a>
            <a href="#keio-voices" className="keio-quick-nav-link">
              <span>合格体験談</span>
              <span className="keio-quick-nav-arrow" aria-hidden="true">
                ↓
              </span>
            </a>
            <a href="#keio-exam-calendar" className="keio-quick-nav-link">
              <span>テスト・入試日程</span>
              <span className="keio-quick-nav-arrow" aria-hidden="true">
                ↓
              </span>
            </a>
            <a href="#keio-notices" className="keio-quick-nav-link">
              <span>お知らせ</span>
              <span className="keio-quick-nav-arrow" aria-hidden="true">
                ↓
              </span>
            </a>
            <a
              href="#keio-access"
              className="keio-quick-nav-link keio-quick-nav-link--accent"
            >
              <span>アクセス・無料相談</span>
              <span className="keio-quick-nav-arrow" aria-hidden="true">
                ↓
              </span>
            </a>
          </div>
        </nav>

        {/* ② 共感と壁（非対称2カラム・箱を排したエディトリアル構成） */}
        <RevealSection
          id="keio-empathy"
          className="keio-lp-section keio-ed-split-section"
          delayMs={20}
        >
          <div className="keio-ed-split-head">
            <span className="keio-section-eyebrow">WE UNDERSTAND</span>
            <h2 className="keio-lp-section-title">{data.empathyHeading}</h2>
            <p className="keio-section-lead">{data.empathyLead}</p>
          </div>
          <div className="keio-ed-empathy-list">
            {data.empathyItems.map((item, idx) => (
              <article key={item.tag} className="keio-ed-empathy-row">
                <div className="keio-ed-empathy-meta">
                  <span className="keio-ed-index" aria-hidden="true">
                    0{idx + 1}
                  </span>
                  <span className="keio-ed-tag">{item.tag}</span>
                </div>
                <div className="keio-ed-empathy-body">
                  <p className="keio-ed-worry">{item.worry}</p>
                  <p className="keio-ed-answer">{item.guideAnswer}</p>
                </div>
              </article>
            ))}
          </div>
        </RevealSection>

        {/* 基本情報クイックカード（旧式寄り・迷わず到達）＋ 開閉式「指導方針はコチラ」 */}
        <RevealSection id="keio-quick-info" className="keio-lp-section">
          <div className="keio-section-head">
            <span className="keio-section-eyebrow">QUICK GUIDE</span>
            <h2 className="keio-lp-section-title">
              まずは知りたい4つの基本情報
            </h2>
            <p className="keio-section-lead">
              料金・指導形態・通いやすさ・最新のお知らせをひと目で確認できます。詳しい指導方針は下のボタンからいつでも開けます。
            </p>
          </div>

          <div className="keio-quick-info-grid">
            <article className="keio-quick-info-card">
              <span className="keio-quick-info-kicker">01 / 料金の目安</span>
              <h3 className="keio-quick-info-title">
                小・中・高の税込月謝を全公開
              </h3>
              <p className="keio-quick-info-text">
                HP経由なら入塾費用無料・年間通常授業料5%引き。無料体験（最大6回）から始められます。
              </p>
              <a href="#keio-tuition" className="keio-quick-info-link">
                授業料一覧を見る →
              </a>
            </article>

            <article className="keio-quick-info-card">
              <span className="keio-quick-info-kicker">02 / 選べる指導形態</span>
              <h3 className="keio-quick-info-title">
                個人・個別・少人数の3タイプ
              </h3>
              <p className="keio-quick-info-text">
                完全1対1個人・個別（1:2〜3）・少人数（1:4〜10）。性格や目標に合う形を選べます。
              </p>
              <a href="#keio-formats" className="keio-quick-info-link">
                指導形態・サポートを見る →
              </a>
            </article>

            <article className="keio-quick-info-card">
              <span className="keio-quick-info-kicker">03 / 通いやすさ・対策</span>
              <h3 className="keio-quick-info-title">
                送迎バス・毎日自習室・テスト対策
              </h3>
              <p className="keio-quick-info-text">
                無料送迎バス・自習室毎日開放・公式LINE質問対応。各中学の定期テスト対策は土日8:55〜17:05（計4日間）実施。
              </p>
              <a href="#keio-exam-calendar" className="keio-quick-info-link">
                テスト・入試日程を見る →
              </a>
            </article>

            <article className="keio-quick-info-card">
              <span className="keio-quick-info-kicker">04 / 最新のお知らせ</span>
              <h3 className="keio-quick-info-title">
                講習・テスト対策・模試のご案内
              </h3>
              <p className="keio-quick-info-text">
                八街エリアの中学校定期テスト対策講座や季節講習、模試日程を最新順に掲載しています。
              </p>
              <a href="#keio-notices" className="keio-quick-info-link">
                お知らせ掲示板を見る →
              </a>
            </article>
          </div>

          {/* 開閉式「指導方針はコチラ」（初期折りたたみ・軽量 details 要素） */}
          <details className="keio-policy-accordion">
            <summary className="keio-policy-summary">
              <div className="keio-policy-summary-text">
                <span className="keio-policy-badge">指導方針はコチラ</span>
                <strong className="keio-policy-heading">
                  なぜ慶桜学院は「自分で解ける」まで伸びるのか
                </strong>
                <span className="keio-policy-oneliner">
                  定期テスト・入試で得点する「系統学習」と、学ぶ意欲を育てる「探究学習」を行き来する八の字スパイラル学習。
                </span>
              </div>
              <span className="keio-policy-toggle" aria-hidden="true" />
            </summary>

            <div className="keio-policy-body">
              <div className="keio-policy-points">
                <div className="keio-policy-point">
                  <h4>1. 系統学習（基礎学力と「自力再現」）</h4>
                  <p>
                    先回りして教えすぎず、「なんとなくわかった」で次へ進みません。科学的学習法と問題解決型指導で、自分の力で解けるまで見届けます。
                  </p>
                </div>
                <div className="keio-policy-point">
                  <h4>2. 探究学習（主体性と学ぶ楽しさ）</h4>
                  <p>
                    答えのない問いに挑む科学探究・キャリア探究を通じて、「なぜ？知りたい！」という学ぶ喜びと将来の目標を育てます。
                  </p>
                </div>
                <div className="keio-policy-point">
                  <h4>3. 伴走する面倒見の良さ</h4>
                  <p>
                    気合や根性だけに頼らず、学習計画・毎日使える自習室・公式LINE質問・定期テスト対策4日間の「仕組み」で毎日の勉強を支えます。
                  </p>
                </div>
              </div>
              <div className="keio-policy-next-steps">
                <a href="#keio-tuition" className="keio-policy-step-link">
                  料金へ戻る
                </a>
                <a href="#keio-exam-calendar" className="keio-policy-step-link">
                  テスト日程を見る
                </a>
                <a
                  href="#keio-access"
                  className="keio-policy-step-link keio-policy-step-link--accent"
                >
                  体験・相談の日程を確認 →
                </a>
              </div>
            </div>
          </details>
        </RevealSection>

        {/* 八の字スパイラル学習カリキュラム 視覚ガイド（真円弧3重∞ベルト＋中心一致メダリオン） */}
        <RevealSection id="keio-spiral" className="keio-spiral-banner">
          <div className="keio-spiral-intro">
            <span className="keio-section-eyebrow">LEARNING MODEL</span>
            <h2 className="keio-spiral-title">
              「わかる・解ける」と「なぜ？知りたい！」を行き来する、八の字スパイラル学習
            </h2>
            <p className="keio-spiral-lead">
              テストや入試で確実に得点する「系統学習」と、身近な疑問や将来を考える「探究学習」。
              この2つを∞（八の字）のように行き来することで、知識がしっかり定着し、「もっと学びたい」という意欲と自分で考える力が自然と育ちます。
            </p>
          </div>

          <div className="keio-spiral-visual">
            {/* 真円弧＋接線交差で1pxも歪まない3重「∞（八の字）」軌道SVG（viewBox 960x400） */}
            <svg
              className="keio-spiral-svg"
              viewBox="0 0 960 400"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="keio-infinity-grad-outer"
                  x1="62"
                  y1="200"
                  x2="898"
                  y2="200"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#8db4e8" stopOpacity="0.52" />
                  <stop offset="46%" stopColor="#b0c2de" stopOpacity="0.42" />
                  <stop offset="54%" stopColor="#dfbe83" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#efc77a" stopOpacity="0.58" />
                </linearGradient>
                <linearGradient
                  id="keio-infinity-grad-mid"
                  x1="80"
                  y1="200"
                  x2="880"
                  y2="200"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#6c9ce0" stopOpacity="0.65" />
                  <stop offset="47%" stopColor="#a4b6d4" stopOpacity="0.52" />
                  <stop offset="53%" stopColor="#dfb97a" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#eab85e" stopOpacity="0.72" />
                </linearGradient>
                <linearGradient
                  id="keio-infinity-grad-inner"
                  x1="98"
                  y1="200"
                  x2="862"
                  y2="200"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#a8c7f0" stopOpacity="0.58" />
                  <stop offset="50%" stopColor="#d4dce8" stopOpacity="0.42" />
                  <stop offset="100%" stopColor="#f4d494" stopOpacity="0.64" />
                </linearGradient>
              </defs>

              {/* 外側（r=188）・中間（r=170）・内側（r=152）の真円弧∞ベルト */}
              <path
                d="M 403.7 91.7 L 556.3 308.3 A 188 188 0 1 0 556.3 91.7 L 403.7 308.3 A 188 188 0 1 1 403.7 91.7 Z"
                stroke="url(#keio-infinity-grad-outer)"
                strokeWidth="3.2"
              />
              <path
                d="M 375.7 85.5 L 584.3 314.5 A 170 170 0 1 0 584.3 85.5 L 375.7 314.5 A 170 170 0 1 1 375.7 85.5 Z"
                stroke="url(#keio-infinity-grad-mid)"
                strokeWidth="8.5"
              />
              <path
                d="M 350.5 85.9 L 609.5 314.1 A 152 152 0 1 0 609.5 85.9 L 350.5 314.1 A 152 152 0 1 1 350.5 85.9 Z"
                stroke="url(#keio-infinity-grad-inner)"
                strokeWidth="3.2"
              />
            </svg>

            {/* 左円メダリオン（中心 250/960 = 26.04%, 50%）：系統学習コース */}
            <div className="keio-spiral-medallion keio-spiral-medallion--blue">
              <img
                src="/images/logos/keio-systematic-logo.webp"
                alt="慶桜学院 系統学習コース ロゴ"
                width={132}
                height={132}
                className="keio-pillar-logo"
                loading="lazy"
                decoding="async"
              />
              <h3 className="keio-spiral-heading">系統学習コース</h3>
            </div>

            {/* 中央交差メダリオン（中心 50%, 50%）：∞ 八の字スパイラル */}
            <div className="keio-spiral-connector" aria-hidden="true">
              <span className="keio-spiral-orbit">
                <span className="keio-spiral-infinity">∞</span>
                <span className="keio-spiral-loop-label">八の字スパイラル</span>
              </span>
            </div>

            {/* 右円メダリオン（中心 710/960 = 73.96%, 50%）：科学探究・キャリア探究 */}
            <div className="keio-spiral-medallion keio-spiral-medallion--gold">
              <img
                src="/images/logos/keio-inquiry-logo.webp"
                alt="慶桜学院 科学探究・キャリア探究 HATSUGA QUEST EDUCATION ロゴ"
                width={116}
                height={138}
                className="keio-pillar-logo keio-pillar-logo--tall"
                loading="lazy"
                decoding="async"
              />
              <span className="keio-spiral-tag">
                HATSUGA QUEST EDUCATION
              </span>
              <h3 className="keio-spiral-heading">科学探究・キャリア探究</h3>
            </div>
          </div>

          {/* 下段：2カラム説明カード */}
          <div className="keio-spiral-desc-grid">
            <div className="keio-spiral-desc-card keio-spiral-desc-card--blue">
              <span className="keio-spiral-desc-label">系統学習コース</span>
              <p className="keio-spiral-desc">
                科学的学習法 × 問題解決型指導で、「わかる」を「自分で解ける」まで定着させ、定期テスト・入試で揺るがない基礎学力を育てます。
              </p>
            </div>
            <div className="keio-spiral-desc-card keio-spiral-desc-card--gold">
              <span className="keio-spiral-desc-label">科学探究・キャリア探究</span>
              <p className="keio-spiral-desc">
                科学的探究 × キャリア探究で、答えのない問いに粘り強く挑む主体性と、「なぜ？知りたい！」という学ぶ楽しさを育てます。
              </p>
            </div>
          </div>
        </RevealSection>

        {/* 学びの3つの特徴（大きな明朝番号＋横罫線のエディトリアル行） */}
        <RevealSection id="keio-features" className="keio-lp-section">
          <div className="keio-section-head">
            <span className="keio-section-eyebrow">CURRICULUM FEATURES</span>
            <h2 id="lp-features-heading" className="keio-lp-section-title">
              {data.featuresHeading}
            </h2>
          </div>
          <div id="lp-features-grid" className="keio-ed-features-list">
            {data.features.map((item, idx) => (
              <article key={item.title} className="keio-ed-feature-row">
                <div className="keio-ed-feature-num" aria-hidden="true">
                  0{idx + 1}
                </div>
                <div className="keio-ed-feature-content">
                  <h3 className="keio-ed-feature-title">{item.title}</h3>
                  <div className="keio-ed-feature-texts">
                    <p>{item.p1}</p>
                    <p>{item.p2}</p>
                  </div>
                </div>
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

        {/* 信頼の学習塾認証AAA・3つの指導形態・特別講座・志望校ターゲット・5大サポート・合格体験談 */}
        <SchoolStrengthsSection />

        {/* 授業料一覧・スカラシップ制度・HP限定3大特典 */}
        <TuitionSection />

        {/* 慶桜学院からのお知らせ掲示板（模試・季節講習・英検/数検・キャリアセミナー等） */}
        <NoticesBulletinSection />

        {/* 定期テスト・実力テスト・模試カレンダー */}
        <ExamCalendarSection />

        {/* 公式 YouTube 紹介動画セクション（公開動画を自動検出） */}
        <YouTubeIntroSection latestVideo={latestVideo} />

        {/* ⑤ 変化のビジョン（横並び Before → After エディトリアル対比リスト） */}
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
          <div className="keio-ed-vision-list">
            {data.visionItems.map((item, idx) => (
              <article key={item.beforeText} className="keio-ed-vision-row">
                <div className="keio-ed-vision-before">
                  <span className="keio-ed-vision-label">
                    0{idx + 1}｜{item.beforeLabel}
                  </span>
                  <p>{item.beforeText}</p>
                </div>
                <div className="keio-ed-vision-arrow" aria-hidden="true">
                  →
                </div>
                <div className="keio-ed-vision-after">
                  <span className="keio-ed-vision-label keio-ed-vision-label--after">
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

        {/* よくある質問（1px罫線エディトリアル・アコーディオン） */}
        <RevealSection id="keio-faq" className="keio-lp-section" delayMs={60}>
          <div className="keio-section-head">
            <span className="keio-section-eyebrow">QUESTIONS &amp; ANSWERS</span>
            <h2 id="lp-faq-heading" className="keio-lp-section-title">
              {data.faqHeading}
            </h2>
          </div>
          <div id="lp-faq-list" className="keio-ed-faq-list">
            {data.faqs.map((faq, idx) => (
              <details
                key={faq.q}
                className="keio-ed-faq-item"
                open={idx === 0}
              >
                <summary className="keio-ed-faq-q">
                  <span>{faq.q}</span>
                  <span className="keio-ed-faq-plus" aria-hidden="true" />
                </summary>
                <p className="keio-ed-faq-a">{faq.a}</p>
              </details>
            ))}
          </div>
        </RevealSection>

        {/* 教室アクセス・お問い合わせ（公式LINE / 電話 / メール）・講師募集 */}
        <AccessContactSection />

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
                className="keio-lp-btn keio-lp-btn--line"
                href={SITE_LINKS.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                公式 LINE で体験・相談する ↗
              </a>
              <a
                className="keio-lp-btn keio-lp-btn--primary"
                href={SITE_LINKS.phoneHref}
              >
                お電話で相談（{SITE_LINKS.phoneDisplay}）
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
        <p className="keio-footer-meta">
          {SITE_LINKS.address} ／ TEL:{" "}
          <a href={SITE_LINKS.phoneHref} className="keio-footer-sns-link">
            {SITE_LINKS.phoneDisplay}
          </a>
        </p>
        <p className="keio-footer-cert">
          {SITE_LINKS.certificationLabel}（認証番号：
          {SITE_LINKS.certificationNumber}）
        </p>
        <nav className="keio-footer-sns" aria-label="公式SNS・連絡先リンク">
          <a
            href={SITE_LINKS.lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="keio-footer-sns-link"
          >
            公式 LINE
          </a>
          <span aria-hidden="true">／</span>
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
          © {new Date().getFullYear()} 慶桜学院（千葉県八街市）
        </p>
      </footer>

      {/* どこからでも選べる導線：スマホ下部固定バー ＋ 右下クイックメニュー */}
      <FloatingNavControls />
    </div>
  );
}
