"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { MEDIA_ASSETS } from "@/config/mediaAssets";
import { SITE_LINKS } from "@/config/siteLinks";
import {
  ADMISSIONS_ROADMAP_STEPS,
  HQE_COMPARISON_ROWS,
  HQE_COURSES,
  INQUIRY_EMPATHY_ITEMS,
  INQUIRY_FAQS,
  INQUIRY_QUICK_POINTS,
} from "@/data/inquiryLpData";

type AccordionId = "hqe-jr" | "hqe-sr" | "yotsuba-spiral" | "research-terms";

const ALL_ACCORDION_IDS: AccordionId[] = [
  "hqe-jr",
  "hqe-sr",
  "yotsuba-spiral",
  "research-terms",
];

function isAccordionId(value: string): value is AccordionId {
  return (ALL_ACCORDION_IDS as string[]).includes(value);
}

/**
 * 慶桜学院（八街校）「科学的探究（HATSUGA QUEST EDUCATION）」LP／サブページ
 *
 * - 初期状態は4つの主要アコーディオンを折りたたんで要点をすっきり提示
 * - URLハッシュ（#hqe-jr / #hqe-sr / #yotsuba-spiral / #research-terms）での自動展開と
 *   「すべて開く／すべて閉じる」ボタンに対応
 * - 四つ葉スパイラル図解はネイティブ <dialog closedby="any"> で拡大表示（Safari向けフォールバック付き）
 */
export default function ScientificInquiryLp() {
  const modalRef = useRef<HTMLDialogElement | null>(null);
  const modalTitleId = useId();
  const tableCaptionId = useId();

  // 初期状態はすべて折りたたみ（URLハッシュ指定時のみ該当項目を自動展開）
  const [openSections, setOpenSections] = useState<Record<AccordionId, boolean>>({
    "hqe-jr": false,
    "hqe-sr": false,
    "yotsuba-spiral": false,
    "research-terms": false,
  });

  // URLハッシュの変化を検知し、該当アコーディオンを自動展開＆スクロール
  useEffect(() => {
    const syncFromHash = () => {
      const rawHash = window.location.hash.replace(/^#/, "");
      if (isAccordionId(rawHash)) {
        setOpenSections((prev) => ({ ...prev, [rawHash]: true }));
        requestAnimationFrame(() => {
          const target = document.getElementById(rawHash);
          if (target) {
            const reduced = window.matchMedia(
              "(prefers-reduced-motion: reduce)"
            ).matches;
            target.scrollIntoView({
              behavior: reduced ? "auto" : "smooth",
              block: "start",
            });
          }
        });
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  // Safari 等 closedby 未対応ブラウザ向けの light-dismiss（背景クリックで閉じる）フォールバック
  useEffect(() => {
    const dialog = modalRef.current;
    if (!dialog) return;
    if (
      typeof HTMLDialogElement !== "undefined" &&
      "closedBy" in HTMLDialogElement.prototype
    ) {
      return;
    }

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  const handleOpenSpiralModal = () => {
    const dialog = modalRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
    }
  };

  const handleToggleSection = (id: AccordionId) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleOpenAll = () => {
    setOpenSections({
      "hqe-jr": true,
      "hqe-sr": true,
      "yotsuba-spiral": true,
      "research-terms": true,
    });
  };

  const handleCloseAll = () => {
    setOpenSections({
      "hqe-jr": false,
      "hqe-sr": false,
      "yotsuba-spiral": false,
      "research-terms": false,
    });
  };

  const handleJumpAndOpen = (id: AccordionId) => {
    setOpenSections((prev) => ({ ...prev, [id]: true }));
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${id}`);
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) {
          const reduced = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          ).matches;
          el.scrollIntoView({
            behavior: reduced ? "auto" : "smooth",
            block: "start",
          });
        }
      });
    }
  };

  const jrCourse = HQE_COURSES[0];
  const srCourse = HQE_COURSES[1];
  const allGlossary = [...jrCourse.glossary, ...srCourse.glossary];

  return (
    <div className="keio-page-shell keio-inq-shell">
      {/* ヘッダー：公式バナー（定数管理）＋サブページナビ */}
      <header className="keio-header keio-header--centered keio-inq-header">
        <div className="keio-header-banner-band">
          <Link
            href="/"
            className="keio-header-banner-link"
            aria-label="理系・文系総合進学塾 慶桜学院 八街校 トップページへ戻る"
          >
            <picture>
              <source
                media="(max-width: 768px)"
                srcSet={MEDIA_ASSETS.officialBannerCompact.src}
              />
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
            </picture>
          </Link>
        </div>

        <div className="keio-inq-topbar">
          <Link href="/" className="keio-inq-back-link">
            ← 慶桜学院トップへ戻る
          </Link>
          <nav className="keio-inq-nav" aria-label="科学的探究ページ内メニュー">
            <button
              type="button"
              className="keio-inq-nav-link keio-inq-nav-btn"
              onClick={() => handleJumpAndOpen("hqe-jr")}
            >
              ① HQE Jr.
            </button>
            <button
              type="button"
              className="keio-inq-nav-link keio-inq-nav-btn"
              onClick={() => handleJumpAndOpen("hqe-sr")}
            >
              ② HQE Sr.
            </button>
            <button
              type="button"
              className="keio-inq-nav-link keio-inq-nav-btn"
              onClick={() => handleJumpAndOpen("yotsuba-spiral")}
            >
              ③ 四つ葉スパイラル
            </button>
            <button
              type="button"
              className="keio-inq-nav-link keio-inq-nav-btn"
              onClick={() => handleJumpAndOpen("research-terms")}
            >
              ④ 研究作法・用語
            </button>
            <a
              href="#inq-cta"
              className="keio-inq-nav-link keio-inq-nav-link--cta"
            >
              体験・資料請求
            </a>
          </nav>
        </div>
      </header>

      <main className="keio-inq-main">
        {/* 1. Hero セクション */}
        <section className="keio-inq-hero" aria-labelledby="inq-hero-title">
          <div className="keio-inq-hero-grid">
            <div className="keio-inq-hero-copy">
              <div className="keio-inq-eyebrow-row">
                <span className="keio-inq-eyebrow">
                  SCIENTIFIC INQUIRY｜八街校 科学的探究プログラム
                </span>
                <span className="keio-inq-cert-tag">
                  全国学習塾協会 学習塾認証AAA（{SITE_LINKS.certificationNumber}）
                </span>
              </div>
              <h1 id="inq-hero-title" className="keio-inq-hero-title">
                答えを急がない。ごまかさない。
                <br />
                本物の「問い」と「検証力」を育てる科学的探究
              </h1>
              <p className="keio-inq-hero-lead">
                ネット検索をまとめるだけの「調べ学習」から卒業し、仮説を立て、条件をそろえて確かめ、自分の言葉で根拠を示す力を育てます。5教科の系統学習と両立する「四つ葉スパイラル」で、定期テスト・一般選抜・総合型選抜のすべてにつながる力を養成します。
              </p>

              <div className="keio-inq-hero-actions">
                <a
                  href={SITE_LINKS.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="keio-lp-btn keio-lp-btn--line"
                >
                  公式LINEで無料体験を予約する ↗
                </a>
                <a href="#inq-cta" className="keio-lp-btn keio-lp-btn--primary">
                  資料請求・個別相談のご案内 ↓
                </a>
              </div>
              <p className="keio-inq-hero-note">
                ※小・中・高・既卒生対応（文系志望も歓迎）／「探究だけで合格」といった誇張は行わず、評定平均・基礎学力との二刀流で支えます。
              </p>
            </div>

            <aside
              className="keio-inq-hero-visual"
              aria-label="HATSUGA QUEST EDUCATION 公式シンボル"
            >
              <div className="keio-inq-hqe-badge-card">
                <img
                  src={MEDIA_ASSETS.hqeLogo.src}
                  alt={MEDIA_ASSETS.hqeLogo.alt}
                  width={MEDIA_ASSETS.hqeLogo.width}
                  height={MEDIA_ASSETS.hqeLogo.height}
                  className="keio-inq-hqe-logo"
                  loading="eager"
                  decoding="async"
                />
                <div className="keio-inq-hqe-badge-meta">
                  <span className="keio-inq-hqe-sub">
                    HATSUGA QUEST EDUCATION
                  </span>
                  <strong className="keio-inq-hqe-name">
                    慶桜学院 科学的探究プログラム
                  </strong>
                  <p className="keio-inq-hqe-desc">
                    HQE Jr.（小・中学生）と HQE Sr.（高校生・既卒生）の2段階で、興味の芽を大学入試・社会で通用する検証力へ育てます。
                  </p>
                </div>
              </div>
            </aside>
          </div>

          {/* 30秒で全体像がわかる3要点 */}
          <div
            className="keio-inq-summary-grid"
            aria-label="保護者のための30秒サマリー"
          >
            {INQUIRY_QUICK_POINTS.map((pt) => (
              <article key={pt.badge} className="keio-inq-summary-card">
                <span className="keio-inq-summary-badge">{pt.badge}</span>
                <h2 className="keio-inq-summary-title">{pt.title}</h2>
                <p className="keio-inq-summary-text">{pt.summary}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 2. Empathy セクション：保護者の3つの悩み */}
        <section
          id="inq-empathy"
          className="keio-inq-section"
          aria-labelledby="inq-empathy-title"
        >
          <div className="keio-inq-section-head">
            <span className="keio-inq-kicker">01｜EMPATHY</span>
            <h2 id="inq-empathy-title" className="keio-inq-section-title">
              保護者さまが感じやすい、探究学習の「3つのご不安」
            </h2>
            <p className="keio-inq-section-lead">
              「調べ学習で終わらないか」「テーマを決められるか」「評定・一般入試と両立できるか」――よくある3つのご不安に、慶桜学院の仕組みでお応えします。
            </p>
          </div>

          <div className="keio-inq-empathy-grid">
            {INQUIRY_EMPATHY_ITEMS.map((item) => (
              <article key={item.index} className="keio-inq-empathy-card">
                <div className="keio-inq-empathy-top">
                  <span className="keio-inq-empathy-num" aria-hidden="true">
                    {item.index}
                  </span>
                  <span className="keio-inq-empathy-tag">{item.tag}</span>
                </div>
                <p className="keio-inq-empathy-worry">{item.worry}</p>
                <div className="keio-inq-empathy-answer">
                  <h3 className="keio-inq-empathy-answer-title">
                    {item.answerTitle}
                  </h3>
                  <p className="keio-inq-empathy-answer-body">
                    {item.answerBody}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 3. Inquiry Accordion：4大テーマのアコーディオン（初期折りたたみ＋一括開閉・URLハッシュ対応） */}
        <section
          id="inq-details"
          className="keio-inq-section"
          aria-labelledby="inq-details-title"
        >
          <div className="keio-inq-section-head keio-inq-accordion-head">
            <div>
              <span className="keio-inq-kicker">
                02｜PROGRAM DETAILS（項目別アコーディオン）
              </span>
              <h2 id="inq-details-title" className="keio-inq-section-title">
                知りたい項目だけ開いて確認できる、科学的探究の全体像
              </h2>
              <p className="keio-inq-section-lead">
                初期状態は要点を絞って折りたたんでいます。気になる項目をタップして詳細をご覧ください。
              </p>
            </div>
            <div className="keio-inq-bulk-controls">
              <button
                type="button"
                className="keio-inq-bulk-btn"
                onClick={handleOpenAll}
              >
                すべて開く
              </button>
              <button
                type="button"
                className="keio-inq-bulk-btn keio-inq-bulk-btn--ghost"
                onClick={handleCloseAll}
              >
                すべて閉じる
              </button>
            </div>
          </div>

          <div className="keio-inq-accordion-stack">
            {/* ① HQE Jr.（小・中学生／グループ探究） */}
            <article
              id="hqe-jr"
              className={`keio-inq-acc-card ${
                openSections["hqe-jr"] ? "is-open" : ""
              }`}
            >
              <h3 className="keio-inq-acc-heading">
                <button
                  type="button"
                  className="keio-inq-acc-trigger"
                  aria-expanded={openSections["hqe-jr"]}
                  aria-controls="panel-hqe-jr"
                  onClick={() => handleToggleSection("hqe-jr")}
                >
                  <span className="keio-inq-acc-meta">
                    <span className="keio-inq-acc-badge">① HQE Jr.</span>
                    <span className="keio-inq-acc-title">
                      小・中学生／グループ探究（対照実験・根拠ある発表）
                    </span>
                    <span className="keio-inq-acc-teaser">
                      身近な「なんでだろう？」を仲間と検証し、中1ギャップ予防と高校入試の記述・資料読解力を育てます。
                    </span>
                  </span>
                  <span className="keio-inq-acc-icon" aria-hidden="true" />
                </button>
              </h3>
              {openSections["hqe-jr"] && (
                <div id="panel-hqe-jr" className="keio-inq-acc-panel">
                  <div className="keio-inq-course-card keio-inq-course-card--jr">
                    <div className="keio-inq-course-head">
                      <img
                        src={MEDIA_ASSETS.hqeLogo.src}
                        alt="HQE Jr. シンボルロゴ"
                        width={64}
                        height={96}
                        className="keio-inq-course-mini-logo"
                        loading="lazy"
                        decoding="async"
                      />
                      <div>
                        <div className="keio-inq-course-badges">
                          <span className="keio-inq-course-code">
                            {jrCourse.code}
                          </span>
                          <span className="keio-inq-course-style">
                            {jrCourse.styleBadge}
                          </span>
                        </div>
                        <h4 className="keio-inq-course-name">
                          {jrCourse.name}
                        </h4>
                        <p className="keio-inq-course-target">
                          {jrCourse.target}
                        </p>
                      </div>
                    </div>
                    <p className="keio-inq-course-lead">{jrCourse.lead}</p>
                    <ul className="keio-inq-course-list">
                      {jrCourse.highlights.map((hl) => (
                        <li key={hl}>{hl}</li>
                      ))}
                    </ul>
                    <div className="keio-inq-parent-merit">
                      <span className="keio-inq-parent-merit-label">
                        保護者さまにとってのメリット
                      </span>
                      <p>{jrCourse.parentBenefit}</p>
                    </div>
                  </div>
                </div>
              )}
            </article>

            {/* ② HQE Sr.（高校生・既卒／個人探究と高1〜高3ロードマップ） */}
            <article
              id="hqe-sr"
              className={`keio-inq-acc-card ${
                openSections["hqe-sr"] ? "is-open" : ""
              }`}
            >
              <h3 className="keio-inq-acc-heading">
                <button
                  type="button"
                  className="keio-inq-acc-trigger"
                  aria-expanded={openSections["hqe-sr"]}
                  aria-controls="panel-hqe-sr"
                  onClick={() => handleToggleSection("hqe-sr")}
                >
                  <span className="keio-inq-acc-meta">
                    <span className="keio-inq-acc-badge">② HQE Sr.</span>
                    <span className="keio-inq-acc-title">
                      高校生・既卒／個人探究と高1〜高3入試ロードマップ
                    </span>
                    <span className="keio-inq-acc-teaser">
                      一般選抜と総合型・推薦選抜の「二刀流」。高1（設計）→高2（検証・発表）→高3（書類・口頭試問・過去問）の3段階で仕上げます。
                    </span>
                  </span>
                  <span className="keio-inq-acc-icon" aria-hidden="true" />
                </button>
              </h3>
              {openSections["hqe-sr"] && (
                <div id="panel-hqe-sr" className="keio-inq-acc-panel">
                  <div className="keio-inq-course-card keio-inq-course-card--sr">
                    <div className="keio-inq-course-head">
                      <img
                        src={MEDIA_ASSETS.hqeLogo.src}
                        alt="HQE Sr. シンボルロゴ"
                        width={64}
                        height={96}
                        className="keio-inq-course-mini-logo"
                        loading="lazy"
                        decoding="async"
                      />
                      <div>
                        <div className="keio-inq-course-badges">
                          <span className="keio-inq-course-code">
                            {srCourse.code}
                          </span>
                          <span className="keio-inq-course-style">
                            {srCourse.styleBadge}
                          </span>
                        </div>
                        <h4 className="keio-inq-course-name">
                          {srCourse.name}
                        </h4>
                        <p className="keio-inq-course-target">
                          {srCourse.target}
                        </p>
                      </div>
                    </div>
                    <p className="keio-inq-course-lead">{srCourse.lead}</p>
                    <ul className="keio-inq-course-list">
                      {srCourse.highlights.map((hl) => (
                        <li key={hl}>{hl}</li>
                      ))}
                    </ul>
                    <div className="keio-inq-parent-merit">
                      <span className="keio-inq-parent-merit-label">
                        保護者さまにとってのメリット
                      </span>
                      <p>{srCourse.parentBenefit}</p>
                    </div>
                  </div>

                  <div className="keio-inq-subblock">
                    <h4 className="keio-inq-subblock-title">
                      高1 → 高2 → 高3｜大学入試「二刀流」3段階ロードマップ
                    </h4>
                    <ol className="keio-inq-roadmap-grid">
                      {ADMISSIONS_ROADMAP_STEPS.map((step) => (
                        <li key={step.grade} className="keio-inq-roadmap-card">
                          <div className="keio-inq-roadmap-head">
                            <span className="keio-inq-roadmap-grade">
                              {step.grade}
                            </span>
                            <span className="keio-inq-roadmap-phase">
                              {step.phase}
                            </span>
                          </div>
                          <h5 className="keio-inq-roadmap-title">
                            {step.title}
                          </h5>
                          <p className="keio-inq-roadmap-desc">
                            {step.description}
                          </p>
                          <ul className="keio-inq-roadmap-outputs">
                            {step.outputs.map((out) => (
                              <li key={out}>{out}</li>
                            ))}
                          </ul>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}
            </article>

            {/* ③ 系統学習との両輪（四つ葉スパイラル）＋比較表＋拡大モーダル図解 */}
            <article
              id="yotsuba-spiral"
              className={`keio-inq-acc-card ${
                openSections["yotsuba-spiral"] ? "is-open" : ""
              }`}
            >
              <h3 className="keio-inq-acc-heading">
                <button
                  type="button"
                  className="keio-inq-acc-trigger"
                  aria-expanded={openSections["yotsuba-spiral"]}
                  aria-controls="panel-yotsuba-spiral"
                  onClick={() => handleToggleSection("yotsuba-spiral")}
                >
                  <span className="keio-inq-acc-meta">
                    <span className="keio-inq-acc-badge">
                      ③ 四つ葉スパイラル
                    </span>
                    <span className="keio-inq-acc-title">
                      系統学習との両輪・HQE Jr./Sr. 比較表・図解（拡大対応）
                    </span>
                    <span className="keio-inq-acc-teaser">
                      理系・文系総合進学塾だからこそ実現できる「系統学習 × 科学的探究 × キャリア探究 × 自律学習」の循環とコース比較表。
                    </span>
                  </span>
                  <span className="keio-inq-acc-icon" aria-hidden="true" />
                </button>
              </h3>
              {openSections["yotsuba-spiral"] && (
                <div id="panel-yotsuba-spiral" className="keio-inq-acc-panel">
                  <div className="keio-inq-spiral-layout">
                    <div className="keio-inq-spiral-points">
                      <article className="keio-inq-spiral-step">
                        <span className="keio-inq-spiral-step-tag">
                          系統学習 → 科学的探究
                        </span>
                        <h4>概念理解の土台があるから、深い仮説と分析ができる</h4>
                        <p>
                          丸暗記ではなく「概念」から理解する系統学習（認知科学・脳科学ベース）で得た知識を、現実の問いを検証する道具として活用します。
                        </p>
                      </article>

                      <article className="keio-inq-spiral-step">
                        <span className="keio-inq-spiral-step-tag">
                          科学的探究 → 系統学習
                        </span>
                        <h4>「自分で確かめたい」が、自ら机に向かう原動力になる</h4>
                        <p>
                          「データを読み解くには数学が必要」「英語文献を読みたい」と学びが自分事になり、定期テスト・模試・一般入試の集中力が高まります。
                        </p>
                      </article>

                      <article className="keio-inq-spiral-step">
                        <span className="keio-inq-spiral-step-tag">
                          理系・文系総合進学塾の根拠
                        </span>
                        <h4>4つの学びが循環し、二刀流で進路の選択肢を守る</h4>
                        <p>
                          理系の論理・データ分析と文系の読解・言語化を一体で指導するからこそ、一般選抜と総合型・推薦選抜の双方で通用する力が育ちます。
                        </p>
                      </article>
                    </div>

                    <figure className="keio-inq-diagram-card">
                      <button
                        type="button"
                        className="keio-inq-diagram-trigger"
                        onClick={handleOpenSpiralModal}
                        aria-haspopup="dialog"
                        aria-label="四つ葉スパイラル図解を拡大表示する"
                      >
                        <img
                          src={MEDIA_ASSETS.yotsubaSpiralDiagram.src}
                          alt={MEDIA_ASSETS.yotsubaSpiralDiagram.alt}
                          width={MEDIA_ASSETS.yotsubaSpiralDiagram.width}
                          height={MEDIA_ASSETS.yotsubaSpiralDiagram.height}
                          className="keio-inq-diagram-img"
                          loading="lazy"
                          decoding="async"
                        />
                        <span className="keio-inq-diagram-zoom-pill">
                          タップして図解を拡大表示
                        </span>
                      </button>
                      <figcaption className="keio-inq-diagram-cap">
                        慶桜学院 独自メソッド「四つ葉スパイラル」図解（クリック／タップで拡大表示）
                      </figcaption>
                    </figure>
                  </div>

                  {/* レスポンシブ比較表（@container でスマホ縦積みカード化） */}
                  <div
                    tabIndex={0}
                    role="region"
                    aria-labelledby={tableCaptionId}
                    className="keio-inq-table-wrapper keio-inq-subblock"
                  >
                    <table className="keio-inq-compare-table">
                      <caption
                        id={tableCaptionId}
                        className="keio-inq-table-caption"
                      >
                        HQE Jr.（小・中学生）と HQE Sr.（高校生・既卒生）の違い一覧
                      </caption>
                      <thead>
                        <tr>
                          <th scope="col">比較項目</th>
                          <th scope="col">HQE Jr.（小・中学生）</th>
                          <th scope="col">HQE Sr.（高校生・既卒生）</th>
                        </tr>
                      </thead>
                      <tbody>
                        {HQE_COMPARISON_ROWS.map((row) => (
                          <tr key={row.item}>
                            <th scope="row">{row.item}</th>
                            <td>{row.jr}</td>
                            <td>{row.sr}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </article>

            {/* ④ 研究作法・専門用語（DOE・帰無仮説・境界条件などの詳細） */}
            <article
              id="research-terms"
              className={`keio-inq-acc-card ${
                openSections["research-terms"] ? "is-open" : ""
              }`}
            >
              <h3 className="keio-inq-acc-heading">
                <button
                  type="button"
                  className="keio-inq-acc-trigger"
                  aria-expanded={openSections["research-terms"]}
                  aria-controls="panel-research-terms"
                  onClick={() => handleToggleSection("research-terms")}
                >
                  <span className="keio-inq-acc-meta">
                    <span className="keio-inq-acc-badge">
                      ④ 研究作法・専門用語
                    </span>
                    <span className="keio-inq-acc-title">
                      DOE・帰無仮説・境界条件・対照実験の保護者向けかんたん解説
                    </span>
                    <span className="keio-inq-acc-teaser">
                      難しそうに聞こえる研究作法を噛み砕いて解説。文系志望でもそのまま活きる「ごまかさない思考法」です。
                    </span>
                  </span>
                  <span className="keio-inq-acc-icon" aria-hidden="true" />
                </button>
              </h3>
              {openSections["research-terms"] && (
                <div id="panel-research-terms" className="keio-inq-acc-panel">
                  <div className="keio-inq-glossary keio-inq-glossary--expanded">
                    <p className="keio-inq-glossary-head">
                      「答えを急がない・ごまかさない」を支える4つの研究作法
                    </p>
                    <dl className="keio-inq-glossary-grid">
                      {allGlossary.map((g) => (
                        <div key={g.term} className="keio-inq-glossary-card">
                          <dt>{g.term}</dt>
                          <dd>{g.plainExplanation}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              )}
            </article>
          </div>
        </section>

        {/* 4. FAQ & CTA セクション */}
        <section
          id="inq-faq"
          className="keio-inq-section"
          aria-labelledby="inq-faq-title"
        >
          <div className="keio-inq-section-head">
            <span className="keio-inq-kicker">03｜FAQ</span>
            <h2 id="inq-faq-title" className="keio-inq-section-title">
              保護者さまからよくあるご質問
            </h2>
          </div>

          <div className="keio-inq-faq-list">
            {INQUIRY_FAQS.map((faq) => (
              <details key={faq.q} className="keio-inq-faq-item">
                <summary className="keio-inq-faq-summary">
                  <span>{faq.q}</span>
                  <span className="keio-inq-faq-plus" aria-hidden="true" />
                </summary>
                <p className="keio-inq-faq-answer">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section
          id="inq-cta"
          className="keio-inq-cta-box"
          aria-labelledby="inq-cta-title"
        >
          <span className="keio-inq-cta-eyebrow">
            TRIAL &amp; CONSULTATION｜無料体験・資料請求
          </span>
          <h2 id="inq-cta-title" className="keio-inq-cta-title">
            まずは「お子さまに合う探究と系統学習の両立プラン」を一緒に整理しませんか？
          </h2>
          <p className="keio-inq-cta-lead">
            「HQE Jr. と Sr. のどちらが合うか知りたい」「定期テスト対策や月謝とあわせて相談したい」など、まだ入塾を決めていない段階でも大歓迎です。強引な勧誘・営業電話は一切行いません。
          </p>

          <div className="keio-inq-cta-guarantees" role="list">
            <span className="keio-guarantee-pill" role="listitem">
              ✓ 強引な勧誘は一切なし
            </span>
            <span className="keio-guarantee-pill" role="listitem">
              ✓ テーマ未定・文系志望でも相談OK
            </span>
            <span className="keio-guarantee-pill" role="listitem">
              ✓ 夜間・早朝も公式LINE24時間受付
            </span>
          </div>

          <div className="keio-inq-cta-actions">
            <a
              href={SITE_LINKS.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="keio-lp-btn keio-lp-btn--line"
            >
              公式LINEで体験予約・資料請求する ↗
            </a>
            <a
              href={SITE_LINKS.phoneHref}
              className="keio-lp-btn keio-lp-btn--primary"
            >
              お電話で相談（{SITE_LINKS.phoneDisplay}）
            </a>
            <Link href="/#keio-tuition" className="keio-inq-btn-secondary">
              授業料一覧・通常コースを見る
            </Link>
          </div>
          <p className="keio-inq-cta-note">
            ※公式LINEでは「科学的探究の資料希望」「学年・気になること」をお送りいただくだけで個別にご案内します。
          </p>
        </section>
      </main>

      {/* フッター：公式ロゴ・八街校表記・認証AAA */}
      <footer className="keio-footer keio-inq-footer">
        <div className="keio-footer-brand">
          <img
            src={MEDIA_ASSETS.officialBannerCompact.src}
            alt={MEDIA_ASSETS.officialBannerCompact.alt}
            width={MEDIA_ASSETS.officialBannerCompact.width}
            height={MEDIA_ASSETS.officialBannerCompact.height}
            className="keio-footer-logo keio-footer-logo--plate"
            loading="lazy"
            decoding="async"
          />
        </div>
        <p className="keio-footer-meta">
          {SITE_LINKS.address} ／ TEL:{" "}
          <a href={SITE_LINKS.phoneHref} className="keio-footer-sns-link">
            {SITE_LINKS.phoneDisplay}
          </a>
        </p>
        <p className="keio-footer-cert">
          {SITE_LINKS.certificationLabel}（認証番号:
          {SITE_LINKS.certificationNumber}）
        </p>
        <p className="keio-footer-sns">
          <Link href="/" className="keio-footer-sns-link">
            慶桜学院 トップページ
          </Link>
          {" ／ "}
          <a
            href={SITE_LINKS.lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="keio-footer-sns-link"
          >
            公式 LINE
          </a>
          {" ／ "}
          <a
            href={SITE_LINKS.youtubeChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="keio-footer-sns-link"
          >
            公式 YouTube
          </a>
        </p>
        <p className="keio-footer-copy">© 2026 慶桜学院（千葉県八街市）</p>
      </footer>

      {/* 四つ葉スパイラル図解 拡大表示モーダル（ネイティブ <dialog closedby="any">） */}
      <dialog
        ref={modalRef}
        className="keio-inq-modal"
        aria-labelledby={modalTitleId}
        {...({ closedby: "any" } as Record<string, string>)}
      >
        <div className="keio-inq-modal-inner">
          <div className="keio-inq-modal-header">
            <h1 id={modalTitleId} className="keio-inq-modal-title">
              四つ葉スパイラル学習カリキュラム図解（拡大表示）
            </h1>
            <form method="dialog">
              <button
                type="submit"
                className="keio-inq-modal-close"
                aria-label="拡大表示を閉じる"
                autoFocus
              >
                × 閉じる
              </button>
            </form>
          </div>
          <div className="keio-inq-modal-body">
            <img
              src={MEDIA_ASSETS.yotsubaSpiralDiagram.src}
              alt={MEDIA_ASSETS.yotsubaSpiralDiagram.alt}
              width={MEDIA_ASSETS.yotsubaSpiralDiagram.width}
              height={MEDIA_ASSETS.yotsubaSpiralDiagram.height}
              className="keio-inq-modal-img"
            />
          </div>
          <p className="keio-inq-modal-hint">
            枠外のクリック、または Esc キーでも閉じられます。
          </p>
        </div>
      </dialog>
    </div>
  );
}
