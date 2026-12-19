"use client";

import { RevealSection } from "@/components/RevealSection";

/**
 * 塾長からのご挨拶セクション（縦型9:16動画＋要約メッセージ＆3つの約束）。
 * - 初期表示は 19KB 軽量 WebP ポスターのみ読み込み（preload="metadata"・自動再生なし）。
 * - 夜間・移動中など音を出せない環境でも想いが伝わるよう、動画横に誠実な要約と約束を併記。
 */
export function PrincipalGreetingSection() {
  return (
    <RevealSection
      id="keio-greeting"
      className="keio-lp-section keio-greeting-section"
      delayMs={25}
    >
      <div className="keio-greeting-grid">
        {/* 左：塾長ご挨拶動画（縦型 9:16・タップ再生） */}
        <div className="keio-greeting-media">
          <div className="keio-greeting-video-frame">
            <video
              className="keio-greeting-video"
              src="/media/principal-greeting.mp4"
              poster="/media/principal-greeting-poster.webp"
              controls
              playsInline
              preload="metadata"
              aria-label="慶桜学院 塾長からのご挨拶動画（約44秒・音声あり）"
            >
              お使いのブラウザは動画再生に対応していません。
            </video>
          </div>
          <p className="keio-greeting-video-note">
            ▶ 再生ボタンをタップしてご覧ください（約44秒・音声あり）
          </p>
        </div>

        {/* 右：塾長からのメッセージ（音を出せない環境でも安心のテキスト要約） */}
        <div className="keio-greeting-body">
          <span className="keio-section-eyebrow">MESSAGE FROM PRINCIPAL</span>
          <h2 className="keio-greeting-title">塾長からのご挨拶</h2>
          <p className="keio-greeting-lead">
            「学ぶ喜びと育て合う循環を生み、一人ひとりの未来をひらく」――それが慶桜学院の変わらぬ想いです。
          </p>
          <p className="keio-greeting-text">
            勉強に悩んでいる生徒も、進路や通塾に不安を感じている保護者さまも、まずは安心して教室の空気と指導の進め方を確かめていただきたいと考えています。私たちは答えを先回りして教え込むのではなく、一人ひとりの隣で伴走し、「自分の手で解けた」という確かな手応えを積み重ねます。
          </p>

          <ul className="keio-greeting-promises" aria-label="慶桜学院の3つの約束">
            <li>
              <strong>自力再現まで隣で見届けます</strong>
              <span>「わかったつもり」で終わらせず、自分の力で解けるまで丁寧に伴走します。</span>
            </li>
            <li>
              <strong>基礎学力と将来の探究を両立します</strong>
              <span>定期テスト・受験対策から総合型・推薦入試まで、一人ひとりの目標に寄り添います。</span>
            </li>
            <li>
              <strong>強引な入塾勧誘は一切行いません</strong>
              <span>まずは体験・学習相談を通じて、ご家庭でじっくりご検討いただけます。</span>
            </li>
          </ul>

          <div className="keio-greeting-actions">
            <a
              href="#keio-spiral"
              className="keio-lp-btn keio-lp-btn--primary keio-tap-feedback"
            >
              指導メソッド（四つ葉スパイラル）を見る ↓
            </a>
            <a
              href="#keio-flow"
              className="keio-lp-btn keio-lp-btn--ghost-dark keio-tap-feedback"
            >
              体験・相談の流れを見る
            </a>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
