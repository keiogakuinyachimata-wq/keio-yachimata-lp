/**
 * 慶桜学院HP 外部・内部リンク設定
 *
 * 将来 keio-system の体験申込ページや体験生用アカウントログイン URL を設定する際は、
 * ここに HTTPS URL を指定するだけで全 CTA ボタンに反映されます。
 * 未設定（null）の間はページ内の「体験・入塾までの流れ（#keio-flow）」へ誘導します。
 */
export interface SiteLinksConfig {
  /** 体験生用アカウント申込・相談 URL（例: "https://..."） */
  trialAccountApplyUrl: string | null;
  /** 体験生用アカウントログイン URL（例: "https://..."） */
  trialAccountLoginUrl: string | null;
}

export const SITE_LINKS: SiteLinksConfig = {
  trialAccountApplyUrl: null,
  trialAccountLoginUrl: null,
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
