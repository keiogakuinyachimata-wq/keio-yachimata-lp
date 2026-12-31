"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { MEDIA_ASSETS } from "@/config/mediaAssets";
import { SITE_LINKS } from "@/config/siteLinks";
import {
  HQE_COMPARISON_ROWS,
  HQE_COURSES,
  HQE_DIFFERENCE_POINTS,
  INQUIRY_EMPATHY_ITEMS,
  INQUIRY_FAQS,
  INQUIRY_QUICK_POINTS,
} from "@/data/inquiryLpData";
import { AdmissionsSugorokuRoadmap } from "@/components/AdmissionsSugorokuRoadmap";
import { FloatingNavControls } from "@/components/FloatingNavControls";
import { SectionErrorBoundary } from "@/components/SectionErrorBoundary";
import {
  UNIFIED_MENU_ITEMS,
  resolveUnifiedMenuHref,
} from "@/config/navItems";

type AccordionId = "hqe-jr" | "hqe-sr" | "yotsuba-spiral" | "hqe-why";

const ALL_ACCORDION_IDS: AccordionId[] = [
  "hqe-jr",
  "hqe-sr",
  "yotsuba-spiral",
  "hqe-why",
];

/** URLハッシュからアコーディオンIDへ正規化（旧 #research-terms 互換対応） */
function resolveAccordionHash(raw: string): AccordionId | null {
  const normalized = raw.replace(/^#/, "");
  if (normalized === "research-terms") {
    return "hqe-why";
  }
  if ((ALL_ACCORDION_IDS as string[]).includes(normalized)) {
    return normalized as AccordionId;
  }
  return null;
}

/**
 * 慶桜学院（八街校）「科学的探究（HATSUGA QUEST EDUCATION）」特設ページ
 *
 * - 保護者に受講メリットが直感的に伝わる平易な表現へ統一
 * - 具体的な指導ノウハウ・ワーク手順は公開せず「体験・個別相談で直接ご案内」する設計
 * - すべてのナビボタン・アコーディオン開閉・図解拡大モーダル・CTA導線が確実に動作するよう最適化
 */
export default function ScientificInquiryLp() {
  const headerRef = useRef<HTMLElement | null>(null);
  const modalRef = useRef<HTMLDialogElement | null>(null);
  const modalTitleId = useId();
  const tableCaptionId = useId();

  // 初期状態は要点を絞って折りたたみ（URLハッシュ指定時のみ該当項目を自動展開）
  const [openSections, setOpenSections] = useState<Record<AccordionId, boolean>>({
    "hqe-jr": false,
    "hqe-sr": false,
    "yotsuba-spiral": false,
    "hqe-why": false,
  });
  const [phoneCopied, setPhoneCopied] = useState(false);

  const openCount = ALL_ACCORDION_IDS.filter((id) => openSections[id]).length;

  /** スティッキーヘッダーの高さを差し引いて目的要素へ確実にスクロール */
  const scrollToElement = useCallback((elementId: string) => {
    if (typeof window === "undefined") return;
    const target = document.getElementById(elementId);
    if (!target) return;

    const headerHeight = headerRef.current
      ? headerRef.current.getBoundingClientRect().height
      : 120;
    const targetTop =
      target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: reduced ? "auto" : "smooth",
    });
  }, []);

  // URLハッシュの変化を検知し、該当アコーディオンを自動展開＆スクロール
  useEffect(() => {
    const syncFromHash = () => {
      const rawHash = window.location.hash.replace(/^#/, "");
      const accId = resolveAccordionHash(rawHash);
      if (accId) {
        setOpenSections((prev) => ({ ...prev, [accId]: true }));
        window.setTimeout(() => {
          scrollToElement(accId);
        }, 80);
        return;
      }
      if (rawHash) {
        window.setTimeout(() => {
          scrollToElement(rawHash);
        }, 80);
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [scrollToElement]);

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

  const handleCloseSpiralModal = () => {
    const dialog = modalRef.current;
    if (!dialog) return;
    if (dialog.open) {
      dialog.close();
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
      "hqe-why": true,
    });
  };

  const handleCloseAll = () => {
    setOpenSections({
      "hqe-jr": false,
      "hqe-sr": false,
      "yotsuba-spiral": false,
      "hqe-why": false,
    });
  };

  const handleJumpAndOpen = (id: AccordionId) => {
    setOpenSections((prev) => ({ ...prev, [id]: true }));
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${id}`);
      window.setTimeout(() => {
        scrollToElement(id);
      }, 60);
    }
  };

  const handleJumpToSection = (sectionId: string) => {
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${sectionId}`);
      scrollToElement(sectionId);
    }
  };

  const handleCopyPhone = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(SITE_LINKS.phoneDisplay);
        setPhoneCopied(true);
        window.setTimeout(() => setPhoneCopied(false), 2400);
      }
    } catch {
      // クリップボード非対応環境では静かに無視
    }
  };

  const jrCourse = HQE_COURSES[0];
  const srCourse = HQE_COURSES[1];

  return (
    <div className="keio-page-shell keio-inq-shell">
      {/* ヘッダー：公式バナー（定数管理）＋サブページナビ */}
      <header
        ref={headerRef}
        className="keio-header keio-header--centered keio-inq-header"
      >
        <div className="keio-header-banner-band">
          <Link
            href="/"
            className="keio-header-banner-link"
            aria-label="理系・文系総合進学塾 慶桜学院 八街校 トップページへ戻る"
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
              ③ 5教科との両立
            </button>
            <button
              type="button"
              className="keio-inq-nav-link keio-inq-nav-btn"
              onClick={() => handleJumpAndOpen("hqe-why")}
            >
              ④ 他塾との違い
            </button>
            <button
              type="button"
              className="keio-inq-nav-link keio-inq-nav-btn keio-inq-nav-link--cta"
              onClick={() => handleJumpToSection("inq-cta")}
            >
              体験・資料請求
            </button>
          </nav>
        </div>
      </header>

      <main className="keio-inq-main">
        {/* ページ上部・統一メニュー（トップページと同じメニューボタンを共通配置） */}
        <nav
          className="keio-quick-nav keio-quick-nav--top keio-inq-quick-nav"
          aria-label="慶桜学院 共通メニュー"
        >
          <div className="keio-quick-nav-head">
            <span className="keio-quick-nav-eyebrow">MENU</span>
            <span className="keio-quick-nav-caption">
              知りたい項目をタップしてすぐ移動できます
            </span>
          </div>
          <div className="keio-quick-nav-grid">
            {UNIFIED_MENU_ITEMS.map((item) => {
              const isCurrent = item.id === "keio-hqe";
              const href = resolveUnifiedMenuHref(item, "inquiry");
              return (
                <Link
                  key={item.id}
                  href={href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`keio-quick-nav-link keio-tap-feedback ${
                    item.accent ? "keio-quick-nav-link--accent" : ""
                  } ${item.highlight ? "keio-quick-nav-link--hqe" : ""} ${
                    isCurrent ? "is-current" : ""
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="keio-quick-nav-arrow" aria-hidden="true">
                    {isCurrent ? "●" : "→"}
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>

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
                「調べるだけ」で終わらせない。
                <br />
                テストにも入試にも活きる、自分の頭で考える力を育てる。
              </h1>
              <p className="keio-inq-hero-lead">
                「なぜそうなるの？」を自分の手と頭で確かめ、わかりやすい言葉で伝える慶桜学院独自の探究プログラムです。5教科の勉強と両立する「四つ葉スパイラル」で、学校の定期テスト・高校入試・大学入試（一般＆総合型・推薦）のすべてにつながる力を育てます。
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
                <button
                  type="button"
                  onClick={() => handleJumpToSection("inq-cta")}
                  className="keio-lp-btn keio-lp-btn--primary"
                >
                  資料請求・個別相談のご案内 ↓
                </button>
              </div>
              <p className="keio-inq-hero-note">
                ※小・中・高・既卒生対応（文系志望も大歓迎）／「探究だけで合格」といった誇張はせず、評定平均・基礎学力との二刀流で支えます。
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
                    HQE Jr.（小・中学生）と HQE Sr.（高校生・既卒生）の2段階で、興味の芽をテストや入試で通用する「自分の強み」へ育てます。
                  </p>
                </div>
              </div>
            </aside>
          </div>

          {/* 30秒でわかる保護者メリット3要点 */}
          <div
            className="keio-inq-summary-grid"
            aria-label="保護者さまが感じる3つの受講メリット"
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

        {/* 2. Empathy セクション：保護者の3つのご不安 */}
        <section
          id="inq-empathy"
          className="keio-inq-section"
          aria-labelledby="inq-empathy-title"
        >
          <div className="keio-inq-section-head">
            <span className="keio-inq-kicker">01｜保護者さまのよくあるご不安</span>
            <h2 id="inq-empathy-title" className="keio-inq-section-title">
              「うちの子に合うかな？」――よくある3つのご不安にお応えします
            </h2>
            <p className="keio-inq-section-lead">
              「調べ学習で終わらない？」「テーマを決められる？」「定期テストや一般入試と両立できる？」――保護者さまからよくいただく声に、慶桜学院の仕組みでお応えします。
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
        <SectionErrorBoundary
          sectionName="科学的探究（HQE Jr. / Sr.）詳細"
          fallbackId="inq-details"
        >
        <section
          id="inq-details"
          className="keio-inq-section"
          aria-labelledby="inq-details-title"
        >
          <div className="keio-inq-section-head keio-inq-accordion-head">
            <div>
              <span className="keio-inq-kicker">
                02｜コース・メリット詳細（知りたい項目をタップ）
              </span>
              <h2 id="inq-details-title" className="keio-inq-section-title">
                お子さまの学年に合わせて、知りたい項目だけ開いて確認できます
              </h2>
              <p className="keio-inq-section-lead">
                下の4つのカードをタップすると詳しい内容が開きます。まずは気になる項目からご覧ください。
              </p>
            </div>
            <div className="keio-inq-bulk-controls">
              <span className="keio-inq-bulk-status" aria-live="polite">
                全4項目中 {openCount}項目を表示中
              </span>
              <button
                type="button"
                className="keio-inq-bulk-btn"
                onClick={handleOpenAll}
                disabled={openCount === ALL_ACCORDION_IDS.length}
              >
                すべて開く
              </button>
              <button
                type="button"
                className="keio-inq-bulk-btn keio-inq-bulk-btn--ghost"
                onClick={handleCloseAll}
                disabled={openCount === 0}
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
                      小・中学生コース｜身近な「なんで？」から記述・発表に強い子へ
                    </span>
                    <span className="keio-inq-acc-teaser">
                      仲間と楽しく確かめるグループ探究。中1ギャップ予防や定期テストの記述・高校入試の資料問題にもつながります。
                    </span>
                  </span>
                  <span className="keio-inq-acc-action-pill" aria-hidden="true">
                    {openSections["hqe-jr"] ? "閉じる −" : "詳しく見る ＋"}
                  </span>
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

            {/* ② HQE Sr.（高校生・既卒／個人探究と高1〜高3すごろくロードマップ） */}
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
                      高校生・既卒コース｜一般入試と総合型・推薦を両立する「二刀流」
                    </span>
                    <span className="keio-inq-acc-teaser">
                      高1から高3までの流れをすごろく漫画で紹介。評定と基礎学力を守りながら、志望校に響く自分だけの強みをつくります。
                    </span>
                  </span>
                  <span className="keio-inq-acc-action-pill" aria-hidden="true">
                    {openSections["hqe-sr"] ? "閉じる −" : "詳しく見る ＋"}
                  </span>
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
                    <AdmissionsSugorokuRoadmap headingLevel="h4" />
                  </div>
                </div>
              )}
            </article>

            {/* ③ 5教科との両立（四つ葉スパイラル）＋比較表＋拡大モーダル図解 */}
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
                      ③ 5教科との両立（四つ葉スパイラル）
                    </span>
                    <span className="keio-inq-acc-title">
                      探究をやると定期テストや模試の点数も伸びる理由 ＋ Jr./Sr.比較表
                    </span>
                    <span className="keio-inq-acc-teaser">
                      理系・文系総合進学塾ならではの「四つ葉スパイラル」図解（拡大可能）と、コースの違い一覧表をご覧いただけます。
                    </span>
                  </span>
                  <span className="keio-inq-acc-action-pill" aria-hidden="true">
                    {openSections["yotsuba-spiral"] ? "閉じる −" : "詳しく見る ＋"}
                  </span>
                </button>
              </h3>
              {openSections["yotsuba-spiral"] && (
                <div id="panel-yotsuba-spiral" className="keio-inq-acc-panel">
                  <div className="keio-inq-spiral-layout">
                    <div className="keio-inq-spiral-points">
                      <article className="keio-inq-spiral-step">
                        <span className="keio-inq-spiral-step-tag">
                          5教科の勉強 → 科学的探究
                        </span>
                        <h4>基礎がわかっているから、深い気づきが生まれる</h4>
                        <p>
                          丸暗記ではなく「なぜそうなるか」から理解する系統学習で身につけた知識を、身近な疑問を解き明かす道具として活かします。
                        </p>
                      </article>

                      <article className="keio-inq-spiral-step">
                        <span className="keio-inq-spiral-step-tag">
                          科学的探究 → 5教科の勉強
                        </span>
                        <h4>「自分で確かめたい！」が机に向かう原動力に</h4>
                        <p>
                          「データを読み解くには数学が必要」「英語の資料も読んでみたい」と勉強が自分事になり、定期テストや模試への集中力が変わります。
                        </p>
                      </article>

                      <article className="keio-inq-spiral-step">
                        <span className="keio-inq-spiral-step-tag">
                          理系・文系総合進学塾の強み
                        </span>
                        <h4>一般選抜と総合型・推薦の「二刀流」で進路を守る</h4>
                        <p>
                          理系の論理力と文系の表現力を同じ教室で育てられるため、どの入試方式を選ぶことになっても安心して本番を迎えられます。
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
                        慶桜学院 独自メソッド「四つ葉スパイラル」図解（クリック／タップで拡大）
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

            {/* ④ 他塾との違い・体験相談でわかること（独自ノウハウは非公開にし、体験への動機づけへ） */}
            <article
              id="hqe-why"
              className={`keio-inq-acc-card ${
                openSections["hqe-why"] ? "is-open" : ""
              }`}
            >
              <h3 className="keio-inq-acc-heading">
                <button
                  type="button"
                  className="keio-inq-acc-trigger"
                  aria-expanded={openSections["hqe-why"]}
                  aria-controls="panel-hqe-why"
                  onClick={() => handleToggleSection("hqe-why")}
                >
                  <span className="keio-inq-acc-meta">
                    <span className="keio-inq-acc-badge">
                      ④ 他塾との違い・体験のご案内
                    </span>
                    <span className="keio-inq-acc-title">
                      慶桜学院のHQEが「調べ学習」で終わらない3つの理由
                    </span>
                    <span className="keio-inq-acc-teaser">
                      実際のワークシートや慶桜学院独自の進め方は、無料体験・個別相談で保護者さまに直接わかりやすくお見せしています。
                    </span>
                  </span>
                  <span className="keio-inq-acc-action-pill" aria-hidden="true">
                    {openSections["hqe-why"] ? "閉じる −" : "詳しく見る ＋"}
                  </span>
                </button>
              </h3>
              {openSections["hqe-why"] && (
                <div id="panel-hqe-why" className="keio-inq-acc-panel">
                  <div className="keio-inq-diff-grid">
                    {HQE_DIFFERENCE_POINTS.map((pt) => (
                      <article key={pt.number} className="keio-inq-diff-card">
                        <span className="keio-inq-diff-num" aria-hidden="true">
                          POINT {pt.number}
                        </span>
                        <h4 className="keio-inq-diff-title">{pt.title}</h4>
                        <p className="keio-inq-diff-body">{pt.body}</p>
                      </article>
                    ))}
                  </div>

                  {/* 独自ノウハウのネタバレ防止＆体験相談への自然な案内 */}
                  <div className="keio-inq-private-box">
                    <span className="keio-inq-private-badge">
                      体験授業・個別相談でご案内しています
                    </span>
                    <h4 className="keio-inq-private-title">
                      慶桜学院オリジナルの指導シート・具体的な進め方は、面談で実際にお見せします
                    </h4>
                    <p className="keio-inq-private-desc">
                      HQE（発芽クエスト）で使用している問いづくりシートや検証の進め方は、慶桜学院が独自に開発したカリキュラムのため、Web上では概要のみを公開しております。無料体験や個別相談にお越しいただいた際には、お子さまの学年や目標に合う実物教材をご覧いただきながら、ご家庭での活かし方まで丁寧にご説明します。
                    </p>
                    <div className="keio-inq-private-actions">
                      <a
                        href={SITE_LINKS.lineUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="keio-lp-btn keio-lp-btn--line"
                      >
                        公式LINEで体験・教材見学を予約する ↗
                      </a>
                      <button
                        type="button"
                        onClick={() => handleJumpToSection("inq-cta")}
                        className="keio-lp-btn keio-lp-btn--primary"
                      >
                        お電話・その他のお問い合わせへ ↓
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </article>
          </div>
        </section>
        </SectionErrorBoundary>

        {/* 4. FAQ セクション */}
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

        {/* 5. CTA セクション */}
        <section
          id="inq-cta"
          className="keio-inq-cta-box"
          aria-labelledby="inq-cta-title"
        >
          <span className="keio-inq-cta-eyebrow">
            TRIAL &amp; CONSULTATION｜無料体験・資料請求
          </span>
          <h2 id="inq-cta-title" className="keio-inq-cta-title">
            まずは「お子さまに合う探究と5教科の両立プラン」を一緒に整理しませんか？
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
              お電話で相談（{SITE_LINKS.phoneDisplay}｜{SITE_LINKS.phoneHoursDisplay}）
            </a>
            <button
              type="button"
              onClick={handleCopyPhone}
              className="keio-inq-btn-secondary keio-inq-copy-btn"
            >
              {phoneCopied
                ? "✓ 電話番号をコピーしました"
                : "電話番号をコピー（PCの方）"}
            </button>
            <Link href="/#keio-tuition" className="keio-inq-btn-secondary">
              授業料一覧・通常コースを見る
            </Link>
          </div>
          <p className="keio-inq-cta-note">
            ※お電話受付：{SITE_LINKS.openDaysDisplay} {SITE_LINKS.phoneHoursDisplay}／公式LINEでは「科学的探究の体験希望」「送迎確認」「学年・気になること」をお送りいただくだけで24時間個別にご案内します。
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
          （{SITE_LINKS.openDaysDisplay} {SITE_LINKS.phoneHoursDisplay}）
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
          {" ／ "}
          <a
            href={SITE_LINKS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="keio-footer-sns-link"
          >
            公式 Instagram（{SITE_LINKS.instagramHandle}）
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
            <h2 id={modalTitleId} className="keio-inq-modal-title">
              四つ葉スパイラル学習指導プログラム図解（拡大表示）
            </h2>
            <button
              type="button"
              onClick={handleCloseSpiralModal}
              className="keio-inq-modal-close"
              aria-label="拡大表示を閉じる"
              autoFocus
            >
              × 閉じる
            </button>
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
      {/* どこからでも選べる導線：スマホ下部固定バー ＋ 右下クイックメニュー */}
      <FloatingNavControls currentPage="inquiry" />
    </div>
  );
}
