"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { MEDIA_ASSETS } from "@/config/mediaAssets";
import { SITE_LINKS } from "@/config/siteLinks";
import {
  HQE_COMPARISON_ROWS,
  HQE_COURSES,
  HQE_DIFFERENCE_POINTS,
} from "@/data/inquiryLpData";
import { AdmissionsSugorokuRoadmap } from "@/components/AdmissionsSugorokuRoadmap";

export type HqeAccordionId =
  | "hqe-jr"
  | "hqe-sr"
  | "yotsuba-spiral"
  | "hqe-why";

const ALL_ACCORDION_IDS: HqeAccordionId[] = [
  "hqe-jr",
  "hqe-sr",
  "yotsuba-spiral",
  "hqe-why",
];

function resolveAccordionHash(raw: string): HqeAccordionId | null {
  const normalized = raw.replace(/^#/, "");
  if (normalized === "research-terms") {
    return "hqe-why";
  }
  if ((ALL_ACCORDION_IDS as string[]).includes(normalized)) {
    return normalized as HqeAccordionId;
  }
  return null;
}

interface HqeInquiryAccordionProps {
  /** セクションのアンカーID（親カードにIDを置く場合は省略可能） */
  sectionId?: string;
  /** お問い合わせ・アクセス誘導ボタンの移動先アンカーID */
  contactSectionId?: string;
  /** 02科学的探究カードの「子」として内包表示するか */
  nestedInCard?: boolean;
}

/**
 * 慶桜学院トップページ（四つ葉スパイラルセクション内）へ直接組み込む
 * 「INQUIRY ACCORDION｜科学的探究（HATSUGA QUEST EDUCATION）」コンポーネント。
 *
 * - 別ページへ遷移させず、その場で4項目のアコーディオンを開閉できる
 * - ページ内の #hqe-jr / #hqe-sr / #yotsuba-spiral / #hqe-why リンクからも自動展開＆スクロール
 * - 保護者にわかりやすい平易な表現＆独自ノウハウのネタバレ防止（体験・面談で直接ご案内）
 */
export function HqeInquiryAccordion({
  sectionId,
  contactSectionId = "keio-access",
  nestedInCard = false,
}: HqeInquiryAccordionProps) {
  const modalRef = useRef<HTMLDialogElement | null>(null);
  const modalTitleId = useId();
  const tableCaptionId = useId();

  // 初期状態は要点を絞って折りたたみ
  const [openSections, setOpenSections] = useState<
    Record<HqeAccordionId, boolean>
  >({
    "hqe-jr": false,
    "hqe-sr": false,
    "yotsuba-spiral": false,
    "hqe-why": false,
  });

  const openCount = ALL_ACCORDION_IDS.filter((id) => openSections[id]).length;

  /** スティッキーヘッダーの高さを差し引いて目的要素へ確実にスクロール */
  const scrollToElement = useCallback((elementId: string) => {
    if (typeof window === "undefined") return;
    const target = document.getElementById(elementId);
    if (!target) return;

    const headerEl = document.querySelector(".keio-header");
    const headerHeight = headerEl
      ? headerEl.getBoundingClientRect().height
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

  // URLハッシュ（#hqe-jr / #hqe-sr 等）の変化を検知して自動展開＆スクロール
  useEffect(() => {
    const syncFromHash = () => {
      const rawHash = window.location.hash.replace(/^#/, "");
      const accId = resolveAccordionHash(rawHash);
      if (accId) {
        setOpenSections((prev) => ({ ...prev, [accId]: true }));
        window.setTimeout(() => {
          scrollToElement(accId);
        }, 70);
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [scrollToElement]);

  // Safari 等 closedby 未対応ブラウザ向けの背景クリック閉じるフォールバック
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

  const handleToggleSection = (id: HqeAccordionId) => {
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

  const handleJumpAndOpen = (id: HqeAccordionId) => {
    setOpenSections((prev) => ({ ...prev, [id]: true }));
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${id}`);
      window.setTimeout(() => {
        scrollToElement(id);
      }, 60);
    }
  };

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

  const jrCourse = HQE_COURSES[0];
  const srCourse = HQE_COURSES[1];

  return (
    <div
      id={sectionId}
      className={`keio-hqe-inline-wrap ${
        nestedInCard ? "keio-hqe-inline-wrap--nested" : ""
      }`}
    >
      {/* ヘッダー帯：HQEロゴ ＋ タイトル ＋ クイック切替ピル ＋ 一括開閉 */}
      <div className="keio-hqe-inline-head">
        <div className="keio-hqe-inline-brand">
          <img
            src={MEDIA_ASSETS.hqeLogo.src}
            alt={MEDIA_ASSETS.hqeLogo.alt}
            width={88}
            height={132}
            className="keio-hqe-spotlight-logo"
            loading="lazy"
            decoding="async"
          />
          <div className="keio-hqe-spotlight-body">
            <span className="keio-hqe-spotlight-eyebrow">
              INQUIRY ACCORDION｜科学的探究（HATSUGA QUEST EDUCATION）
            </span>
            <h3 className="keio-hqe-spotlight-title">
              HQE Jr. / Sr. の違い・受講メリットを項目別に確認できます
            </h3>
            <p className="keio-hqe-spotlight-desc">
              別ページへ移動せず、この場で4つの項目をタップして開けます。気になる項目からご覧ください。
            </p>
            <div
              className="keio-hqe-hash-links"
              role="group"
              aria-label="HQE項目へすぐ開いて移動"
            >
              <button
                type="button"
                className="keio-hqe-hash-pill keio-hqe-hash-pill--btn"
                onClick={() => handleJumpAndOpen("hqe-jr")}
              >
                ① HQE Jr.（小・中学生）
              </button>
              <button
                type="button"
                className="keio-hqe-hash-pill keio-hqe-hash-pill--btn"
                onClick={() => handleJumpAndOpen("hqe-sr")}
              >
                ② HQE Sr.（高校生・既卒）
              </button>
              <button
                type="button"
                className="keio-hqe-hash-pill keio-hqe-hash-pill--btn"
                onClick={() => handleJumpAndOpen("yotsuba-spiral")}
              >
                ③ 5教科との両立
              </button>
              <button
                type="button"
                className="keio-hqe-hash-pill keio-hqe-hash-pill--btn"
                onClick={() => handleJumpAndOpen("hqe-why")}
              >
                ④ 他塾との違い・体験案内
              </button>
            </div>
          </div>
        </div>

        <div className="keio-inq-bulk-controls keio-hqe-inline-bulk">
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

      {/* 4項目アコーディオン本体 */}
      <div className="keio-inq-accordion-stack">
        {/* ① HQE Jr.（小・中学生） */}
        <article
          id="hqe-jr"
          className={`keio-inq-acc-card ${
            openSections["hqe-jr"] ? "is-open" : ""
          }`}
        >
          <h4 className="keio-inq-acc-heading">
            <button
              type="button"
              className="keio-inq-acc-trigger"
              aria-expanded={openSections["hqe-jr"]}
              aria-controls="home-panel-hqe-jr"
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
          </h4>
          {openSections["hqe-jr"] && (
            <div id="home-panel-hqe-jr" className="keio-inq-acc-panel">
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
                    <h5 className="keio-inq-course-name">{jrCourse.name}</h5>
                    <p className="keio-inq-course-target">{jrCourse.target}</p>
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

        {/* ② HQE Sr.（高校生・既卒） */}
        <article
          id="hqe-sr"
          className={`keio-inq-acc-card ${
            openSections["hqe-sr"] ? "is-open" : ""
          }`}
        >
          <h4 className="keio-inq-acc-heading">
            <button
              type="button"
              className="keio-inq-acc-trigger"
              aria-expanded={openSections["hqe-sr"]}
              aria-controls="home-panel-hqe-sr"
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
          </h4>
          {openSections["hqe-sr"] && (
            <div id="home-panel-hqe-sr" className="keio-inq-acc-panel">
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
                    <h5 className="keio-inq-course-name">{srCourse.name}</h5>
                    <p className="keio-inq-course-target">{srCourse.target}</p>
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

        {/* ③ 5教科との両立（四つ葉スパイラル）＋比較表＋拡大モーダル */}
        <article
          id="yotsuba-spiral"
          className={`keio-inq-acc-card ${
            openSections["yotsuba-spiral"] ? "is-open" : ""
          }`}
        >
          <h4 className="keio-inq-acc-heading">
            <button
              type="button"
              className="keio-inq-acc-trigger"
              aria-expanded={openSections["yotsuba-spiral"]}
              aria-controls="home-panel-yotsuba-spiral"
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
          </h4>
          {openSections["yotsuba-spiral"] && (
            <div id="home-panel-yotsuba-spiral" className="keio-inq-acc-panel">
              <div className="keio-inq-spiral-layout">
                <div className="keio-inq-spiral-points">
                  <article className="keio-inq-spiral-step">
                    <span className="keio-inq-spiral-step-tag">
                      5教科の勉強 → 科学的探究
                    </span>
                    <h5>基礎がわかっているから、深い気づきが生まれる</h5>
                    <p>
                      丸暗記ではなく「なぜそうなるか」から理解する系統学習で身につけた知識を、身近な疑問を解き明かす道具として活かします。
                    </p>
                  </article>

                  <article className="keio-inq-spiral-step">
                    <span className="keio-inq-spiral-step-tag">
                      科学的探究 → 5教科の勉強
                    </span>
                    <h5>「自分で確かめたい！」が机に向かう原動力に</h5>
                    <p>
                      「データを読み解くには数学が必要」「英語の資料も読んでみたい」と勉強が自分事になり、定期テストや模試への集中力が変わります。
                    </p>
                  </article>

                  <article className="keio-inq-spiral-step">
                    <span className="keio-inq-spiral-step-tag">
                      理系・文系総合進学塾の強み
                    </span>
                    <h5>一般選抜と総合型・推薦の「二刀流」で進路を守る</h5>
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

        {/* ④ 他塾との違い・体験のご案内 */}
        <article
          id="hqe-why"
          className={`keio-inq-acc-card ${
            openSections["hqe-why"] ? "is-open" : ""
          }`}
        >
          <h4 className="keio-inq-acc-heading">
            <button
              type="button"
              className="keio-inq-acc-trigger"
              aria-expanded={openSections["hqe-why"]}
              aria-controls="home-panel-hqe-why"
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
          </h4>
          {openSections["hqe-why"] && (
            <div id="home-panel-hqe-why" className="keio-inq-acc-panel">
              <div className="keio-inq-diff-grid">
                {HQE_DIFFERENCE_POINTS.map((pt) => (
                  <article key={pt.number} className="keio-inq-diff-card">
                    <span className="keio-inq-diff-num" aria-hidden="true">
                      POINT {pt.number}
                    </span>
                    <h5 className="keio-inq-diff-title">{pt.title}</h5>
                    <p className="keio-inq-diff-body">{pt.body}</p>
                  </article>
                ))}
              </div>

              <div className="keio-inq-private-box">
                <span className="keio-inq-private-badge">
                  体験授業・個別相談でご案内しています
                </span>
                <h5 className="keio-inq-private-title">
                  慶桜学院オリジナルの指導シート・具体的な進め方は、面談で実際にお見せします
                </h5>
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
                    onClick={() => scrollToElement(contactSectionId)}
                    className="keio-lp-btn keio-lp-btn--primary"
                  >
                    お電話・お問い合わせ欄へ ↓
                  </button>
                </div>
              </div>
            </div>
          )}
        </article>
      </div>

      {/* 四つ葉スパイラル図解 拡大表示モーダル */}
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
    </div>
  );
}
