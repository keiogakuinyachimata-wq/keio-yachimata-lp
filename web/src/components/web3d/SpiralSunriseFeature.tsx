"use client";

import { useEffect, useState } from "react";

interface SpiralSunriseFeatureProps {
  /** 承認済み動画（WebM）が配置された場合に指定（未指定時は静止画フォールバックのみ表示） */
  videoSrcWebm?: string;
  /** 承認済み動画（MP4）が配置された場合に指定 */
  videoSrcMp4?: string;
}

const POSTER_SRC = "/media/c5-spiral-sunrise-poster.webp";
const ALT_TEXT =
  "四つ葉スパイラルが朝焼けの光とともに開き、慶桜学院のロゴと「その憧れを、確かな合格へ。」のメッセージへつながるイメージビジュアル";

/**
 * C5 (Spiral to Sunrise) → C6 (ロゴ・キャッチコピー定着) ビジュアルセクション。
 * - `prefers-reduced-motion: reduce` 時は自動再生・モーションを完全停止し静止画を固定表示。
 * - 動画設定時も `playsInline` / `muted` / `preload="metadata"` で軽量読込し、エラー時は静止画へ安全にフォールバック。
 * - 使用アセットは慶桜学院の承認済み自社アセットのみ（他団体校章・商標は一切なし）。
 */
export function SpiralSunriseFeature({
  videoSrcWebm,
  videoSrcMp4,
}: SpiralSunriseFeatureProps) {
  const [reducedMotion, setReducedMotion] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const hasApprovedVideo = Boolean(videoSrcWebm || videoSrcMp4);
  const shouldPlayVideo = hasApprovedVideo && !reducedMotion && !videoFailed;

  return (
    <section
      className="keio-sunrise-c5c6"
      aria-label="四つ葉スパイラルから合格へつながるイメージビジュアル"
    >
      <div className="keio-sunrise-media-frame">
        {shouldPlayVideo ? (
          <video
            className="keio-sunrise-media"
            poster={POSTER_SRC}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-label={ALT_TEXT}
            onError={() => setVideoFailed(true)}
          >
            {videoSrcWebm && <source src={videoSrcWebm} type="video/webm" />}
            {videoSrcMp4 && <source src={videoSrcMp4} type="video/mp4" />}
          </video>
        ) : (
          <img
            src={POSTER_SRC}
            alt={ALT_TEXT}
            width={1280}
            height={720}
            className="keio-sunrise-media"
            loading="lazy"
            decoding="async"
          />
        )}

        {/* C5→C6 トランジション仕様準拠：朝焼けネイビー余韻＋自社ロゴ＆キャッチコピー定着 */}
        <div className="keio-sunrise-overlay">
          <div className="keio-sunrise-c6-card">
            <img
              src="/images/logos/keio-main-logo.webp"
              alt="理系・文系総合進学塾 慶桜学院 八街校"
              width={900}
              height={407}
              className="keio-sunrise-logo"
              loading="lazy"
              decoding="async"
            />
            <p className="keio-sunrise-eyebrow">
              SPIRAL TO SUNRISE — 4つの学びが、未来をひらく
            </p>
            <h3 className="keio-sunrise-catchcopy">
              その憧れを、確かな合格へ。
            </h3>
            <p className="keio-sunrise-sub">
              系統学習・科学的探究・キャリア探究・自律学習の四つ葉スパイラルで、理系・文系を問わず志望校合格と将来の自走力を育てます。
            </p>
            <div className="keio-sunrise-actions">
              <a
                href="#keio-courses"
                className="keio-sunrise-btn keio-sunrise-btn--gold keio-tap-feedback"
              >
                学年別コースを見る →
              </a>
              <a
                href="#keio-access"
                className="keio-sunrise-btn keio-sunrise-btn--ghost keio-tap-feedback"
              >
                体験・進路相談へ
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
