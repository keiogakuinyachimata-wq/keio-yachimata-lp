"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { LP_DATA, type AudienceKey } from "@/data/lpData";
import { MEDIA_ASSETS } from "@/config/mediaAssets";
import { SITE_LINKS, resolveSafeHref } from "@/config/siteLinks";
import { RevealSection } from "@/components/RevealSection";
import { YouTubeIntroSection } from "@/components/YouTubeIntroSection";
import { NoticesBulletinSection } from "@/components/NoticesBulletinSection";
import { ExamCalendarSection } from "@/components/ExamCalendarSection";
import SchoolStrengthsSection from "@/components/SchoolStrengthsSection";
import TuitionSection from "@/components/TuitionSection";
import AccessContactSection from "@/components/AccessContactSection";
import { PrincipalGreetingSection } from "@/components/PrincipalGreetingSection";
import { FloatingNavControls } from "@/components/FloatingNavControls";
import { UNIFIED_MENU_ITEMS } from "@/config/navItems";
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
      {/* ヘッダー：上段に中央ロゴ帯（PC/スマホ共通）、下段に主要ナビ＆対象切替 */}
      <header className="keio-header keio-header--centered">
        <div className="keio-header-banner-band">
          <a
            href="#"
            className="keio-header-banner-link"
            aria-label="理系・文系総合進学塾 慶桜学院 八街校 トップへ"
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
          </a>
        </div>

        <div
          className="keio-lp-audience-bar keio-header-utility-bar"
          role="region"
          aria-label="主要メニューと表示対象の切り替え"
        >
          {/* 上部ヘッダー主要4大項目（PC表示・どこからでも選べる導線①） */}
          <nav className="keio-header-nav" aria-label="主要メニュー">
            <Link href="/inquiry" className="keio-header-nav-link">
              科学的探究(HQE)
            </Link>
            <a href="#keio-tuition" className="keio-header-nav-link">
              料金・コース
            </a>
            <a href="#keio-exam-calendar" className="keio-header-nav-link">
              時間帯・日程
            </a>
            <a href="#keio-notices" className="keio-header-nav-link">
              お知らせ
            </a>
            <a
              href="#keio-access"
              className="keio-header-nav-link keio-header-nav-link--cta"
            >
              体験・相談
            </a>
          </nav>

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

        {/* ページ上部・統一メニュー（右下クイックメニューと項目・順序を完全統一） */}
        <nav
          className="keio-quick-nav keio-quick-nav--top"
          aria-label="ページ内メニュー"
        >
          <div className="keio-quick-nav-head">
            <span className="keio-quick-nav-eyebrow">MENU</span>
            <span className="keio-quick-nav-caption">
              知りたい項目をタップしてすぐ移動できます
            </span>
          </div>
          <div className="keio-quick-nav-grid">
            {UNIFIED_MENU_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`keio-quick-nav-link keio-tap-feedback ${
                  item.accent ? "keio-quick-nav-link--accent" : ""
                }`}
              >
                <span>{item.label}</span>
                <span className="keio-quick-nav-arrow" aria-hidden="true">
                  ↓
                </span>
              </a>
            ))}
          </div>
        </nav>

        {/* ファーストビュー：人の温度感（講師伴走）× 生徒モヤモヤ・保護者3不安の二者導線 */}
        <section
          className="keio-lp-hero keio-lp-hero--editorial"
          aria-live="polite"
        >
          <div className="keio-fv-grid">
            <div className="keio-fv-copy">
              <div className="keio-hero-badges">
                <span id="lp-badge" className="keio-fv-badge">
                  {data.badge}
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
                {audience === "student"
                  ? "「勉強しなきゃ」と思うのに手が止まる。そのモヤモヤ、一緒にほどきませんか。"
                  : "月謝・通塾時間・わが子に合うか――保護者さまの3つの不安に、透明にお応えします。"}
              </h1>

              <p id="lp-hero-sub" className="keio-fv-sub">
                {audience === "student"
                  ? "何から手をつければいいかわからない日も大丈夫。講師が隣で伴走し、「わかる」を「自分で解ける」まで一緒に積み上げます。"
                  : "小・中・高の税込授業料を全公開。無料送迎車・毎日開放の自習室・3つの指導形態で、お子さまのペースとご家庭の生活リズムを支えます。"}
              </p>

              {/* 二者導線クイック切替（生徒のモヤモヤ／保護者の3つの不安） */}
              <div
                className="keio-fv-path-switch"
                role="group"
                aria-label="生徒・保護者別の入口切替"
              >
                <button
                  type="button"
                  className={`keio-fv-path-btn ${
                    audience === "student" ? "is-active" : ""
                  }`}
                  onClick={() => handleSelectAudience("student")}
                >
                  <span className="keio-fv-path-kicker">生徒の方へ</span>
                  <span className="keio-fv-path-label">
                    手が止まる・テストが不安
                  </span>
                </button>
                <button
                  type="button"
                  className={`keio-fv-path-btn ${
                    audience === "parent" ? "is-active" : ""
                  }`}
                  onClick={() => handleSelectAudience("parent")}
                >
                  <span className="keio-fv-path-kicker">保護者の方へ</span>
                  <span className="keio-fv-path-label">
                    費用・通塾時間・相性を確認
                  </span>
                </button>
              </div>

              <div className="keio-lp-cta-group">
                <a
                  id="lp-cta-primary"
                  className="keio-lp-btn keio-lp-btn--primary keio-tap-feedback"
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
                  className="keio-lp-btn keio-lp-btn--ghost-dark keio-tap-feedback"
                  href="#keio-tuition"
                  data-section="tuition"
                >
                  授業料・コースを見る
                </a>
              </div>
              <p className="keio-fv-note">{data.ctaNote}</p>
            </div>

            <figure className="keio-fv-media">
              <img
                src="/images/editorial/hero-mentoring.webp"
                alt="慶桜学院の教室で、講師が生徒のノートを見ながら笑顔で伴走指導している様子"
                width={1024}
                height={768}
                className="keio-fv-img"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
              <figcaption className="keio-fv-caption">
                一人ひとりの隣で、「わかる」から「自分で解ける」まで伴走します（教室イメージ）
              </figcaption>
            </figure>
          </div>
        </section>

        {/* FV直後：基本情報クイックカード（料金・授業時間帯・コース・最新のお知らせへ最短到達） */}
        <RevealSection id="keio-quick-info" className="keio-lp-section keio-quick-info-top">
          <div className="keio-quick-info-head">
            <span className="keio-section-eyebrow">QUICK GUIDE</span>
            <h2 className="keio-quick-info-heading">
              まずは知りたい4つの基本情報
            </h2>
          </div>

          <div className="keio-quick-info-grid">
            <a
              href="#keio-tuition"
              className="keio-quick-info-card keio-tap-feedback"
            >
              <span className="keio-quick-info-kicker">01 / 料金の目安</span>
              <h3 className="keio-quick-info-title">
                小・中・高の税込月謝を全公開
              </h3>
              <p className="keio-quick-info-text">
                HP経由なら入塾費用無料・通常授業料5%引き。無料体験（最大6回）から試せます。
              </p>
              <span className="keio-quick-info-link">授業料一覧を見る →</span>
            </a>

            <a
              href="#keio-exam-calendar"
              className="keio-quick-info-card keio-tap-feedback"
            >
              <span className="keio-quick-info-kicker">02 / 授業時間帯・日程</span>
              <h3 className="keio-quick-info-title">
                テスト対策・無料送迎・自習室
              </h3>
              <p className="keio-quick-info-text">
                定期テスト対策は土日8:55〜17:05（全4日間）。自習室は毎日開放・無料送迎車完備。
              </p>
              <span className="keio-quick-info-link">日程・時間帯を見る →</span>
            </a>

            <a
              href="#keio-formats"
              className="keio-quick-info-card keio-tap-feedback"
            >
              <span className="keio-quick-info-kicker">03 / コース・指導形態</span>
              <h3 className="keio-quick-info-title">
                個人・個別・少人数の3タイプ
              </h3>
              <p className="keio-quick-info-text">
                完全1対1・個別（1:2〜3）・少人数（1:4〜10）。性格や目標に合わせて選べます。
              </p>
              <span className="keio-quick-info-link">指導形態を見る →</span>
            </a>

            <a
              href="#keio-notices"
              className="keio-quick-info-card keio-tap-feedback"
            >
              <span className="keio-quick-info-kicker">04 / 最新のお知らせ</span>
              <h3 className="keio-quick-info-title">
                講習・テスト対策・模試のご案内
              </h3>
              <p className="keio-quick-info-text">
                八街エリアの中学校定期テスト対策講座や季節講習、模試日程を最新順で掲載中。
              </p>
              <span className="keio-quick-info-link">お知らせを見る →</span>
            </a>
          </div>
        </RevealSection>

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

        {/* 塾長からのご挨拶（動画＋メッセージ：共感の直後に人の温度感と安心を届ける） */}
        <PrincipalGreetingSection />

        {/* 独自メソッド解説：「四つ葉スパイラル学習カリキュラム」図解 ＋ 開閉式「指導方針・4つの学びの詳細はコチラ」 */}
        <RevealSection id="keio-spiral" className="keio-spiral-banner">
          <div className="keio-spiral-intro">
            <span className="keio-section-eyebrow">KEIO ORIGINAL METHOD</span>
            <h2 className="keio-spiral-title">
              四つ葉スパイラル学習カリキュラム（系統 × 科学 × キャリア × 自律）
            </h2>
            <p className="keio-spiral-lead">
              慶桜学院の独自メソッド「四つ葉スパイラル学習カリキュラム」では、系統学習・科学的探究・キャリア探究・自律学習の4つを循環させ、一般入試（定期テスト・共通テスト・国公立／私立一般）から総合型選抜・公募推薦・指定校推薦まですべての受験形式に対応する自走する力を育てます。
            </p>
          </div>

          <figure className="keio-yotsuba-figure">
            <img
              src="/images/editorial/yotsuba-spiral-exam.webp"
              alt="慶桜学院 独自メソッド 四つ葉スパイラル学習カリキュラムと受験・目的のつながり図解（一般入試＝系統学習＋科学的探究＋自律学習、総合型・公募推薦・指定校推薦＝科学的探究＋キャリア探究＋自律学習）"
              width={1024}
              height={768}
              className="keio-yotsuba-img"
              loading="lazy"
              decoding="async"
            />
          </figure>

          {/* 科学的探究（HQE Jr. / Sr.）専用サブページへの導線カード */}
          <div className="keio-hqe-spotlight">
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
                SPECIAL PAGE｜科学的探究（HATSUGA QUEST EDUCATION）
              </span>
              <h3 className="keio-hqe-spotlight-title">
                HQE Jr.（小・中学生）と HQE Sr.（高校生・既卒）の違い・入試接続を30秒で解説
              </h3>
              <p className="keio-hqe-spotlight-desc">
                「調べ学習止まりにならない？」「定期テストや一般入試と両立できる？」という保護者さまの疑問に、比較表と高1〜高3ロードマップでお応えしています。
              </p>
            </div>
            <Link
              href="/inquiry"
              className="keio-lp-btn keio-lp-btn--primary keio-hqe-spotlight-cta"
            >
              科学的探究ページを見る →
            </Link>
          </div>

          {/* 開閉式「指導方針・4つの学びの詳細はコチラ」（初期折りたたみ・軽量 details 要素） */}
          <details className="keio-policy-accordion">
            <summary className="keio-policy-summary keio-tap-feedback">
              <div className="keio-policy-summary-text">
                <span className="keio-policy-badge">タップで展開</span>
                <strong className="keio-policy-heading">
                  指導方針・4つの学びの詳細はコチラ
                </strong>
                <span className="keio-policy-oneliner">
                  「なぜ学ぶか」が分かるから自ら机に向かう――4つの学びの具体的な進め方と伴走の仕組みをまとめています。
                </span>
              </div>
              <span className="keio-policy-toggle" aria-hidden="true" />
            </summary>

            <div className="keio-policy-body">
              <div className="keio-policy-points keio-policy-points--4">
                <div className="keio-policy-point">
                  <h4>1. 系統学習（基礎学力・受験対策）</h4>
                  <p>
                    インプット・解き直し・自力再現の型を徹底。先回りして教えすぎず、「なんとなくわかった」で終わらせずに定期テスト・志望校合格の土台を固めます。
                  </p>
                </div>
                <div className="keio-policy-point">
                  <h4>2. 科学的探究（仮説検証・データ分析）</h4>
                  <p>
                    身近な「なぜ？」を言語化し、実験・観察・データ分析を通して論理的で客観的な科学的思考力を養います。
                  </p>
                </div>
                <div className="keio-policy-point">
                  <h4>3. キャリア探究（自己理解・課題解決）</h4>
                  <p>
                    興味・関心の発見から探究プロジェクト、プレゼン実践まで伴走。総合型選抜・学校推薦型選抜にも直結する表現力を育てます。
                  </p>
                </div>
                <div className="keio-policy-point">
                  <h4>4. 自律学習（主体性・自走する力）</h4>
                  <p>
                    目標・計画設定から自習室・公式LINE質問を活用した自学自習、振り返り改善までを仕組み化し、一生役立つ学習習慣を定着させます。
                  </p>
                </div>
              </div>

              {/* 経営理念一次正本 Rule：慶桜学院が絶対にやらない3つの約束 */}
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
                  className="keio-policy-step-link keio-tap-feedback"
                >
                  料金へ戻る
                </a>
                <a
                  href="#keio-exam-calendar"
                  className="keio-policy-step-link keio-tap-feedback"
                >
                  テスト日程を見る
                </a>
                <a
                  href="#keio-access"
                  className="keio-policy-step-link keio-policy-step-link--accent keio-tap-feedback"
                >
                  体験・相談の日程を確認 →
                </a>
              </div>
            </div>
          </details>
        </RevealSection>

        {/* 系統学習（ノート手元）＆ 科学・キャリア探究（発表・協働）ビジュアル解説 */}
        <RevealSection id="keio-method-scenes" className="keio-lp-section">
          <div className="keio-section-head">
            <span className="keio-section-eyebrow">LEARNING IN ACTION</span>
            <h2 className="keio-lp-section-title">
              「自力再現の型」と「未来につながる探究」の学び方
            </h2>
            <p className="keio-section-lead">
              日々のノートづくりから、地域課題をテーマにした探究発表まで。目に見える具体的な学習ステップで着実に力を伸ばします。
            </p>
          </div>

          <div className="keio-scene-grid">
            <article className="keio-scene-card">
              <figure className="keio-scene-media">
                <img
                  src="/images/editorial/note-self-reproduction.webp"
                  alt="生徒が自力で解けるまで繰り返す付箋と自力再現チェックを記したノートで解き直し演習をしている手元"
                  width={1024}
                  height={768}
                  className="keio-scene-img"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <div className="keio-scene-body">
                <span className="keio-scene-tag keio-scene-tag--navy">
                  系統学習｜中学生・高校生コース
                </span>
                <h3 className="keio-scene-title">
                  「自力再現の型」で、テスト本番で解ける実力を定着
                </h3>
                <p className="keio-scene-text">
                  インプット → 自力再現チェック（解き直し） → 学校ワーク3周のステップを徹底。「解説を聞いてわかったつもり」を防ぎ、自分の手で再現できるまで繰り返し定着させます。
                </p>
                <a
                  href="#keio-courses"
                  className="keio-quick-info-link keio-tap-feedback"
                >
                  学年別コースを見る →
                </a>
              </div>
            </article>

            <article className="keio-scene-card">
              <figure className="keio-scene-media">
                <img
                  src="/images/editorial/inquiry-presentation.webp"
                  alt="八街の環境と科学探究・地域課題とキャリア探究のポスターを用いて、講師の見守りのもと生徒同士がプレゼン・協働している様子"
                  width={1024}
                  height={768}
                  className="keio-scene-img"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <div className="keio-scene-body">
                <span className="keio-scene-tag keio-scene-tag--gold">
                  科学・キャリア探究｜総合型・推薦入試対応
                </span>
                <h3 className="keio-scene-title">
                  地域課題の探究とプレゼンで、主体性と進路の軸を育む
                </h3>
                <p className="keio-scene-text">
                  身近な地域課題や科学テーマについて仮説・データ検証を行い、仲間との対話やプレゼンでアウトプット。総合型選抜・学校推薦型選抜で問われる思考力・表現力へ直結します。
                </p>
                <Link
                  href="/inquiry"
                  className="keio-quick-info-link keio-tap-feedback"
                >
                  科学的探究（HQE Jr. / Sr.）の詳細を見る →
                </Link>
              </div>
            </article>
          </div>
          <p className="keio-scene-footnote">
            ※写真は学習・探究活動の指導イメージです。
          </p>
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
            {data.courses.map((course, idx) => {
              const isJuniorHigh = course.gradeLabel.includes("中学生");
              return (
                <article
                  key={course.gradeLabel}
                  className={`keio-course-card ${
                    isJuniorHigh ? "keio-course-card--featured" : ""
                  }`}
                  style={{ transitionDelay: `${idx * 100}ms` }}
                >
                  <div className="keio-course-top">
                    <span className="keio-course-grade">
                      {course.gradeLabel}
                    </span>
                    <span className="keio-course-tag">{course.focusTag}</span>
                  </div>
                  <h3 className="keio-course-title">{course.title}</h3>
                  <p className="keio-course-summary">{course.summary}</p>
                  <ul className="keio-course-points">
                    {course.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <div className="keio-course-links">
                    {isJuniorHigh && (
                      <a
                        href="#keio-exam-calendar"
                        className="keio-course-link keio-course-link--primary keio-tap-feedback"
                      >
                        八街4中のテスト対策日程を見る →
                      </a>
                    )}
                    <a
                      href="#keio-tuition"
                      className="keio-course-link keio-tap-feedback"
                    >
                      {course.gradeLabel}の月謝一覧を見る →
                    </a>
                  </div>
                </article>
              );
            })}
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
