/**
 * ページ上部メニューと右下クイックメニュー（≡ メニュー）で共通利用する統一ナビゲーション定義。
 * トップページ（/）と HQE 特設ページ（/inquiry）の両方で同じメニュー構成を共有し、
 * PC・スマホのどこから開いても迷わない導線を維持する。
 */
export interface SiteNavItem {
  id: string;
  label: string;
  /** 別ページへのリンク先（指定がない場合はトップページ内セクション #id へ遷移） */
  href?: string;
  /** 最重要CTA（アクセス・無料相談） */
  accent?: boolean;
  /** HQE特設ページなど注目リンクの強調表示 */
  highlight?: boolean;
}

export type NavCurrentPage = "home" | "inquiry";

export const UNIFIED_MENU_ITEMS: SiteNavItem[] = [
  { id: "keio-greeting", label: "塾長からのご挨拶" },
  { id: "keio-january-start", label: "1月スタートガイド" },
  { id: "keio-spiral", label: "四つ葉スパイラル" },
  {
    id: "keio-hqe",
    label: "HQE Jr./Sr.",
    highlight: true,
  },
  { id: "keio-courses", label: "学年別コース・指導" },
  { id: "keio-admissions", label: "大学入試・千葉大対策" },
  { id: "keio-weekly-model", label: "1週間通塾モデル" },
  { id: "keio-voices", label: "合格体験談" },
  { id: "keio-tuition", label: "授業料一覧" },
  { id: "keio-notices", label: "お知らせ" },
  { id: "keio-exam-calendar", label: "テスト・入試日程" },
  { id: "keio-access", label: "アクセス・無料相談", accent: true },
];

/** 現在のページに応じて各メニュー項目の遷移先URLを解決する */
export function resolveUnifiedMenuHref(
  item: SiteNavItem,
  currentPage: NavCurrentPage
): string {
  if (item.href) {
    return item.href;
  }
  return currentPage === "home" ? `#${item.id}` : `/#${item.id}`;
}
