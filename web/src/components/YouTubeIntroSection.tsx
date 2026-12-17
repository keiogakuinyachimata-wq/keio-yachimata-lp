"use client";

import { useState } from "react";
import { SITE_LINKS, resolveSafeYouTubeEmbedUrl } from "@/config/siteLinks";
import { RevealSection } from "@/components/RevealSection";

export function YouTubeIntroSection() {
  const [isPlayerLoaded, setIsPlayerLoaded] = useState(false);
  const embedUrl = resolveSafeYouTubeEmbedUrl(SITE_LINKS.youtubeIntroVideoId);

  return (
    <RevealSection id="keio-video" className="keio-lp-section" delayMs={45}>
      <div className="keio-section-head">
        <span className="keio-section-eyebrow">OFFICIAL YOUTUBE CHANNEL</span>
        <h2 className="keio-lp-section-title">
          動画で知る、慶桜学院の学びと雰囲気
        </h2>
        <p className="keio-section-lead">
          「系統学習 × 探究学習の八の字スパイラル」や慶桜学院の指導スタンスを、公式 YouTube チャンネルでお届けしています。
        </p>
      </div>

      <div className="keio-video-card">
        {embedUrl ? (
          <div className="keio-video-frame-wrap">
            {isPlayerLoaded ? (
              <iframe
                className="keio-video-iframe"
                src={`${embedUrl}&autoplay=1`}
                title={SITE_LINKS.youtubeIntroVideoTitle}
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
                aria-label={`${SITE_LINKS.youtubeIntroVideoTitle}を再生する`}
              >
                <span className="keio-video-play-circle" aria-hidden="true">
                  ▶
                </span>
                <span className="keio-video-facade-title">
                  {SITE_LINKS.youtubeIntroVideoTitle}
                </span>
                <span className="keio-video-facade-sub">
                  クリックして動画を再生（プライバシー保護モード）
                </span>
              </button>
            )}
          </div>
        ) : (
          <div className="keio-video-channel-stage">
            <div className="keio-video-stage-visual">
              <img
                src="/images/logos/keio-main-logo.webp"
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
                学院の紹介動画や、系統学習・科学探究・キャリア探究（HATSUGA QUEST EDUCATION）の取り組みを順次公開していきます。ぜひチャンネル登録のうえご覧ください。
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
              他の動画・最新情報も公式チャンネルで公開中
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
    </RevealSection>
  );
}
