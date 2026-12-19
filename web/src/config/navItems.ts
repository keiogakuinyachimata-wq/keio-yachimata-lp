/**
 * ページ上部メニューと右下クイックメニュー（≡ メニュー）で共通利用する統一ナビゲーション定義。
 * 項目名・順番・遷移先を一元管理し、PC・スマホのどこから開いても迷わない導線を維持する。
 */
export interface SiteNavItem {
  id: string;
  label: string;
  accent?: boolean;
}

export const UNIFIED_MENU_ITEMS: SiteNavItem[] = [
  { id: "keio-greeting", label: "塾長からのご挨拶" },
  { id: "keio-spiral", label: "四つ葉スパイラル" },
  { id: "keio-formats", label: "指導形態・コース" },
  { id: "keio-tuition", label: "授業料一覧" },
  { id: "keio-voices", label: "合格体験談" },
  { id: "keio-exam-calendar", label: "テスト・入試日程" },
  { id: "keio-notices", label: "お知らせ" },
  { id: "keio-access", label: "アクセス・無料相談", accent: true },
];
