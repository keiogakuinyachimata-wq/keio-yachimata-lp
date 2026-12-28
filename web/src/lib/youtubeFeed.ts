import { SITE_LINKS } from "@/config/siteLinks";

export interface LatestYouTubeVideo {
  videoId: string;
  title: string;
  thumbnailUrl: string;
}

const VALID_VIDEO_ID_RE = /^[A-Za-z0-9_-]{11}$/;
const VALID_CHANNEL_ID_RE = /^UC[A-Za-z0-9_-]{22}$/;
const MAX_XML_BYTES = 262_144; // 異常な巨大応答によるメモリ消費を防止（256KB上限）
const MAX_TITLE_LENGTH = 120;

function decodeXmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .trim()
    .slice(0, MAX_TITLE_LENGTH);
}

/**
 * サーバー側で慶桜学院の公式 YouTube 公開フィードを 15 分間隔（ISR）で取得し、
 * 最新の公開動画を返す。
 * - API キー不要、外部アクセスは 15 分に最大 1 回のみ（低負荷・高速）
 * - 公開動画が 0 本、または通信タイムアウト時は安全に null を返す
 */
export async function fetchLatestPublicYouTubeVideo(): Promise<LatestYouTubeVideo | null> {
  // 手動で固定したい動画 ID が設定されている場合はそちらを優先
  if (
    SITE_LINKS.youtubeIntroVideoId &&
    VALID_VIDEO_ID_RE.test(SITE_LINKS.youtubeIntroVideoId.trim())
  ) {
    const id = SITE_LINKS.youtubeIntroVideoId.trim();
    return {
      videoId: id,
      title: SITE_LINKS.youtubeIntroVideoTitle,
      thumbnailUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    };
  }

  const channelId = SITE_LINKS.youtubeChannelId.trim();
  if (!VALID_CHANNEL_ID_RE.test(channelId)) {
    return null;
  }

  const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 4000);

  try {
    const res = await fetch(feedUrl, {
      signal: controller.signal,
      next: { revalidate: 900 },
    });
    if (!res.ok) return null;

    const xml = await res.text();
    if (xml.length > MAX_XML_BYTES) return null;
    // 最初の <entry> ブロックから動画 ID とタイトルのみ抽出
    const entryMatch = xml.match(/<entry>([\s\S]*?)<\/entry>/);
    if (!entryMatch) return null;

    const entryXml = entryMatch[1];
    const idMatch = entryXml.match(/<yt:videoId>([^<]+)<\/yt:videoId>/);
    const titleMatch = entryXml.match(/<title>([^<]+)<\/title>/);

    const videoId = idMatch?.[1]?.trim() ?? "";
    if (!VALID_VIDEO_ID_RE.test(videoId)) {
      return null;
    }

    const title = titleMatch?.[1]
      ? decodeXmlEntities(titleMatch[1])
      : SITE_LINKS.youtubeIntroVideoTitle;

    return {
      videoId,
      title,
      thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timeoutId);
  }
}
