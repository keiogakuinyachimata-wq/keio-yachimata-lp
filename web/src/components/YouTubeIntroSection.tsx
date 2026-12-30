"use client";

import { useState } from "react";
import { SITE_LINKS, resolveSafeYouTubeEmbedUrl } from "@/config/siteLinks";
import type { LatestYouTubeVideo } from "@/lib/youtubeFeed";
import { RevealSection } from "@/components/RevealSection";

interface YouTubeIntroSectionProps {
  latestVideo?: LatestYouTubeVideo | null;
}

export function YouTubeIntroSection({
  latestVideo = null,
}: YouTubeIntroSectionProps) {
  const [isPlayerLoaded, setIsPlayerLoaded] = useState(false);
  const videoId = latestVideo?.videoId ?? SITE_LINKS.youtubeIntroVideoId;
  const videoTitle = latestVideo?.title ?? SITE_LINKS.youtubeIntroVideoTitle;
  const thumbnailUrl = latestVideo?.thumbnailUrl ?? null;
  const embedUrl = resolveSafeYouTubeEmbedUrl(videoId);

  return (
    <RevealSection id="keio-video" className="keio-lp-section" delayMs={45}>
      <div className="keio-section-head">
        <span className="keio-section-eyebrow">
          OFFICIAL YOUTUBE &amp; INSTAGRAM
        </span>
        <h2 className="keio-lp-section-title">
          動画・SNS で知る、慶桜学院の学びと雰囲気
        </h2>
        <p className="keio-section-lead">
          「系統学習 × 科学的探究 × キャリア探究 × 自律学習の四つ葉スパイラル」や慶桜学院の日々の発信を、公式 YouTube と公式 Instagram でお届けしています。
        </p>
      </div>

      <div className="keio-video-card">
        {embedUrl ? (
          <div className="keio-video-frame-wrap">
            {isPlayerLoaded ? (
              <iframe
                className="keio-video-iframe"
                src={`${embedUrl}&autoplay=1`}
                title={videoTitle}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            ) : (
              <button
                type="button"
                className="keio-video-facade"
                onClick={() => setIsPlayerLoaded(true)}
                aria-label={`${videoTitle}を再生する`}
              >
                {thumbnailUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={thumbnailUrl}
                    alt=""
                    className="keio-video-facade-thumb"
                    loading="lazy"
                    decoding="async"
                  />
                )}
                <span className="keio-video-facade-scrim" aria-hidden="true" />
                <span className="keio-video-play-circle" aria-hidden="true">
                  ▶
                </span>
                <span className="keio-video-facade-title">{videoTitle}</span>
                <span className="keio-video-facade-sub">
                  クリックして音声ありで再生（プライバシー保護モード）
                </span>
              </button>
            )}
          </div>
        ) : (
          <div className="keio-video-channel-stage">
            <div className="keio-video-stage-visual">
              <img
                src="/images/logos/keio-emblem-logo.webp"
                alt="理系・文系総合進学塾 慶桜学院 公式ロゴ"
                width={76}
                height={76}
                className="keio-video-stage-logo"
                loading="lazy"
                decoding="async"
              />
              <span className="keio-video-live-badge">
                公式 YouTube チャンネル公開中
              </span>
            </div>
            <div className="keio-video-stage-body">
              <h3 className="keio-video-stage-title">
                慶桜学院 公式 YouTube チャンネルで最新動画をチェック
              </h3>
              <p className="keio-video-stage-desc">
                学院の紹介動画や、系統学習・科学探究・キャリア探究（HATSUGA QUEST EDUCATION）の取り組みを順次公開していきます。動画が公開されると、この枠に最新動画が自動で表示されます。
              </p>
              <div className="keio-lp-cta-group">
                <a
                  href={SITE_LINKS.youtubeChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="keio-lp-btn keio-lp-btn--youtube"
                >
                  公式 YouTube チャンネルを開く
                </a>
              </div>
            </div>
          </div>
        )}

        {embedUrl && (
          <div className="keio-video-footer-bar">
            <span className="keio-video-footer-text">
              最新の公開動画を自動表示中（他の動画も公式チャンネルへ）
            </span>
            <a
              href={SITE_LINKS.youtubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="keio-video-channel-link"
            >
              慶桜学院 公式 YouTube チャンネルを見る →
            </a>
          </div>
        )}
      </div>

      {/* 公式 Instagram 導線カード（外部スクリプト不使用・軽量＆安全） */}
      <div className="keio-instagram-card">
        <div className="keio-instagram-info">
          <div className="keio-instagram-icon" aria-hidden="true">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="3"
                y="3"
                width="18"
                height="18"
                rx="5"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle
                cx="12"
                cy="12"
                r="4"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
            </svg>
          </div>
          <div>
            <span className="keio-instagram-badge">
              OFFICIAL INSTAGRAM｜{SITE_LINKS.instagramHandle}
            </span>
            <h3 className="keio-instagram-title">
              公式 Instagram で最新のお知らせ・学びの発信をチェック
            </h3>
            <p className="keio-instagram-desc">
              学習のヒント、探究のテーマ、イベント・体験案内などの最新情報をスマホから手軽にご覧いただけます。
            </p>
          </div>
        </div>
        <a
          href={SITE_LINKS.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="keio-lp-btn keio-lp-btn--instagram"
        >
          Instagram（{SITE_LINKS.instagramHandle}）を見る
        </a>
      </div>

      {/* 4点連動ブリッジ：YouTube・Instagramの一次発信から公式LINE相談へ自然接続 */}
      <div className="keio-sns-line-bridge">
        <p className="keio-sns-line-bridge-text">
          動画や Instagram をご覧になって気になったこと・無料体験・無料送迎車のご確認は、公式 LINE からいつでもお気軽にご質問いただけます。
        </p>
        <a
          href={SITE_LINKS.lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="keio-lp-btn keio-lp-btn--line"
        >
          公式 LINE で体験・送迎を相談する ↗
        </a>
      </div>
    </RevealSection>
  );
}
