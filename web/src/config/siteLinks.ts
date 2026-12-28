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
  /** 慶桜学院 公式 LINE 友だち追加 URL */
  lineUrl: string;
  /** 教室代表電話番号（表示用） */
  phoneDisplay: string;
  /** 教室代表電話番号（tel: リンク用） */
  phoneHref: string;
  /** 開校曜日（確定一次情報） */
  openDaysDisplay: string;
  /** 電話受付時間（確定一次情報） */
  phoneHoursDisplay: string;
  /** 公式メールアドレス */
  email: string;
  /** 教室所在地 */
  address: string;
  /** Google マップ検索 URL */
  googleMapsUrl: string;
  /** Google マップ iframe 埋め込み URL */
  googleMapsEmbedUrl: string;
  /** 全国学習塾協会 学習塾認証 AAA 番号 */
  certificationLabel: string;
  certificationNumber: string;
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
  lineUrl: "https://lin.ee/3nGd3KG",
  phoneDisplay: "043-497-3769",
  phoneHref: "tel:043-497-3769",
  openDaysDisplay: "全曜日（毎日開校）",
  phoneHoursDisplay: "8:00〜21:40",
  email: "keiogakuin.yachimata@icloud.com",
  address: "〒289-1115 千葉県八街市八街ほ835-25 大平商店 2F",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=%E5%8D%83%E8%91%89%E7%9C%8C%E5%85%AB%E8%A1%97%E5%B8%82%E5%85%AB%E8%A1%97%E3%81%BB835-25+%E5%A4%A7%E5%B9%B3%E5%95%86%E5%BA%97",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=%E5%8D%83%E8%91%89%E7%9C%8C%E5%85%AB%E8%A1%97%E5%B8%82%E5%85%AB%E8%A1%97%E3%81%BB835-25+%E5%A4%A7%E5%B9%B3%E5%95%86%E5%BA%97&hl=ja&z=16&output=embed",
  certificationLabel: "公益社団法人 全国学習塾協会「学習塾認証AAA」取得・正会員",
  certificationNumber: "100067",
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
