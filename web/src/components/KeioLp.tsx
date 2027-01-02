"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  IMMEDIATE_RELIEF_ITEMS,
  LP_DATA,
  UNIVERSITY_ADMISSIONS_TRACKS,
  type AudienceKey,
} from "@/data/lpData";
import {
  PERSONA_GOAL_TABS,
  PERSONA_GRADE_TABS,
  PERSONA_GUIDE_MAP,
  type PersonaGoalKey,
  type PersonaGradeKey,
} from "@/data/personaGuideData";
import { AdmissionsSugorokuRoadmap } from "@/components/AdmissionsSugorokuRoadmap";
import { HqeInquiryAccordion } from "@/components/HqeInquiryAccordion";
import { MEDIA_ASSETS, VIDEO_ASSETS } from "@/config/mediaAssets";
import { SITE_LINKS, resolveSafeHref } from "@/config/siteLinks";
import { RevealSection } from "@/components/RevealSection";
import { SectionErrorBoundary } from "@/components/SectionErrorBoundary";
import { YouTubeIntroSection } from "@/components/YouTubeIntroSection";
import { JanuaryStartGuideSection } from "@/components/JanuaryStartGuideSection";
import { NoticesBulletinSection } from "@/components/NoticesBulletinSection";
import { ExamCalendarSection } from "@/components/ExamCalendarSection";
import SchoolStrengthsSection from "@/components/SchoolStrengthsSection";
import { WeeklyModelSection } from "@/components/WeeklyModelSection";
import TuitionSection from "@/components/TuitionSection";
import AccessContactSection from "@/components/AccessContactSection";
import { FloatingNavControls } from "@/components/FloatingNavControls";
import {
  UNIFIED_MENU_ITEMS,
  resolveUnifiedMenuHref,
} from "@/config/navItems";
import type { LatestYouTubeVideo } from "@/lib/youtubeFeed";

interface KeioLpProps {
  latestVideo?: LatestYouTubeVideo | null;
  initialTodayJstKey?: string;
  initialYear?: number;
}

export function KeioLp({
  latestVideo = null,
  initialTodayJstKey = "2027-01-01",
  initialYear = 2027,
}: KeioLpProps) {
  const [audience, setAudience] = useState<AudienceKey>("student");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [showReducedVideo, setShowReducedVideo] = useState(false);
  const [hqeParentOpen, setHqeParentOpen] = useState(false);
  const [quickNavMobileOpen, setQuickNavMobileOpen] = useState(false);
  const [personaGrade, setPersonaGrade] = useState<PersonaGradeKey>("junior");
  const [personaGoal, setPersonaGoal] = useState<PersonaGoalKey>("test");
  const [copyrightYear, setCopyrightYear] = useState<number>(initialYear);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const studentTabRef = useRef<HTMLButtonElement>(null);
  const parentTabRef = useRef<HTMLButtonElement>(null);
  const personaGradeRefs = useRef<
    Record<PersonaGradeKey, HTMLButtonElement | null>
  >({
    elementary: null,
    junior: null,
    high: null,
  });
  const data = LP_DATA[audience];
  const activePersonaGuide = PERSONA_GUIDE_MAP[personaGrade][personaGoal];

  // 年跨ぎ時の Hydration 不一致を避けつつクライアント側で最新西暦年を反映
  useEffect(() => {
    const clientYear = new Date().getFullYear();
    if (clientYear !== copyrightYear) {
      setCopyrightYear(clientYear);
    }
  }, [copyrightYear]);

  // HQE関連ハッシュ（#keio-hqe / #hqe-jr / #hqe-sr / #yotsuba-spiral / #hqe-why）またはメニュー遷移イベントで親アコーディオンを自動展開
  useEffect(() => {
    const isHqeTarget = (target: string) =>
      target === "keio-hqe" ||
      target === "hqe-jr" ||
      target === "hqe-sr" ||
      target === "yotsuba-spiral" ||
      target === "hqe-why" ||
      target === "research-terms";

    const syncHqeHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (isHqeTarget(hash)) {
        setHqeParentOpen(true);
      }
    };

    const handleNavJumpEvent = (event: Event) => {
      const targetId = (event as CustomEvent<{ id?: string }>).detail?.id;
      if (targetId && isHqeTarget(targetId)) {
        setHqeParentOpen(true);
      }
    };

    syncHqeHash();
    window.addEventListener("hashchange", syncHqeHash);
    window.addEventListener("keio:nav-jump", handleNavJumpEvent);
    return () => {
      window.removeEventListener("hashchange", syncHqeHash);
      window.removeEventListener("keio:nav-jump", handleNavJumpEvent);
    };
  }, []);

  /** ページ内メニュー・ボタン押下時に全セクションの可視化と必要に応じたHQE展開を通知 */
  const handleSectionJump = (targetId: string) => {
    if (
      targetId === "keio-hqe" ||
      targetId === "hqe-jr" ||
      targetId === "hqe-sr" ||
      targetId === "yotsuba-spiral" ||
      targetId === "hqe-why"
    ) {
      setHqeParentOpen(true);
    }
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("keio:nav-jump", { detail: { id: targetId } })
      );
    }
  };

  /** コースカード等からHQE子項目（hqe-jr / hqe-sr）を確実に開いて移動 */
  const handleJumpToHqeChild = (childId: "hqe-jr" | "hqe-sr") => {
    setHqeParentOpen(true);
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("keio:nav-jump", { detail: { id: childId } })
      );
      window.history.replaceState(null, "", `#${childId}`);
      window.dispatchEvent(new Event("hashchange"));
      window.setTimeout(() => {
        const el =
          document.getElementById(childId) ||
          document.getElementById("keio-hqe");
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 120);
    }
  };

  // prefers-reduced-motion 検知（有効時は塾長動画を静止画ポスターへフォールバック）
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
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

  const handleAudienceTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (
      e.key === "ArrowRight" ||
      e.key === "ArrowLeft" ||
      e.key === "Home" ||
      e.key === "End"
    ) {
      e.preventDefault();
      const nextAudience: AudienceKey =
        e.key === "Home"
          ? "student"
          : e.key === "End"
            ? "parent"
            : audience === "student"
              ? "parent"
              : "student";
      setAudience(nextAudience);
      const nextRef =
        nextAudience === "student" ? studentTabRef : parentTabRef;
      requestAnimationFrame(() => nextRef.current?.focus());
    }
  };

  const handlePersonaGradeKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % PERSONA_GRADE_TABS.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex =
        (currentIndex - 1 + PERSONA_GRADE_TABS.length) %
        PERSONA_GRADE_TABS.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = PERSONA_GRADE_TABS.length - 1;
    }
    if (nextIndex !== null) {
      e.preventDefault();
      const nextKey = PERSONA_GRADE_TABS[nextIndex].key;
      setPersonaGrade(nextKey);
      requestAnimationFrame(() => personaGradeRefs.current[nextKey]?.focus());
    }
  };

  return (
    <div className="keio-page-shell">
      {/* ヘッダー：上段に全幅公式ロゴ帯（PC/スマホ共通）、下段に主要ナビ＆対象切替 */}
      <header className="keio-header keio-header--centered">
        <div className="keio-header-banner-band">
          <a
            href="#"
            className="keio-header-banner-link"
            aria-label="理系・文系総合進学塾 慶桜学院 八街校 トップへ"
          >
            <img
              src={MEDIA_ASSETS.officialBannerWide.src}
              alt={MEDIA_ASSETS.officialBannerWide.alt}
              width={MEDIA_ASSETS.officialBannerWide.width}
              height={MEDIA_ASSETS.officialBannerWide.height}
              className="keio-header-banner-img"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </a>
        </div>

        <div
          className="keio-lp-audience-bar keio-header-utility-bar"
          role="region"
          aria-label="主要メニューと表示対象の切り替え"
        >
          {/* 上部ヘッダー主要メニュー（PC表示・どこからでも選べる導線①） */}
          <nav className="keio-header-nav" aria-label="主要メニュー">
            <a
              href="#keio-hqe"
              className="keio-header-nav-link"
              onClick={() => handleSectionJump("keio-hqe")}
            >
              HQE Jr./Sr.
            </a>
            <a
              href="#keio-tuition"
              className="keio-header-nav-link"
              onClick={() => handleSectionJump("keio-tuition")}
            >
              料金・コース
            </a>
            <a
              href="#keio-exam-calendar"
              className="keio-header-nav-link"
              onClick={() => handleSectionJump("keio-exam-calendar")}
            >
              時間帯・日程
            </a>
            <a
              href="#keio-notices"
              className="keio-header-nav-link"
              onClick={() => handleSectionJump("keio-notices")}
            >
              お知らせ
            </a>
            <a
              href="#keio-access"
              className="keio-header-nav-link keio-header-nav-link--cta"
              onClick={() => handleSectionJump("keio-access")}
            >
              体験・相談
            </a>
          </nav>

          <div
            className="keio-lp-tabs"
            role="tablist"
            aria-label="表示対象の切り替え"
          >
            <button
              ref={studentTabRef}
              id="tab-student"
              type="button"
              className="keio-lp-tab"
              role="tab"
              aria-selected={audience === "student"}
              aria-controls="keio-audience-panel"
              tabIndex={audience === "student" ? 0 : -1}
              data-audience="student"
              onClick={() => handleSelectAudience("student")}
              onKeyDown={handleAudienceTabKeyDown}
            >
              生徒向け
            </button>
            <button
              ref={parentTabRef}
              id="tab-parent"
              type="button"
              className="keio-lp-tab"
              role="tab"
              aria-selected={audience === "parent"}
              aria-controls="keio-audience-panel"
              tabIndex={audience === "parent" ? 0 : -1}
              data-audience="parent"
              onClick={() => handleSelectAudience("parent")}
              onKeyDown={handleAudienceTabKeyDown}
            >
              保護者向け
            </button>
          </div>
        </div>
      </header>

      <main
        id="keio-audience-panel"
        className="keio-lp-wrap"
        aria-labelledby={audience === "student" ? "tab-student" : "tab-parent"}
      >
        {/* 1. Hero（最上部・静かな確信のファーストビュー ＋ 塾長ご挨拶動画 ＋ 安心CTA） */}
        <section
          id="keio-greeting"
          className="keio-lp-hero keio-lp-hero--editorial keio-hero-top"
          aria-live="polite"
        >
          <div className="keio-fv-grid keio-fv-grid--video">
            <div className="keio-fv-copy">
              <div className="keio-hero-badges">
                <span id="lp-badge" className="keio-fv-badge">
                  小学生・中学生・高校生｜千葉県八街市
                </span>
                <span className="keio-fv-meta-sep" aria-hidden="true">
                  ／
                </span>
                <span className="keio-fv-cert-pill">
                  全国学習塾協会 学習塾認証AAA（{SITE_LINKS.certificationNumber}）
                </span>
              </div>

              <h1
                id="lp-hero-title"
                ref={titleRef}
                className="keio-fv-title"
                tabIndex={-1}
              >
                「わかる」から、自分で「できる」へ。
                <br />
                そして、自らの意思で未来を切り拓く人へ。
              </h1>

              <p id="lp-hero-sub" className="keio-fv-sub">
                {audience === "student"
                  ? "学校の定期テストから受験・探究まで。毎日使える自習ブース・無料送迎車・公式LINE質問とともに、「四つ葉スパイラル学習指導プログラム」で自分の手で解ける実力を育てます。"
                  : "小・中・高の税込月謝を全公開。基礎学力の土台から総合型・推薦入試まで支える「四つ葉スパイラル学習指導プログラム」で、お子さまの選択肢を守ります（無料送迎・自習室毎日開放）。"}
              </p>

              <div className="keio-lp-cta-group">
                <a
                  id="lp-cta-primary"
                  className="keio-lp-btn keio-lp-btn--line keio-tap-feedback"
                  href={SITE_LINKS.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-section="line"
                >
                  公式LINEで無料体験を予約する ↗
                </a>
                <a
                  id="lp-cta-secondary"
                  className="keio-lp-btn keio-lp-btn--outline keio-tap-feedback"
                  href={primaryCtaLink.href}
                  target={primaryCtaLink.isExternal ? "_blank" : undefined}
                  rel={
                    primaryCtaLink.isExternal ? "noopener noreferrer" : undefined
                  }
                  onClick={
                    primaryCtaLink.href.startsWith("#")
                      ? () =>
                          handleSectionJump(primaryCtaLink.href.replace(/^#/, ""))
                      : undefined
                  }
                  data-section="flow"
                >
                  体験・相談の流れを見る
                </a>
              </div>
              <p className="keio-fv-note">
                {data.ctaNote}
                <span className="keio-fv-note-answer-bring">
                  ※LINEは「中2・1月体験希望」「小5・相談」など学年＋一言だけで24時間送信OK（答案・ワーク1冊持参OK／強引な勧誘なし）
                </span>
              </p>
            </div>

            {/* 塾長ご挨拶動画（prefers-reduced-motion時は静止画ポスターフォールバック） */}
            <aside
              className="keio-fv-video-card"
              aria-label="塾長からのご挨拶動画"
            >
              <div className="keio-fv-video-head">
                <span className="keio-fv-video-eyebrow">
                  PRINCIPAL MESSAGE｜約44秒
                </span>
                <strong className="keio-fv-video-title">
                  塾長からのご挨拶
                </strong>
              </div>

              {prefersReducedMotion && !showReducedVideo ? (
                <div className="keio-fv-video-fallback">
                  <img
                    src={VIDEO_ASSETS.principalGreeting.poster}
                    alt={VIDEO_ASSETS.principalGreeting.posterAlt}
                    width={540}
                    height={960}
                    className="keio-fv-video-poster"
                  />
                  <button
                    type="button"
                    className="keio-fv-video-toggle"
                    onClick={() => setShowReducedVideo(true)}
                  >
                    ▶ 動画プレイヤーを表示する
                  </button>
                </div>
              ) : (
                <div className="keio-fv-video-frame">
                  <video
                    className="keio-fv-video"
                    src={VIDEO_ASSETS.principalGreeting.src}
                    poster={VIDEO_ASSETS.principalGreeting.poster}
                    controls
                    playsInline
                    preload="metadata"
                    aria-label={VIDEO_ASSETS.principalGreeting.ariaLabel}
                  >
                    お使いのブラウザは動画再生に対応していません。
                  </video>
                </div>
              )}
              <p className="keio-fv-video-caption">
                再生ボタンをタップしてご覧ください（音声あり・強引な勧誘なし）
              </p>
            </aside>
          </div>
        </section>

        {/* Hero直下：タイムリーな重要お知らせ1行バー ＋ 5大安心スペック帯（Trust Strip） */}
        <div
          className="keio-top-highlights"
          aria-label="重要なお知らせと慶桜学院の5つの安心"
        >
          <a
            href="#keio-notices"
            onClick={() => handleSectionJump("keio-notices")}
            className="keio-top-notice-bar keio-tap-feedback"
          >
            <span className="keio-top-notice-badge">重要・受付中</span>
            <span className="keio-top-notice-text">
              2027年1/7(木)新学期・共通テスト直前／千葉大対策講座 受付中・1/12(火)千葉公立高出願開始 ／ 公式LINE 24時間受付
            </span>
            <span className="keio-top-notice-arrow" aria-hidden="true">
              詳細を見る →
            </span>
          </a>

          <ul className="keio-trust-strip" aria-label="慶桜学院 5つの安心スペック">
            <li className="keio-trust-item">
              <span className="keio-trust-kicker">公的認証</span>
              <strong className="keio-trust-value">学習塾認証 AAA</strong>
              <span className="keio-trust-sub">
                認証番号 {SITE_LINKS.certificationNumber}
              </span>
            </li>
            <li className="keio-trust-item">
              <span className="keio-trust-kicker">開校・受付</span>
              <strong className="keio-trust-value">全曜日開校</strong>
              <span className="keio-trust-sub">
                電話受付 {SITE_LINKS.phoneHoursDisplay}
              </span>
            </li>
            <li className="keio-trust-item">
              <span className="keio-trust-kicker">通塾環境</span>
              <strong className="keio-trust-value">無料送迎車あり</strong>
              <span className="keio-trust-sub">個別自習室 毎日開放</span>
            </li>
            <li className="keio-trust-item">
              <span className="keio-trust-kicker">応援制度</span>
              <strong className="keio-trust-value">スカラシップ最大100%</strong>
              <span className="keio-trust-sub">実施月の月謝が対象</span>
            </li>
            <li className="keio-trust-item keio-trust-item--wide-sp">
              <span className="keio-trust-kicker">明朗会計</span>
              <strong className="keio-trust-value">税込月謝を全公開</strong>
              <span className="keio-trust-sub">HP限定5%OFF適用後</span>
            </li>
          </ul>
        </div>

        {/* ページ内・統一メニュー（PCは常時3列表示、スマホ375pxは軽量折りたたみでスクロール疲れを解消） */}
        <nav
          className={`keio-quick-nav keio-quick-nav--top ${
            quickNavMobileOpen ? "is-mobile-open" : ""
          }`}
          aria-label="ページ内メニュー"
        >
          <div className="keio-quick-nav-head">
            <span className="keio-quick-nav-eyebrow">CONTENTS</span>
            <span className="keio-quick-nav-caption">
              知りたい項目へすぐ移動できます
            </span>
          </div>

          <button
            type="button"
            className="keio-quick-nav-sp-toggle keio-tap-feedback"
            aria-expanded={quickNavMobileOpen}
            aria-controls="keio-quick-nav-grid"
            onClick={() => setQuickNavMobileOpen((prev) => !prev)}
          >
            <span className="keio-quick-nav-sp-toggle-label">
              知りたい項目へ移動する（全{UNIFIED_MENU_ITEMS.length}項目）
            </span>
            <span
              className="keio-quick-nav-sp-toggle-pill"
              aria-hidden="true"
            >
              {quickNavMobileOpen ? "閉じる −" : "開く ＋"}
            </span>
          </button>

          <div id="keio-quick-nav-grid" className="keio-quick-nav-grid">
            {UNIFIED_MENU_ITEMS.map((item) => {
              const href = resolveUnifiedMenuHref(item, "home");
              const isPageLink = Boolean(item.href);
              const linkClass = `keio-quick-nav-link keio-tap-feedback ${
                item.accent ? "keio-quick-nav-link--accent" : ""
              } ${item.highlight ? "keio-quick-nav-link--hqe" : ""}`;
              return isPageLink ? (
                <Link
                  key={item.id}
                  href={href}
                  onClick={() => setQuickNavMobileOpen(false)}
                  className={linkClass}
                >
                  <span>{item.label}</span>
                  <span className="keio-quick-nav-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              ) : (
                <a
                  key={item.id}
                  href={href}
                  onClick={() => {
                    handleSectionJump(item.id);
                    setQuickNavMobileOpen(false);
                  }}
                  className={linkClass}
                >
                  <span>{item.label}</span>
                  <span className="keio-quick-nav-arrow" aria-hidden="true">
                    ↓
                  </span>
                </a>
              );
            })}
          </div>
        </nav>

        {/* 2. つまずきへの穏やかな共感（生徒モヤモヤ／保護者3不安） */}
        <section
          id="keio-empathy"
          className="keio-lp-section keio-ed-split-section keio-empathy--top"
          aria-live="polite"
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
        </section>

        {/* 2. Immediate Relief（常時表示・Hero直下：ボリュームゾーン最優先の「安心」設計） */}
        <section
          id="keio-relief"
          className="keio-relief-section"
          aria-labelledby="keio-relief-title"
        >
          <div className="keio-relief-head">
            <span className="keio-section-eyebrow">
              FIRST STEP｜まずは今のテスト・通知表を守ることからで大丈夫
            </span>
            <h2 id="keio-relief-title" className="keio-relief-title">
              まずは今のテスト・通知表を守ることからで大丈夫。
            </h2>
            <p className="keio-relief-lead">
              「今の点数や内申が心配で、いきなり高度な探究や難しい授業はついていけるか不安…」というご家庭もご安心ください。慶桜学院では、今すぐ抱えているテストの不安を落ち着かせるところから始めます。
            </p>
          </div>

          <div className="keio-relief-grid">
            {IMMEDIATE_RELIEF_ITEMS.map((item) => (
              <article key={item.index} className="keio-relief-card">
                <div className="keio-relief-card-top">
                  <span className="keio-relief-num" aria-hidden="true">
                    {item.index}
                  </span>
                  <span className="keio-relief-badge">{item.badge}</span>
                </div>
                <h3 className="keio-relief-card-title">{item.title}</h3>
                <p className="keio-relief-card-body">{item.body}</p>
              </article>
            ))}
          </div>

          <div className="keio-relief-order-bar">
            <div className="keio-relief-order-content">
              <div className="keio-relief-order-steps">
                <span className="keio-relief-order-tag">学びの順番</span>
                <p className="keio-relief-order-text">
                  <strong>まずは土台（系統学習）でテスト・内申を守り、</strong>
                  慣れたら<strong>四つ葉スパイラル</strong>（科学的探究・キャリア探究・自律学習）へ無理なく広げます。
                </p>
              </div>
              <figure className="keio-relief-order-visual">
                <img
                  src={MEDIA_ASSETS.learningOrderStep.src}
                  alt={MEDIA_ASSETS.learningOrderStep.alt}
                  width={MEDIA_ASSETS.learningOrderStep.width}
                  height={MEDIA_ASSETS.learningOrderStep.height}
                  className="keio-relief-order-img"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            </div>
            <a
              href={SITE_LINKS.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="keio-lp-btn keio-lp-btn--line keio-relief-cta"
            >
              答案持参で無料相談する ↗
            </a>
          </div>
        </section>

        {/* 2.5. 2027年1月 新学期・受験0学期 学年別スタートガイド */}
        <SectionErrorBoundary
          sectionName="2027年1月 学年別スタートガイド"
          fallbackId="keio-january-start"
        >
          <JanuaryStartGuideSection onSectionJump={handleSectionJump} />
        </SectionErrorBoundary>

        {/* 4. 教育理念と「四つ葉スパイラル学習指導プログラム（4つの葉）」統合セクション */}
        <SectionErrorBoundary
          sectionName="四つ葉スパイラル学習指導プログラム・科学的探究（HQE）"
          fallbackId="keio-spiral"
        >
        <RevealSection id="keio-spiral" className="keio-spiral-banner" immediate>
          <div className="keio-spiral-intro">
            <span className="keio-section-eyebrow">
              YOTSUBA SPIRAL PROGRAM｜慶桜学院の教育理念と四つ葉スパイラル学習指導プログラム
            </span>
            <h2 className="keio-spiral-title">
              「わかる」から、自分で「できる」へ。そして、自らの意思で未来を切り拓く人へ。
            </h2>
            <p className="keio-spiral-lead">
              慶桜学院が目指すのは、目先のテストの点数や合格だけをゴールにした指導ではありません。
            </p>
            <p className="keio-spiral-lead keio-spiral-lead--second">
              <strong>「キャリア探究」「系統学習」「科学的探究」「自律学習」</strong>の4つが独立せず、互いに影響し合いながららせん状（スパイラル）に循環する独自の総合学習プログラムで、受験突破と自ら人生を切り拓く力を育みます。
            </p>
            <div className="keio-spiral-basis-pills" role="list">
              <span className="keio-spiral-basis-pill" role="listitem">
                【葉1】系統学習
              </span>
              <span className="keio-spiral-basis-pill" role="listitem">
                【葉2】科学的探究（HatsugaQuestEducation）
              </span>
              <span className="keio-spiral-basis-pill" role="listitem">
                【葉3】キャリア探究
              </span>
              <span className="keio-spiral-basis-pill" role="listitem">
                【葉4】自律学習
              </span>
            </div>
          </div>

          {/* 全体構造図解（新公式図解：4つの葉がらせん状に交差・循環する全体像） */}
          <figure className="keio-yotsuba-figure keio-yotsuba-figure--hero">
            <img
              src={MEDIA_ASSETS.yotsubaSpiralDiagram.src}
              alt={MEDIA_ASSETS.yotsubaSpiralDiagram.alt}
              width={MEDIA_ASSETS.yotsubaSpiralDiagram.width}
              height={MEDIA_ASSETS.yotsubaSpiralDiagram.height}
              className="keio-yotsuba-img"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="keio-yotsuba-caption">
              系統学習・科学的探究（HQE）・キャリア探究・自律学習の4領域が交差・循環し、受験突破と自ら未来を選び取る力を育みます。
            </figcaption>
          </figure>

          {/* 学年・悩み別インタラクティブ切替タブ（12ペルソナ自分ごと化ガイド） */}
          <section
            className="keio-persona-finder"
            aria-labelledby="keio-persona-finder-title"
          >
            <div className="keio-persona-finder-head">
              <span className="keio-systematic-arch-eyebrow">
                FIND YOUR PATH｜学年・今の状況から見る四つ葉スパイラル
              </span>
              <h3
                id="keio-persona-finder-title"
                className="keio-systematic-arch-title"
              >
                お子さま・あなたの状況を選ぶと、どう伸ばすかが一目でわかります
              </h3>
            </div>

            {/* ステップ1：学年選択（WAI-ARIA tablist） */}
            <div className="keio-persona-step">
              <span className="keio-persona-step-label">1. 学年を選ぶ</span>
              <div
                className="keio-persona-grade-tabs"
                role="tablist"
                aria-label="学年を選択"
              >
                {PERSONA_GRADE_TABS.map((tab, idx) => {
                  const isActive = personaGrade === tab.key;
                  return (
                    <button
                      key={tab.key}
                      ref={(el) => {
                        personaGradeRefs.current[tab.key] = el;
                      }}
                      id={`persona-grade-tab-${tab.key}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="keio-persona-guide-panel"
                      tabIndex={isActive ? 0 : -1}
                      className={`keio-persona-grade-btn ${
                        isActive ? "is-active" : ""
                      }`}
                      onClick={() => setPersonaGrade(tab.key)}
                      onKeyDown={(e) => handlePersonaGradeKeyDown(e, idx)}
                    >
                      <strong>{tab.label}</strong>
                      <span>{tab.sub}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ステップ2：今の悩み・目標選択 */}
            <div className="keio-persona-step">
              <span className="keio-persona-step-label">
                2. 今の状況・悩みを選ぶ
              </span>
              <div
                className="keio-persona-goal-group"
                role="group"
                aria-label="今の状況・悩みを選択"
              >
                {PERSONA_GOAL_TABS.map((goal) => {
                  const isActive = personaGoal === goal.key;
                  return (
                    <button
                      key={goal.key}
                      type="button"
                      aria-pressed={isActive}
                      className={`keio-persona-goal-btn ${
                        isActive ? "is-active" : ""
                      }`}
                      onClick={() => setPersonaGoal(goal.key)}
                    >
                      {goal.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 結果パネル（12ペルソナ翻訳ビュー） */}
            <div
              id="keio-persona-guide-panel"
              className="keio-persona-result"
              role="tabpanel"
              aria-labelledby={`persona-grade-tab-${personaGrade}`}
              aria-live="polite"
            >
              <div className="keio-persona-result-meta">
                <span className="keio-persona-band">
                  {activePersonaGuide.bandLabel}
                </span>
                <p className="keio-persona-pain">
                  {activePersonaGuide.painQuote}
                </p>
              </div>

              <h4 className="keio-persona-headline">
                {activePersonaGuide.headline}
              </h4>
              <p className="keio-persona-solution">
                {activePersonaGuide.solution}
              </p>

              <div className="keio-persona-leaves" aria-label="特に活きる学びの柱">
                {activePersonaGuide.keyLeaves.map((leaf) => (
                  <span key={leaf} className="keio-persona-leaf-chip">
                    {leaf}
                  </span>
                ))}
              </div>

              <div className="keio-persona-result-foot">
                <p className="keio-persona-first-step">
                  <strong>最初の一歩：</strong>
                  {activePersonaGuide.firstStep}
                </p>
                <a
                  href={activePersonaGuide.actionHref}
                  onClick={
                    activePersonaGuide.actionHref.startsWith("#")
                      ? () =>
                          handleSectionJump(
                            activePersonaGuide.actionHref.replace(/^#/, "")
                          )
                      : undefined
                  }
                  className="keio-persona-action-link keio-tap-feedback"
                >
                  {activePersonaGuide.actionLabel}
                </a>
              </div>
            </div>
          </section>

          {/* 【葉1】系統学習（GPDCAサイクルを3つ目の特徴に統合した論理図解） */}
          <div
            className="keio-systematic-arch"
            role="region"
            aria-labelledby="keio-systematic-arch-title"
          >
            <div className="keio-systematic-arch-parent">
              <span className="keio-systematic-arch-eyebrow">
                LEAF 01｜【葉1】系統学習 — 確かな学力の土台を築く
              </span>
              <p className="keio-leaf-benefit">
                テスト本番でド忘れしない・初見問題でも立て直せる学力へ
              </p>
              <h3
                id="keio-systematic-arch-title"
                className="keio-systematic-arch-title"
              >
                系統学習を構成する 3 つの特徴
              </h3>
              <p className="keio-systematic-arch-lead">
                人間が本来学びやすく、身に付きやすい論理的な指導体系で、基礎から難関校合格レベルまでの土台を完成させます。小中高一貫カリキュラム・科学的学習法・GPDCAサイクルを内包した問題解決型学習指導を一体で実践します。
              </p>
            </div>

            <div className="keio-systematic-connector" aria-hidden="true">
              <span className="keio-systematic-connector-line" />
              <span className="keio-systematic-connector-label">
                系統学習を支える 3 つの仕組み
              </span>
              <span className="keio-systematic-connector-line" />
            </div>

            <ol className="keio-systematic-bento">
              <li className="keio-systematic-item keio-systematic-item--lead">
                <div className="keio-systematic-item-top">
                  <span className="keio-systematic-item-num" aria-hidden="true">
                    (1)
                  </span>
                  <span className="keio-systematic-item-kicker">
                    CONSISTENT CURRICULUM｜学びの地図
                  </span>
                </div>
                <h4 className="keio-systematic-item-title">
                  小中高一貫カリキュラム
                </h4>
                <p className="keio-systematic-item-body">
                  小・中・高の学習内容を学年の枠にとらわれず<strong>「概念の繋がり」</strong>でシームレスに接続し、つまずきの前段階まで遡って解消する、学習者にとって学びやすい学習指導計画です。
                </p>
              </li>

              <li className="keio-systematic-item">
                <div className="keio-systematic-item-top">
                  <span className="keio-systematic-item-num" aria-hidden="true">
                    (2)
                  </span>
                  <span className="keio-systematic-item-kicker">
                    EVIDENCE-BASED METHOD｜定着の仕組み
                  </span>
                </div>
                <h4 className="keio-systematic-item-title">科学的学習法</h4>
                <p className="keio-systematic-item-body">
                  脳科学や認知科学の知見に基づき、<strong>検索学習（見ずに思い出して解く）</strong>や<strong>分散学習（適切な間隔をあけた反復と振り返り）</strong>などを具体的な指導の形に落とし込んで実践し、記憶力と応用力を育てます。
                </p>
                <div
                  className="keio-systematic-subtags"
                  aria-label="実践する科学的学習法の例"
                >
                  <span>検索学習（Retrieval）</span>
                  <span>分散学習（Spaced）</span>
                  <span>自力再現確認</span>
                </div>
              </li>

              <li className="keio-systematic-item">
                <div className="keio-systematic-item-top">
                  <span className="keio-systematic-item-num" aria-hidden="true">
                    (3)
                  </span>
                  <span className="keio-systematic-item-kicker">
                    PROBLEM-SOLVING × GPDCA｜改善の循環
                  </span>
                </div>
                <h4 className="keio-systematic-item-title">
                  問題解決型学習指導
                </h4>
                <p className="keio-systematic-item-body">
                  <strong>GPDCAサイクル</strong>で常に一人ひとりの認知特性と学力を測定しつつ、学習計画と指導法を点検し、合格に向けて軌道修正・改善し続けます。
                </p>
                <ol
                  className="keio-gpdca-strip"
                  aria-label="問題解決型学習指導に内包されるGPDCAサイクル"
                >
                  <li>
                    <strong>G</strong>
                    <span>目標</span>
                  </li>
                  <li>
                    <strong>P</strong>
                    <span>計画</span>
                  </li>
                  <li>
                    <strong>D</strong>
                    <span>実践</span>
                  </li>
                  <li>
                    <strong>C</strong>
                    <span>測定・点検</span>
                  </li>
                  <li>
                    <strong>A</strong>
                    <span>改善</span>
                  </li>
                </ol>
              </li>
            </ol>
          </div>

          {/* 【葉2】科学的探究（HQE） ／ 【葉3】キャリア探究 ／ 【葉4】自律学習 */}
          <div className="keio-edu-pillars-stack">
            {/* 【葉2】科学的探究 */}
            <section
              id="keio-hqe"
              className="keio-edu-pillar-block"
              aria-labelledby="keio-pillar-hqe-title"
            >
              <div className="keio-edu-pillar-head">
                <span className="keio-systematic-arch-eyebrow">
                  LEAF 02｜【葉2】科学的探究 — HatsugaQuestEducation（HQE）
                </span>
                <p className="keio-leaf-benefit">
                  「調べただけ」を卒業し、総合型・推薦入試で語れる根拠と自信へ
                </p>
                <h3
                  id="keio-pillar-hqe-title"
                  className="keio-systematic-arch-title"
                >
                  科学的探究教育プログラム「HatsugaQuestEducation（HQE）」
                </h3>
                <p className="keio-systematic-arch-lead">
                  科学的思考と手法を用いて課題解決を行う過程を通じ、非認知能力を養成するとともに、次期学習指導要領で重視される探究課題や、総合型選抜・学校推薦型選抜（公募制等）の課題も解決し合格を目指します。
                </p>
              </div>

              <ol
                className="keio-hqe-process-strip"
                aria-label="科学的探究の5つのプロセス"
              >
                <li>
                  <span>01</span>
                  <strong>問いの設定</strong>
                </li>
                <li>
                  <span>02</span>
                  <strong>仮説</strong>
                </li>
                <li>
                  <span>03</span>
                  <strong>検証</strong>
                </li>
                <li>
                  <span>04</span>
                  <strong>考察</strong>
                </li>
                <li>
                  <span>05</span>
                  <strong>表現</strong>
                </li>
              </ol>

              {/* 2段階プログラム対比：HQE Jr. × HQE Sr. */}
              <div className="keio-hqe-stages-grid">
                <article className="keio-hqe-stage-card">
                  <div className="keio-systematic-item-top">
                    <span className="keio-systematic-item-num" aria-hidden="true">
                      (1)
                    </span>
                    <span className="keio-systematic-item-kicker">
                      小・中学生向け｜グループ探究
                    </span>
                  </div>
                  <h4 className="keio-systematic-item-title">
                    HQE Jr.（劇場型謎解き科学探究）
                  </h4>
                  <p className="keio-systematic-item-body">
                    物語の主人公となって世界観に没入し、その中で与えられた謎（課題）を、仲間と協力しながら科学的アプローチ（観察・仮説・検証・考察）で解決するグループ探究です。
                  </p>
                  <p className="keio-systematic-item-body keio-systematic-item-body--sub">
                    ヒントや実験・観察データから「なぜ？」の答えを仲間と突き止める過程で、知的好奇心と科学的思考の型、協働力を育みます。
                  </p>
                </article>

                <article className="keio-hqe-stage-card keio-hqe-stage-card--sr">
                  <div className="keio-systematic-item-top">
                    <span className="keio-systematic-item-num" aria-hidden="true">
                      (2)
                    </span>
                    <span className="keio-systematic-item-kicker">
                      高校生・既卒生向け｜個人探究
                    </span>
                  </div>
                  <h4 className="keio-systematic-item-title">
                    HQE Sr.（個人探究）
                  </h4>
                  <p className="keio-systematic-item-body">
                    自ら問いを立て、科学的アプローチ（調査・仮説検証・データ分析・論文／プレゼン表現）によって課題解決を行う個人探究。自律的な研究力と論理的表現力を深め、特別選抜入試やその先の研究へと繋げます。
                  </p>
                </article>
              </div>

              <div className="keio-edu-pillar-bento">
                <div className="keio-edu-pillar-panel keio-edu-pillar-panel--wide">
                  <h4 className="keio-edu-pillar-subhead">
                    探究プロセスで養成する非認知能力
                  </h4>
                  <ul className="keio-noncog-list">
                    <li>主体性</li>
                    <li>科学的プロセスによる創造的課題解決力</li>
                    <li>批判的思考力</li>
                    <li>協働力</li>
                    <li>試行錯誤するレジリエンス</li>
                    <li>論理的表現力</li>
                    <li>自己効力感・自信</li>
                  </ul>
                </div>

                <div className="keio-edu-pillar-panel">
                  <h4 className="keio-edu-pillar-subhead">
                    探究課題・特別選抜入試への直結
                  </h4>
                  <p className="keio-edu-pillar-text">
                    次期学習指導要領で重視される探究課題への対応力を磨き、総合型選抜・学校推薦型選抜（公募制等）で求められる一次データ・論理構成・表現力を合格水準まで引き上げます。
                  </p>
                </div>
              </div>

              {/* 既存 HQE Jr./Sr. 詳細アコーディオン ＆ 特設ページ導線を直結 */}
              <div className="keio-pillar-footer keio-pillar-footer--hqe keio-hqe-inline-controls">
                <button
                  type="button"
                  className={`keio-hqe-parent-trigger keio-tap-feedback ${
                    hqeParentOpen ? "is-open" : ""
                  }`}
                  aria-expanded={hqeParentOpen}
                  aria-controls="keio-hqe-child-panel"
                  onClick={() => setHqeParentOpen((prev) => !prev)}
                >
                  <span>
                    {hqeParentOpen
                      ? "HQE Jr. / Sr. の詳細・受講メリットを閉じる"
                      : "HQE Jr. / Sr. の詳細・受講メリットをこの場で開く"}
                  </span>
                  <span
                    className="keio-hqe-parent-trigger-pill"
                    aria-hidden="true"
                  >
                    {hqeParentOpen ? "閉じる −" : "開く ＋"}
                  </span>
                </button>

                {hqeParentOpen && (
                  <div
                    id="keio-hqe-child-panel"
                    className="keio-hqe-child-panel"
                  >
                    <HqeInquiryAccordion
                      nestedInCard
                      contactSectionId="keio-contact-channels"
                    />
                  </div>
                )}

                <div className="keio-hqe-dedicated-link-row">
                  <Link
                    href="/inquiry"
                    className="keio-pillar-link keio-tap-feedback"
                  >
                    科学的探究（HQE Jr. / Sr.）特設ページを詳しく見る →
                  </Link>
                </div>
              </div>
            </section>

            {/* 【葉3】キャリア探究 */}
            <section
              className="keio-edu-pillar-block keio-edu-pillar-block--career"
              aria-labelledby="keio-pillar-career-title"
            >
              <div className="keio-edu-pillar-head">
                <span className="keio-systematic-arch-eyebrow">
                  LEAF 03｜【葉3】キャリア探究 — 学ぶ意味を知り、自ら進路を選び取る
                </span>
                <p className="keio-leaf-benefit">
                  「なんとなく志望校」から、納得して机に向かえる自分の軸へ
                </p>
                <h3
                  id="keio-pillar-career-title"
                  className="keio-systematic-arch-title"
                >
                  偏差値だけで決めない、主体的な進路選択・決定の力
                </h3>
                <p className="keio-systematic-arch-lead">
                  キャリアセミナーや対話を通じて自分の生き方を主体的に考え、自らの意思で進路を選択・決定できる力を育む指導です。
                </p>
              </div>

              <ol className="keio-career-analysis-list">
                <li>
                  <span className="keio-career-analysis-num">01</span>
                  <div className="keio-career-analysis-body">
                    <strong>自己分析・他己分析</strong>
                    <p>
                      対話と振り返りを通じて、自分の価値観・関心・強みの輪郭を客観的に言葉にします。
                    </p>
                  </div>
                </li>
                <li>
                  <span className="keio-career-analysis-num">02</span>
                  <div className="keio-career-analysis-body">
                    <strong>業界・学問領域の分析</strong>
                    <p>
                      社会課題や仕事の広がり、大学で学ぶ学問領域の違いを多角的に分析し、視野を広げます。
                    </p>
                  </div>
                </li>
                <li>
                  <span className="keio-career-analysis-num">03</span>
                  <div className="keio-career-analysis-body">
                    <strong>高校・大学の分析</strong>
                    <p>
                      偏差値だけでなく教育内容・入試方式・将来の進路まで比較し、納得の進路選択へ繋げます。
                    </p>
                  </div>
                </li>
              </ol>

              <div className="keio-career-motivation-note">
                <span className="keio-career-motivation-label">内発的動機の確立</span>
                <p>
                  「なぜ今学ぶのか」「将来どうありたいか」を明確にすることで、日々の系統学習や探究活動へ向かう主体的なエネルギーを引き出します。
                </p>
              </div>
            </section>

            {/* 【葉4】自律学習 */}
            <section
              className="keio-edu-pillar-block keio-edu-pillar-block--autonomous"
              aria-labelledby="keio-pillar-autonomous-title"
            >
              <div className="keio-edu-pillar-head">
                <span className="keio-systematic-arch-eyebrow">
                  LEAF 04｜【葉4】自律学習 — 自ら計画し、考え抜き、学び続ける力を完成させる
                </span>
                <p className="keio-leaf-benefit">
                  「勉強しなさい」と言われなくても、自分で計画し続けられる習慣へ
                </p>
                <h3
                  id="keio-pillar-autonomous-title"
                  className="keio-systematic-arch-title"
                >
                  受け身から卒業し、「自走する学習者」へ
                </h3>
                <p className="keio-systematic-arch-lead">
                  教えられて受け身で学ぶ状態から卒業し、自分自身で学習をマネジメントできる力を完成させます。受験本番はもちろん、進学後や社会に出てからも一生使える「学び続ける力」を確立します。
                </p>
              </div>

              <div className="keio-autonomous-grid">
                <article className="keio-autonomous-panel">
                  <span className="keio-systematic-item-num" aria-hidden="true">
                    (1)
                  </span>
                  <h4 className="keio-edu-pillar-subhead">
                    自己調整学習とメタ認知の習慣化
                  </h4>
                  <p className="keio-edu-pillar-text">
                    「今の自分に何が足りないか」を客観視（メタ認知）しながら、目標からの逆算による計画立案、集中して取り組む学習習慣、振り返りによる改善を自ら回せるように導きます。
                  </p>
                </article>

                <article className="keio-autonomous-panel">
                  <span className="keio-systematic-item-num" aria-hidden="true">
                    (2)
                  </span>
                  <h4 className="keio-edu-pillar-subhead">
                    「わかる」を「自分でできる」へ定着
                  </h4>
                  <p className="keio-edu-pillar-text">
                    授業で理解した内容を、自らの手で再現し使いこなせるレベルまで演習・定着させます。毎日開放の個別自習ブースと公式LINE質問で、日々の自走習慣を途切れさせません。
                  </p>
                </article>
              </div>
            </section>
          </div>

          {/* 開閉式「慶桜学院が絶対にやらない3つの約束」（初期折りたたみ） */}
          <details className="keio-policy-accordion">
            <summary className="keio-policy-summary keio-tap-feedback">
              <div className="keio-policy-summary-text">
                <span className="keio-policy-badge">タップで展開</span>
                <strong className="keio-policy-heading">
                  指導方針・絶対にやらない「3つの約束」はコチラ
                </strong>
                <span className="keio-policy-oneliner">
                  答えを急がない・ごまかさない・気合いや勘に頼らない――日々の伴走ルールをまとめています。
                </span>
              </div>
              <span className="keio-policy-toggle" aria-hidden="true" />
            </summary>

            <div className="keio-policy-body">
              <div
                className="keio-policy-never-box"
                aria-label="慶桜学院が絶対にやらない3つの約束"
              >
                <h4 className="keio-policy-never-title">
                  慶桜学院が絶対にやらない「3つの約束」
                </h4>
                <ul className="keio-policy-never-list">
                  <li>
                    <strong>1. 答えや手順を先回りして教えすぎない</strong>
                    <span>
                      生徒自ら考える筋道を丁寧にガイドし、「自分の手で解けた」自力再現の感覚を育てます。
                    </span>
                  </li>
                  <li>
                    <strong>
                      2. 「なんとなくわかった」で次のステップへ進ませない
                    </strong>
                    <span>
                      わかったつもりを放置せず、類題の解き直し演習を通じて確実に定着するまで見届けます。
                    </span>
                  </li>
                  <li>
                    <strong>3. 気合や根性の精神論だけで終わらせない</strong>
                    <span>
                      「次は気をつけよう」で終わらせず、ノートの書き方・学習計画・確認テストの仕組みに落とし込みます。
                    </span>
                  </li>
                </ul>
              </div>

              <div className="keio-policy-next-steps">
                <a
                  href="#keio-tuition"
                  onClick={() => handleSectionJump("keio-tuition")}
                  className="keio-policy-step-link keio-tap-feedback"
                >
                  料金を見る
                </a>
                <a
                  href="#keio-exam-calendar"
                  onClick={() => handleSectionJump("keio-exam-calendar")}
                  className="keio-policy-step-link keio-tap-feedback"
                >
                  テスト日程を見る
                </a>
                <a
                  href="#keio-access"
                  onClick={() => handleSectionJump("keio-access")}
                  className="keio-policy-step-link keio-policy-step-link--accent keio-tap-feedback"
                >
                  体験・相談の日程を確認 →
                </a>
              </div>
            </div>
          </details>
        </RevealSection>
        </SectionErrorBoundary>

        {/* 3. Grade Cards（幼児・小学生 HQE Jr. ／ 中学生 ／ 高校生・既卒 HQE Sr. の3カード） */}
        <SectionErrorBoundary
          sectionName="学年別コース・指導"
          fallbackId="keio-courses"
        >
        <RevealSection
          id="keio-courses"
          className="keio-lp-section"
          delayMs={30}
        >
          <div className="keio-section-head">
            <span className="keio-section-eyebrow">COURSES &amp; GRADES</span>
            <h2 id="lp-courses-heading" className="keio-lp-section-title">
              {data.coursesHeading}
            </h2>
            <p className="keio-section-lead">{data.coursesLead}</p>
          </div>
          <div className="keio-course-grid">
            {data.courses.map((course, idx) => {
              const isJuniorHigh = course.gradeLabel.includes("中学生");
              const isElem = course.gradeLabel.includes("小学生");
              const isHigh = course.gradeLabel.includes("高校生");
              return (
                <article
                  key={course.gradeLabel}
                  className={`keio-course-card ${
                    isJuniorHigh ? "keio-course-card--featured" : ""
                  }`}
                  style={{ transitionDelay: `${idx * 80}ms` }}
                >
                  <div className="keio-course-top">
                    <span className="keio-course-grade">
                      {course.gradeLabel}
                    </span>
                    <span className="keio-course-tag">{course.focusTag}</span>
                  </div>
                  <h3 className="keio-course-title">{course.title}</h3>
                  <p className="keio-course-summary">{course.summary}</p>
                  <dl className="keio-course-steps-box">
                    <div className="keio-course-step-row">
                      <dt>最初の1歩</dt>
                      <dd>{course.firstStep}</dd>
                    </div>
                    <div className="keio-course-step-row">
                      <dt>通塾・テストとのつながり</dt>
                      <dd>{course.testConnection}</dd>
                    </div>
                  </dl>
                  <ul className="keio-course-points">
                    {course.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <div className="keio-course-links">
                    {isElem && (
                      <a
                        href="#keio-hqe"
                        onClick={(e) => {
                          e.preventDefault();
                          handleJumpToHqeChild("hqe-jr");
                        }}
                        className="keio-course-link keio-course-link--primary keio-tap-feedback"
                      >
                        HQE Jr.（小・中学生探究）を見る →
                      </a>
                    )}
                    {isJuniorHigh && (
                      <a
                        href="#keio-exam-calendar"
                        onClick={() => handleSectionJump("keio-exam-calendar")}
                        className="keio-course-link keio-course-link--primary keio-tap-feedback"
                      >
                        八街4中のテスト対策日程を見る →
                      </a>
                    )}
                    {isHigh && (
                      <a
                        href="#keio-hqe"
                        onClick={(e) => {
                          e.preventDefault();
                          handleJumpToHqeChild("hqe-sr");
                        }}
                        className="keio-course-link keio-course-link--primary keio-tap-feedback"
                      >
                        HQE Sr.（高校・既卒探究）を見る →
                      </a>
                    )}
                    <a
                      href="#keio-tuition"
                      onClick={() => handleSectionJump("keio-tuition")}
                      className="keio-course-link keio-tap-feedback"
                    >
                      月謝一覧を見る →
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </RevealSection>
        </SectionErrorBoundary>

        {/* 4. University Admissions：「一般選抜」と「総合型・推薦」の二刀流2カラム比較 ＋ 高1→高2→高3ロードマップ */}
        <SectionErrorBoundary
          sectionName="大学入試「二刀流」方針"
          fallbackId="keio-admissions"
        >
        <RevealSection
          id="keio-admissions"
          className="keio-lp-section"
          delayMs={35}
        >
          <div className="keio-section-head">
            <span className="keio-section-eyebrow">
              UNIVERSITY ADMISSIONS｜大学入試「二刀流」方針
            </span>
            <h2 className="keio-lp-section-title">
              一般選抜 × 総合型・推薦選抜の「二刀流」で進路の選択肢を守る
            </h2>
            <p className="keio-section-lead">
              「探究だけで合格できる」といった誇張は一切いたしません。評定平均・基礎学力（系統学習）と、探究・進路設計（科学的探究・キャリア探究）の両輪を鍛え、一般選抜と総合型・学校推薦型選抜の双方に強い受験戦略を実現します。
            </p>
            <p className="keio-section-lead keio-spiral-lead--second">
              2026年12月の中央教育審議会答申でも小・中・高を通じた探究と情報活用の充実が示されるなか、千葉大学をはじめ多くの国公立大の総合型選抜でも、一次選考に加えて共通テスト（新課程「情報Ⅰ」を含む）の学力が求められます（※詳細は各大学の最新募集要項をご確認ください）。基礎学力と科学的探究を両立する「四つ葉スパイラル」で、変化の大きい入試にも揺るがない力を育てます。
            </p>
          </div>

          <div className="keio-admissions-grid">
            {UNIVERSITY_ADMISSIONS_TRACKS.map((track) => (
              <article
                key={track.id}
                className={`keio-admissions-card keio-admissions-card--${track.id}`}
              >
                <span className="keio-admissions-badge">{track.badge}</span>
                <h3 className="keio-admissions-title">{track.title}</h3>
                <p className="keio-admissions-lead">{track.lead}</p>
                <div className="keio-admissions-pillars" aria-label="軸となる学び">
                  {track.pillars.map((p) => (
                    <span key={p} className="keio-admissions-pillar-chip">
                      {p}
                    </span>
                  ))}
                </div>
                <ul className="keio-admissions-points">
                  {track.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* 2027年1月〜 共通テスト直前対策 ＆ 共通テスト後・千葉大対策 時間割 */}
          <div
            id="keio-chibadai-prep"
            className="keio-exam-course-box"
            role="region"
            aria-labelledby="keio-exam-course-title"
          >
            <div className="keio-exam-course-head">
              <span className="keio-section-eyebrow">
                2027 SPECIAL COURSES｜高3生・既卒生 対策講座スケジュール
              </span>
              <h3
                id="keio-exam-course-title"
                className="keio-exam-course-title"
              >
                共通テスト直前対策 ＆ 共通テスト後・千葉大対策 講座時間割
              </h3>
              <p className="keio-exam-course-lead">
                2027年1月から共通テスト本試験までの直前対策と、共通テスト後の千葉大対策を曜日・科目別に開講しています。体験・空き状況・受講相談・無料送迎車のご確認は公式LINEまたはお電話よりお問い合わせください。
              </p>
            </div>

            <div className="keio-exam-course-grid">
              <article className="keio-exam-course-card">
                <span className="keio-exam-course-badge">
                  1月〜共通テストまで
                </span>
                <h4 className="keio-exam-course-card-title">
                  1. 共通テスト直前対策
                </h4>
                <dl className="keio-exam-course-dl">
                  <div className="keio-exam-course-row">
                    <dt>毎週土曜</dt>
                    <dd>
                      共通テスト リーディング英語（8:00〜11:35）
                      <br />
                      共通テスト 数学ⅠAⅡBC（11:40〜16:10）
                    </dd>
                  </div>
                  <div className="keio-exam-course-row">
                    <dt>毎週火曜</dt>
                    <dd>共通テスト 物理（18:05〜21:40）</dd>
                  </div>
                  <div className="keio-exam-course-row">
                    <dt>毎週木曜</dt>
                    <dd>共通テスト 生物（18:05〜21:40）</dd>
                  </div>
                  <div className="keio-exam-course-row">
                    <dt>毎週日曜</dt>
                    <dd>共通テスト 化学（13:30〜16:10）</dd>
                  </div>
                </dl>
              </article>

              <article className="keio-exam-course-card keio-exam-course-card--chiba">
                <span className="keio-exam-course-badge">共通テスト後〜</span>
                <h4 className="keio-exam-course-card-title">
                  2. 共通テスト後・千葉大対策
                </h4>
                <dl className="keio-exam-course-dl">
                  <div className="keio-exam-course-row">
                    <dt>毎週土曜</dt>
                    <dd>
                      千葉大 英語（8:00〜11:35）
                      <br />
                      千葉大 文系数学（11:40〜15:15）
                    </dd>
                  </div>
                  <div className="keio-exam-course-row">
                    <dt>毎週火曜</dt>
                    <dd>千葉大 理系数学（18:05〜21:40）</dd>
                  </div>
                  <div className="keio-exam-course-row">
                    <dt>毎週水曜</dt>
                    <dd>千葉大 物理（18:05〜21:40）</dd>
                  </div>
                  <div className="keio-exam-course-row">
                    <dt>毎週木曜</dt>
                    <dd>千葉大 生物（18:05〜21:40）</dd>
                  </div>
                  <div className="keio-exam-course-row">
                    <dt>毎週日曜</dt>
                    <dd>千葉大 化学（13:30〜16:10）</dd>
                  </div>
                </dl>
              </article>
            </div>

            <div className="keio-exam-course-foot">
              <p className="keio-exam-course-note">
                ※ 受講料金・定員の空き状況・無料送迎車のご確認は個別にご案内いたします。最新の一次発信は本HP・公式Instagram・公式YouTubeでお届けしています。
              </p>
              <div className="keio-exam-course-actions">
                <a
                  href={SITE_LINKS.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="keio-lp-btn keio-lp-btn--line keio-tap-feedback"
                >
                  公式LINEで空き状況・体験を相談する ↗
                </a>
                <a
                  href={SITE_LINKS.phoneHref}
                  className="keio-lp-btn keio-lp-btn--outline keio-tap-feedback"
                >
                  お電話で相談（{SITE_LINKS.phoneDisplay}）
                </a>
              </div>
            </div>
          </div>

          <AdmissionsSugorokuRoadmap headingLevel="h3" />
        </RevealSection>
        </SectionErrorBoundary>

        {/* 信頼の学習塾認証AAA・3つの指導形態・特別講座・志望校ターゲット・5大サポート・合格体験談 */}
        <SectionErrorBoundary
          sectionName="指導形態・サポート・合格体験談"
          fallbackId="keio-voices"
        >
          <SchoolStrengthsSection />
        </SectionErrorBoundary>

        {/* 学年別 1週間リアル通塾モデル ＆ 安心月額ガイド */}
        <SectionErrorBoundary
          sectionName="学年別 1週間リアル通塾モデル"
          fallbackId="keio-weekly-model"
        >
          <WeeklyModelSection onSectionJump={handleSectionJump} />
        </SectionErrorBoundary>

        {/* 授業料一覧・スカラシップ制度・HP限定3大特典 */}
        <SectionErrorBoundary sectionName="授業料一覧" fallbackId="keio-tuition">
          <TuitionSection />
        </SectionErrorBoundary>

        {/* 慶桜学院からのお知らせ掲示板（模試・季節講習・英検/数検・キャリアセミナー等） */}
        <SectionErrorBoundary sectionName="お知らせ掲示板" fallbackId="keio-notices">
          <NoticesBulletinSection />
        </SectionErrorBoundary>

        {/* 定期テスト・実力テスト・模試カレンダー */}
        <SectionErrorBoundary
          sectionName="テスト・入試日程カレンダー"
          fallbackId="keio-exam-calendar"
        >
          <ExamCalendarSection initialTodayJstKey={initialTodayJstKey} />
        </SectionErrorBoundary>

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

          {/* 安心の3ステップ相談ガイド（迷わず踏み出せる最小要約） */}
          <div
            className="keio-easy-3steps"
            role="region"
            aria-label="安心の3ステップ相談導線"
          >
            <div className="keio-easy-3step">
              <span className="keio-easy-3step-num">01</span>
              <div className="keio-easy-3step-body">
                <strong>LINE・お電話で一言相談</strong>
                <span>「体験希望」「中2・相談」だけでOK（個人情報入力不要）</span>
              </div>
            </div>
            <div className="keio-easy-3step">
              <span className="keio-easy-3step-num">02</span>
              <div className="keio-easy-3step-body">
                <strong>専用アカウントで日程調整</strong>
                <span>ご家庭の都合に合わせて体験・個別相談の日時を確定</span>
              </div>
            </div>
            <div className="keio-easy-3step">
              <span className="keio-easy-3step-num">03</span>
              <div className="keio-easy-3step-body">
                <strong>ワーク1冊で無料体験・相談</strong>
                <span>予習・教材購入不要、強引な勧誘は一切ありません</span>
              </div>
            </div>
          </div>

          <details className="keio-flow-details">
            <summary className="keio-flow-details-summary keio-tap-feedback">
              <span>詳しい4ステップ（専用アカウント発行〜入塾まで）を見る</span>
              <span className="keio-flow-details-pill" aria-hidden="true">
                開閉
              </span>
            </summary>
            <ol className="keio-flow-grid keio-flow-grid--inside">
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
          </details>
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

        {/* 公式 YouTube 紹介動画セクション（公開動画を自動検出） */}
        <SectionErrorBoundary sectionName="公式YouTube紹介動画" fallbackId="keio-video">
          <YouTubeIntroSection latestVideo={latestVideo} />
        </SectionErrorBoundary>

        {/* 教室アクセス・お問い合わせ（公式LINE / 電話 / メール）・講師募集 */}
        <SectionErrorBoundary
          sectionName="アクセス・お問い合わせ"
          fallbackId="keio-access"
        >
          <AccessContactSection />
        </SectionErrorBoundary>

        {/* 下部アクション導線 */}
        <RevealSection className="keio-bottom-cta" delayMs={80}>
          <div className="keio-bottom-cta-inner">
            <p className="keio-bottom-cta-eyebrow">NEXT STEP</p>
            <h2 className="keio-bottom-cta-title">
              {audience === "student"
                ? "自分のペースで、「わかる」と「おもしろい」を始めよう。"
                : "基礎学力と将来の主体性、どちらも大切にする学びをご案内します。"}
            </h2>
            {/* 最新PDCA反映：最下部 CTA 直上の3つの安心保証（リスクリバーサル） */}
            <div
              className="keio-bottom-guarantee-row"
              role="list"
              aria-label="体験・相談時の3つの安心"
            >
              <span className="keio-guarantee-pill" role="listitem">
                ✓ 強引な勧誘・営業電話は一切なし
              </span>
              <span className="keio-guarantee-pill" role="listitem">
                ✓ 志望校・進路が未定でも相談可能
              </span>
              <span className="keio-guarantee-pill" role="listitem">
                ✓ 専用アカウントで相談履歴が残り安心
              </span>
            </div>

            {/* 18:00 PDCA反映：体験授業の心理的ハードルを下げる「自力再現体験の3つの約束」 */}
            <div
              className="keio-bottom-trial-guide"
              role="note"
              aria-label="体験授業の進め方"
            >
              <p className="keio-bottom-trial-guide-title">
                【体験授業・学習相談の3つの約束】
              </p>
              <ul className="keio-bottom-trial-guide-list">
                <li>
                  <strong>① 持ち物は「学校ワークや前回のテスト答案」1冊でOK</strong>
                  <span>（点数は気にせず、手が止まった問題をお持ちください）</span>
                </li>
                <li>
                  <strong>② 答えを先回りして教えず、「なぜ？」を一緒に言語化</strong>
                  <span>（講師が解き方を押し付けず、どこで詰まったかを特定します）</span>
                </li>
                <li>
                  <strong>③ 最後に「自力で解き直せるか」をその場で確認</strong>
                  <span>（「なんとなくわかった」で終わらせず、解ける成功体験を持ち帰れます）</span>
                </li>
              </ul>
            </div>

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
              <span className="keio-cta-night-sub">
                ※ 公式LINEは夜間・早朝でも24時間送信いただけます。お名前や学年だけでもお気軽にご相談ください。
              </span>
            </p>
          </div>
        </RevealSection>
      </main>

      <footer className="keio-footer">
        <div className="keio-footer-brand">
          <img
            src="/images/logos/keio-emblem-logo.webp"
            alt="理系・文系総合進学塾 慶桜学院 桜紋章ロゴ"
            width={512}
            height={512}
            className="keio-footer-logo keio-footer-logo--emblem"
            loading="lazy"
            decoding="async"
          />
        </div>
        <p className="keio-footer-meta">
          {SITE_LINKS.address} ／ TEL:{" "}
          <a href={SITE_LINKS.phoneHref} className="keio-footer-sns-link">
            {SITE_LINKS.phoneDisplay}
          </a>
          （{SITE_LINKS.openDaysDisplay} {SITE_LINKS.phoneHoursDisplay}）
        </p>
        <p className="keio-footer-cert">
          {SITE_LINKS.certificationLabel}（認証番号：
          {SITE_LINKS.certificationNumber}）
        </p>
        <nav className="keio-footer-sns" aria-label="公式SNS・連絡先・関連ページリンク">
          <Link href="/inquiry" className="keio-footer-sns-link">
            科学的探究（HQE Jr./Sr.）特設ページ
          </Link>
          <span aria-hidden="true">／</span>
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
        <p className="keio-footer-copy" suppressHydrationWarning>
          © {copyrightYear} 慶桜学院（千葉県八街市）
        </p>
      </footer>

      {/* どこからでも選べる導線：スマホ下部固定バー ＋ 右下クイックメニュー */}
      <FloatingNavControls />
    </div>
  );
}
