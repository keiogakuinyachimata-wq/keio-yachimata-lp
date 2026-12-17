/**
 * 慶桜学院HP 外部・内部リンク＆公式YouTube設定
 *
 * 将来 keio-system の体験申込ページや体験生用アカウントログイン URL、
 * および公式 YouTube の紹介動画 ID を設定する際は、ここに指定するだけで全画面へ反映されます。
 */
export interface SiteLinksConfig {
  /** 体験生用アカウント申込・相談 URL（例: "https://..."） */
  trialAccountApplyUrl: string | null;
  /** 体験生用アカウントログイン URL（例: "https://..."） */
  trialAccountLoginUrl: string | null;
  /** 慶桜学院 公式 YouTube チャンネル ID */
  youtubeChannelId: string;
  /** 慶桜学院 公式 YouTube チャンネル URL */
  youtubeChannelUrl: string;
  /**
   * 紹介動画の YouTube 動画 ID（11文字、例: "abc123XYZ_-"）
   * ※動画が公開・確定したらここに ID を入れると、自動的にプライバシー強化埋め込みプレイヤーが表示されます。
   */
  youtubeIntroVideoId: string | null;
  /** 紹介動画のタイトル（アクセシビリティ用 iframe title） */
  youtubeIntroVideoTitle: string;
  /** 慶桜学院 公式 Instagram URL */
  instagramUrl: string;
  /** 慶桜学院 公式 Instagram ハンドル表示 */
  instagramHandle: string;
}

export const SITE_LINKS: SiteLinksConfig = {
  trialAccountApplyUrl: null,
  trialAccountLoginUrl: null,
  youtubeChannelId: "UCCK7m1LNimaDDqa1YmM54ew",
  youtubeChannelUrl:
    "https://www.youtube.com/channel/UCCK7m1LNimaDDqa1YmM54ew",
  youtubeIntroVideoId: null,
  youtubeIntroVideoTitle: "理系・文系総合進学塾 慶桜学院 紹介動画",
  instagramUrl: "https://www.instagram.com/keiogakuin/",
  instagramHandle: "@keiogakuin",
};

/**
 * オープンリダイレクト・javascript: スキーム等を防ぐ安全なリンク解決ヘルパー。
 * 許可するのはページ内アンカー（#...）または https:// で始まる URL のみ。
 */
export function resolveSafeHref(
  url: string | null,
  fallbackAnchor: string
): { href: string; isExternal: boolean } {
  if (!url) {
    return { href: fallbackAnchor, isExternal: false };
  }
  try {
    const parsed = new URL(url);
    if (parsed.protocol === "https:") {
      return { href: parsed.toString(), isExternal: true };
    }
  } catch {
    // 不正 URL は安全にフォールバック
  }
  return { href: fallbackAnchor, isExternal: false };
}

/**
 * YouTube 動画 ID の厳格なバリデーション（英数字・ハイフン・アンダースコア 11 文字のみ許可）。
 * 不正文字列による埋め込み URL 改ざんを防止する。
 */
export function resolveSafeYouTubeEmbedUrl(videoId: string | null): string | null {
  if (!videoId) return null;
  const trimmed = videoId.trim();
  if (!/^[A-Za-z0-9_-]{11}$/.test(trimmed)) {
    return null;
  }
  return `https://www.youtube-nocookie.com/embed/${trimmed}?rel=0&modestbranding=1`;
}
