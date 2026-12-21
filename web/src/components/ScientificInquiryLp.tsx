"use client";

import Link from "next/link";
import { useEffect, useId, useRef } from "react";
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

/**
 * 慶桜学院（八街校）「科学的探究（HATSUGA QUEST EDUCATION）」LP／サブページ
 *
 * - 保護者が30秒で「HQE Jr./Sr.の違い」「系統学習との両立」「入試へのつながり」を把握できる構成
 * - 四葉スパイラル図解はネイティブ <dialog closedby="any"> で拡大表示（Safari向けフォールバック付き）
 * - 比較表は @container によるスマホ縦積みカード化・キーボードスクロール対応
 */
export default function ScientificInquiryLp() {
  const modalRef = useRef<HTMLDialogElement | null>(null);
  const modalTitleId = useId();
  const tableCaptionId = useId();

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

  return (
    <div className="keio-page-shell keio-inq-shell">
      {/* ヘッダー：公式バナー（差し替え一元設定）＋サブページナビ */}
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
            <a href="#inq-empathy" className="keio-inq-nav-link">
              よくあるお悩み
            </a>
            <a href="#inq-courses" className="keio-inq-nav-link">
              HQE Jr. / Sr. 比較
            </a>
            <a href="#inq-spiral" className="keio-inq-nav-link">
              八の字スパイラル
            </a>
            <a href="#inq-roadmap" className="keio-inq-nav-link">
              入試ロードマップ
            </a>
            <a href="#inq-faq" className="keio-inq-nav-link">
              Q&amp;A
            </a>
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
                ネット検索をまとめるだけの「調べ学習」から卒業し、仮説を立て、条件をそろえて確かめ、自分の言葉で根拠を示す力を育てます。5教科の系統学習と両立しながら、定期テスト・一般入試・総合型選抜のすべてにつながる慶桜学院独自の探究プログラムです。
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
                ※小・中・高・既卒生対応（文系志望も歓迎）／定期テスト期間中は5教科対策へ柔軟に優先切替できます。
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

          {/* 30秒で全体像がわかる3つの要点 */}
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
              「探究が大事なのは分かるけれど、受験勉強と両立できるの？」「うちの子にできるの？」――よくいただく3つの疑問に、仕組みでお応えします。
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

        {/* 3. Course Comparison セクション：HQE Jr. / Sr. 比較カード＆表 */}
        <section
          id="inq-courses"
          className="keio-inq-section"
          aria-labelledby="inq-courses-title"
        >
          <div className="keio-inq-section-head">
            <span className="keio-inq-kicker">02｜COURSE COMPARISON</span>
            <h2 id="inq-courses-title" className="keio-inq-section-title">
              学年と目的に合わせた2段階設計：HQE Jr. と HQE Sr.
            </h2>
            <p className="keio-inq-section-lead">
              小・中学生の「仲間と楽しむグループ探究」から、高校生・既卒生の「大学入試・研究水準の個人探究」へ。専門用語も噛み砕いてご説明します。
            </p>
          </div>

          <div className="keio-inq-course-cards">
            {HQE_COURSES.map((course) => (
              <article
                key={course.id}
                className={`keio-inq-course-card keio-inq-course-card--${course.id}`}
              >
                <div className="keio-inq-course-head">
                  <img
                    src={MEDIA_ASSETS.hqeLogo.src}
                    alt={`${course.code} シンボルロゴ`}
                    width={64}
                    height={96}
                    className="keio-inq-course-mini-logo"
                    loading="lazy"
                    decoding="async"
                  />
                  <div>
                    <div className="keio-inq-course-badges">
                      <span className="keio-inq-course-code">{course.code}</span>
                      <span className="keio-inq-course-style">
                        {course.styleBadge}
                      </span>
                    </div>
                    <h3 className="keio-inq-course-name">{course.name}</h3>
                    <p className="keio-inq-course-target">{course.target}</p>
                  </div>
                </div>

                <p className="keio-inq-course-lead">{course.lead}</p>

                <ul className="keio-inq-course-list">
                  {course.highlights.map((hl) => (
                    <li key={hl}>{hl}</li>
                  ))}
                </ul>

                <div className="keio-inq-parent-merit">
                  <span className="keio-inq-parent-merit-label">
                    保護者さまにとってのメリット
                  </span>
                  <p>{course.parentBenefit}</p>
                </div>

                {/* 保護者向け：専門用語の噛み砕き補足 */}
                <div className="keio-inq-glossary">
                  <p className="keio-inq-glossary-head">
                    このコースで扱うキーワード（保護者向けかんたん解説）
                  </p>
                  <dl className="keio-inq-glossary-list">
                    {course.glossary.map((g) => (
                      <div key={g.term} className="keio-inq-glossary-item">
                        <dt>{g.term}</dt>
                        <dd>{g.plainExplanation}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            ))}
          </div>

          {/* レスポンシブ比較表（@container でスマホ縦積みカード化） */}
          <div
            tabIndex={0}
            role="region"
            aria-labelledby={tableCaptionId}
            className="keio-inq-table-wrapper"
          >
            <table className="keio-inq-compare-table">
              <caption id={tableCaptionId} className="keio-inq-table-caption">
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
        </section>

        {/* 4. Method & Spiral セクション：八の字スパイラル＆拡大モーダル付き図解 */}
        <section
          id="inq-spiral"
          className="keio-inq-section keio-inq-spiral-section"
          aria-labelledby="inq-spiral-title"
        >
          <div className="keio-inq-section-head">
            <span className="keio-inq-kicker">03｜METHOD &amp; SPIRAL</span>
            <h2 id="inq-spiral-title" className="keio-inq-section-title">
              系統学習 × 探究が互いに高め合う「八の字・四葉スパイラル」
            </h2>
            <p className="keio-inq-section-lead">
              「基礎学力の勉強」と「探究活動」は対立するものではありません。系統学習で得た知識を探究で使い、探究で生まれた「なぜ？」が日々の5教科の学習意欲を引き上げる循環をつくります。
            </p>
          </div>

          <div className="keio-inq-spiral-layout">
            <div className="keio-inq-spiral-points">
              <article className="keio-inq-spiral-step">
                <span className="keio-inq-spiral-step-tag">
                  系統学習 → 科学的探究
                </span>
                <h3>5教科の知識があるから、深い仮説とデータ分析ができる</h3>
                <p>
                  数学の割合・グラフ・統計や国語の読解力、理科・社会の知識を「テストのためだけの暗記」で終わらせず、現実の問いを検証する道具として活用します。
                </p>
              </article>

              <article className="keio-inq-spiral-step">
                <span className="keio-inq-spiral-step-tag">
                  科学的探究 → 系統学習
                </span>
                <h3>「自分で確かめたい」が、自ら机に向かう原動力になる</h3>
                <p>
                  「このデータを読み解くには数学が必要」「英語の資料を読みたい」と学びの目的が自分事になるため、受け身の暗記から抜け出し、テストや受験勉強の集中力が高まります。
                </p>
              </article>

              <article className="keio-inq-spiral-step">
                <span className="keio-inq-spiral-step-tag">
                  4つの学びの循環（四葉スパイラル）
                </span>
                <h3>キャリア探究・自律学習とつながり、すべての入試方式に対応</h3>
                <p>
                  一般選抜（共通テスト・個別記述）に必要な思考力と、総合型・学校推薦型選抜で問われる主体性・表現力を、ひとつのカリキュラムの中で同時に育てます。
                </p>
              </article>
            </div>

            <figure className="keio-inq-diagram-card">
              <button
                type="button"
                className="keio-inq-diagram-trigger"
                onClick={handleOpenSpiralModal}
                aria-haspopup="dialog"
                aria-label="四葉スパイラル図解を拡大表示する"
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
                慶桜学院 独自メソッド「四葉スパイラル」図解（クリック／タップで細部まで拡大してご覧いただけます）
              </figcaption>
            </figure>
          </div>
        </section>

        {/* 5. Admissions Roadmap セクション：高1→高2→高3 */}
        <section
          id="inq-roadmap"
          className="keio-inq-section"
          aria-labelledby="inq-roadmap-title"
        >
          <div className="keio-inq-section-head">
            <span className="keio-inq-kicker">04｜ADMISSIONS ROADMAP</span>
            <h2 id="inq-roadmap-title" className="keio-inq-section-title">
              総合型選抜・大学入試へ直結する3年間ロードマップ
            </h2>
            <p className="keio-inq-section-lead">
              高3の直前にあわてて志望理由書を作るのではなく、高1からの積み重ねで「誰にも真似できない一次データと納得の進路」を育てます。
            </p>
          </div>

          <ol className="keio-inq-roadmap-grid">
            {ADMISSIONS_ROADMAP_STEPS.map((step) => (
              <li key={step.grade} className="keio-inq-roadmap-card">
                <div className="keio-inq-roadmap-head">
                  <span className="keio-inq-roadmap-grade">{step.grade}</span>
                  <span className="keio-inq-roadmap-phase">{step.phase}</span>
                </div>
                <h3 className="keio-inq-roadmap-title">{step.title}</h3>
                <p className="keio-inq-roadmap-desc">{step.description}</p>
                <ul className="keio-inq-roadmap-outputs">
                  {step.outputs.map((out) => (
                    <li key={out}>{out}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        {/* 6. FAQ & CTA セクション */}
        <section
          id="inq-faq"
          className="keio-inq-section"
          aria-labelledby="inq-faq-title"
        >
          <div className="keio-inq-section-head">
            <span className="keio-inq-kicker">05｜FAQ</span>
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
            まずは「お子さまに合う探究の始め方」をご一緒に整理しませんか？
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

      {/* 四葉スパイラル図解 拡大表示モーダル（ネイティブ <dialog closedby="any">） */}
      <dialog
        ref={modalRef}
        className="keio-inq-modal"
        aria-labelledby={modalTitleId}
        {...({ closedby: "any" } as Record<string, string>)}
      >
        <div className="keio-inq-modal-inner">
          <div className="keio-inq-modal-header">
            <h1 id={modalTitleId} className="keio-inq-modal-title">
              四葉スパイラル学習カリキュラム図解（拡大表示）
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
