/**
 * テスト・模試カレンダー構造化データ
 *
 * 運用ルール（誤掲載防止）:
 * - status が "confirmed" の項目は各中学校の公式公開「令和8年度年間行事予定」等から確認した確定日程
 * - status が "tentative" の項目は例年の実施時期に基づく参考枠（目安・要確認）
 * - 学校行事予定は年度途中で変更される場合があるため、最新の学校だより・テスト範囲表の確認を併記する
 */

export type ExamCategory =
  | "すべて"
  | "入試本番"
  | "中学 定期・実力"
  | "高校 定期・模試"
  | "予備校・外部模試";

export type JhsSchoolFilter =
  | "すべての中学校"
  | "八街中"
  | "八街中央中"
  | "八街北中"
  | "八街南中";

export type ExamStatus = "confirmed" | "tentative";

export interface ExamEvent {
  id: string;
  /** YYYY-MM-DD（開始日） */
  date: string;
  /** YYYY-MM-DD（複数日にわたるテストの終了日・任意） */
  endDate?: string;
  title: string;
  /** カウントダウンボード用の短縮タイトル（任意） */
  shortTitle?: string;
  /** カウントダウンボードに表示する主要入試かどうか */
  isCountdownTarget?: boolean;
  category: Exclude<ExamCategory, "すべて">;
  /** 中学校別フィルタ用タグ（中学校イベントのみ設定） */
  jhsSchool?: Exclude<JhsSchoolFilter, "すべての中学校">;
  schoolOrOrg: string;
  targetGrades: string;
  status: ExamStatus;
  /** 塾からの対策アドバイス（任意） */
  advice?: string;
}

export const EXAM_CATEGORIES: ExamCategory[] = [
  "すべて",
  "入試本番",
  "中学 定期・実力",
  "高校 定期・模試",
  "予備校・外部模試",
];

export const JHS_SCHOOL_FILTERS: JhsSchoolFilter[] = [
  "すべての中学校",
  "八街中",
  "八街中央中",
  "八街北中",
  "八街南中",
];

/**
 * 令和8年度（2026年度）八街市立中学校 公式公開確定日程 ＋ 高校・予備校模試年間枠
 * 出典:
 * - 八街市立八街中学校 公式HP「R8八街中学校年間行事予定.pdf」
 * - 八街市立八街中央中学校 公式HP「R08_中央年間行事予定.pdf」
 * - 八街市立八街北中学校 公式HP「令和8年年間行事予定」
 * - 八街市立八街南中学校 公式HP「かたくり（4月号）」（※令和8年度通年予定表はWeb未公開）
 */
export const EXAM_CALENDAR_EVENTS: ExamEvent[] = [
  // ================================================================
  // 2026年4月（令和8年度 公式確定日程）
  // ================================================================
  {
    id: "r8-kita-jitsuryoku-1",
    date: "2026-04-14",
    title: "【八街北中】3年 実力テスト①",
    category: "中学 定期・実力",
    jhsSchool: "八街北中",
    schoolOrOrg: "八街市立八街北中学校（公式年間行事予定）",
    targetGrades: "中3",
    status: "confirmed",
    advice: "受験学年最初の実力確認。中1・中2の弱点単元を把握します。",
  },
  {
    id: "r8-yachimata-jitsuryoku-1",
    date: "2026-04-15",
    title: "【八街中】3年 実力テスト①",
    category: "中学 定期・実力",
    jhsSchool: "八街中",
    schoolOrOrg: "八街市立八街中学校（公式年間行事予定）",
    targetGrades: "中3",
    status: "confirmed",
    advice: "受験学年最初の実力確認。中1・中2の弱点単元を把握します。",
  },
  {
    id: "r8-chuo-jitsuryoku-1",
    date: "2026-04-15",
    title: "【八街中央中】3年 実力テスト①",
    category: "中学 定期・実力",
    jhsSchool: "八街中央中",
    schoolOrOrg: "八街市立八街中央中学校（公式年間行事予定）",
    targetGrades: "中3",
    status: "confirmed",
    advice: "受験学年最初の実力確認。中1・中2の弱点単元を把握します。",
  },
  {
    id: "r8-minami-jitsuryoku-1",
    date: "2026-04-15",
    title: "【八街南中】3年 実力テスト①",
    category: "中学 定期・実力",
    jhsSchool: "八街南中",
    schoolOrOrg: "八街市立八街南中学校（学校だより4月号）",
    targetGrades: "中3",
    status: "confirmed",
    advice: "受験学年最初の実力確認。中1・中2の弱点単元を把握します。",
  },
  {
    id: "r8-minami-zenkoku",
    date: "2026-04-20",
    endDate: "2026-04-23",
    title: "【八街南中】全国学力・学習状況調査（4/20・23・30）",
    category: "中学 定期・実力",
    jhsSchool: "八街南中",
    schoolOrOrg: "八街市立八街南中学校（学校だより4月号）",
    targetGrades: "中3",
    status: "confirmed",
  },
  {
    id: "r8-kita-zenkoku",
    date: "2026-04-22",
    endDate: "2026-04-23",
    title: "【八街北中】全国学力・学習状況調査（4/22・23・30）",
    category: "中学 定期・実力",
    jhsSchool: "八街北中",
    schoolOrOrg: "八街市立八街北中学校（公式年間行事予定）",
    targetGrades: "中3",
    status: "confirmed",
  },
  {
    id: "r8-yachimata-zenkoku",
    date: "2026-04-23",
    title: "【八街中】全国学力・学習状況調査",
    category: "中学 定期・実力",
    jhsSchool: "八街中",
    schoolOrOrg: "八街市立八街中学校（公式年間行事予定）",
    targetGrades: "中3",
    status: "confirmed",
  },
  {
    id: "r8-chuo-zenkoku",
    date: "2026-04-23",
    title: "【八街中央中】全国学力・学習状況調査",
    category: "中学 定期・実力",
    jhsSchool: "八街中央中",
    schoolOrOrg: "八街市立八街中央中学校（公式年間行事予定）",
    targetGrades: "中3",
    status: "confirmed",
  },

  // ================================================================
  // 2026年6月（令和8年度 公式確定日程）
  // ================================================================
  {
    id: "r8-kita-teiki-1",
    date: "2026-06-05",
    title: "【八街北中】第1回 定期テスト",
    category: "中学 定期・実力",
    jhsSchool: "八街北中",
    schoolOrOrg: "八街市立八街北中学校（公式年間行事予定）",
    targetGrades: "中1〜中3",
    status: "confirmed",
    advice: "2〜3週間前からワーク・提出物を計画的に仕上げましょう。",
  },
  {
    id: "r8-yachimata-teiki-1",
    date: "2026-06-10",
    endDate: "2026-06-11",
    title: "【八街中】第1回 定期テスト",
    category: "中学 定期・実力",
    jhsSchool: "八街中",
    schoolOrOrg: "八街市立八街中学校（公式年間行事予定）",
    targetGrades: "中1〜中3",
    status: "confirmed",
    advice: "中1は初めての定期テスト。慶桜学院の系統学習で正しい勉強の型を定着させます。",
  },
  {
    id: "r8-chuo-teiki-1",
    date: "2026-06-11",
    endDate: "2026-06-12",
    title: "【八街中央中】第1回 定期テスト",
    category: "中学 定期・実力",
    jhsSchool: "八街中央中",
    schoolOrOrg: "八街市立八街中央中学校（公式年間行事予定）",
    targetGrades: "中1〜中3",
    status: "confirmed",
    advice: "中1は初めての定期テスト。慶桜学院の系統学習で正しい勉強の型を定着させます。",
  },
  {
    id: "r8-yachimata-jitsuryoku-2",
    date: "2026-06-17",
    title: "【八街中】3年 実力テスト②",
    category: "中学 定期・実力",
    jhsSchool: "八街中",
    schoolOrOrg: "八街市立八街中学校（公式年間行事予定）",
    targetGrades: "中3",
    status: "confirmed",
    advice: "夏期講習前の実力測定。夏休みの重点単元を明確にします。",
  },
  {
    id: "r8-chuo-jitsuryoku-2",
    date: "2026-06-17",
    title: "【八街中央中】3年 実力テスト②",
    category: "中学 定期・実力",
    jhsSchool: "八街中央中",
    schoolOrOrg: "八街市立八街中央中学校（公式年間行事予定）",
    targetGrades: "中3",
    status: "confirmed",
    advice: "夏期講習前の実力測定。夏休みの重点単元を明確にします。",
  },
  {
    id: "r8-kita-jitsuryoku-2",
    date: "2026-06-18",
    title: "【八街北中】3年 実力テスト②",
    category: "中学 定期・実力",
    jhsSchool: "八街北中",
    schoolOrOrg: "八街市立八街北中学校（公式年間行事予定）",
    targetGrades: "中3",
    status: "confirmed",
    advice: "夏期講習前の実力測定。夏休みの重点単元を明確にします。",
  },

  // ================================================================
  // 2026年9月（令和8年度 公式確定日程）
  // ================================================================
  {
    id: "r8-yachimata-jitsuryoku-3",
    date: "2026-09-02",
    title: "【八街中】3年 実力テスト③",
    category: "中学 定期・実力",
    jhsSchool: "八街中",
    schoolOrOrg: "八街市立八街中学校（公式年間行事予定）",
    targetGrades: "中3",
    status: "confirmed",
    advice: "夏休みの総復習の成果を確認。2学期の受験対策へつなげます。",
  },
  {
    id: "r8-chuo-jitsuryoku-3",
    date: "2026-09-02",
    title: "【八街中央中】3年 実力テスト③",
    category: "中学 定期・実力",
    jhsSchool: "八街中央中",
    schoolOrOrg: "八街市立八街中央中学校（公式年間行事予定）",
    targetGrades: "中3",
    status: "confirmed",
    advice: "夏休みの総復習の成果を確認。2学期の受験対策へつなげます。",
  },
  {
    id: "r8-kita-jitsuryoku-3",
    date: "2026-09-02",
    title: "【八街北中】1・2年 実力テスト／3年 実力テスト③",
    category: "中学 定期・実力",
    jhsSchool: "八街北中",
    schoolOrOrg: "八街市立八街北中学校（公式年間行事予定）",
    targetGrades: "中1〜中3",
    status: "confirmed",
    advice: "夏休み明けの実力確認。解き直しまでセットで行います。",
  },
  {
    id: "r8-kita-teiki-2",
    date: "2026-09-16",
    endDate: "2026-09-17",
    title: "【八街北中】第2回 定期テスト",
    category: "中学 定期・実力",
    jhsSchool: "八街北中",
    schoolOrOrg: "八街市立八街北中学校（公式年間行事予定）",
    targetGrades: "中1〜中3",
    status: "confirmed",
    advice: "夏休み明け直後のテスト。8月下旬から試験範囲の演習を進めます。",
  },
  {
    id: "r8-yachimata-teiki-2",
    date: "2026-09-17",
    endDate: "2026-09-18",
    title: "【八街中】第2回 定期テスト",
    category: "中学 定期・実力",
    jhsSchool: "八街中",
    schoolOrOrg: "八街市立八街中学校（公式年間行事予定）",
    targetGrades: "中1〜中3",
    status: "confirmed",
    advice: "夏休み明け直後のテスト。8月下旬から試験範囲の演習を進めます。",
  },
  {
    id: "r8-chuo-teiki-2",
    date: "2026-09-17",
    endDate: "2026-09-18",
    title: "【八街中央中】第2回 定期テスト",
    category: "中学 定期・実力",
    jhsSchool: "八街中央中",
    schoolOrOrg: "八街市立八街中央中学校（公式年間行事予定）",
    targetGrades: "中1〜中3",
    status: "confirmed",
    advice: "夏休み明け直後のテスト。8月下旬から試験範囲の演習を進めます。",
  },

  // ================================================================
  // 2026年10月（令和8年度 公式確定日程）
  // ================================================================
  {
    id: "r8-kita-jitsuryoku-4",
    date: "2026-10-06",
    title: "【八街北中】3年 実力テスト④",
    category: "中学 定期・実力",
    jhsSchool: "八街北中",
    schoolOrOrg: "八街市立八街北中学校（公式年間行事予定）",
    targetGrades: "中3",
    status: "confirmed",
    advice: "志望校検討に向けた重要テスト。時間配分を意識して挑みます。",
  },
  {
    id: "r8-yachimata-jitsuryoku-4",
    date: "2026-10-07",
    title: "【八街中】3年 実力テスト④",
    category: "中学 定期・実力",
    jhsSchool: "八街中",
    schoolOrOrg: "八街市立八街中学校（公式年間行事予定）",
    targetGrades: "中3",
    status: "confirmed",
    advice: "志望校検討に向けた重要テスト。時間配分を意識して挑みます。",
  },
  {
    id: "r8-chuo-jitsuryoku-4",
    date: "2026-10-07",
    title: "【八街中央中】3年 実力テスト④",
    category: "中学 定期・実力",
    jhsSchool: "八街中央中",
    schoolOrOrg: "八街市立八街中央中学校（公式年間行事予定）",
    targetGrades: "中3",
    status: "confirmed",
    advice: "志望校検討に向けた重要テスト。時間配分を意識して挑みます。",
  },
  {
    id: "r8-yachimata-teiki-3-g3",
    date: "2026-10-29",
    endDate: "2026-10-30",
    title: "【八街中】3年 第3回 定期テスト",
    category: "中学 定期・実力",
    jhsSchool: "八街中",
    schoolOrOrg: "八街市立八街中学校（公式年間行事予定）",
    targetGrades: "中3",
    status: "confirmed",
    advice: "中3の内申点を決める最重要定期テスト。全教科でベストを尽くします。",
  },
  {
    id: "r8-chuo-teiki-3-g3",
    date: "2026-10-29",
    endDate: "2026-10-30",
    title: "【八街中央中】3年 第3回 定期テスト",
    category: "中学 定期・実力",
    jhsSchool: "八街中央中",
    schoolOrOrg: "八街市立八街中央中学校（公式年間行事予定）",
    targetGrades: "中3",
    status: "confirmed",
    advice: "中3の内申点を決める最重要定期テスト。全教科でベストを尽くします。",
  },
  {
    id: "r8-kita-teiki-3-g3",
    date: "2026-10-30",
    title: "【八街北中】3年 第3回 定期テスト",
    category: "中学 定期・実力",
    jhsSchool: "八街北中",
    schoolOrOrg: "八街市立八街北中学校（公式年間行事予定）",
    targetGrades: "中3",
    status: "confirmed",
    advice: "中3の内申点を決める最重要定期テスト。全教科でベストを尽くします。",
  },

  // ================================================================
  // 2026年11月（令和8年度 公式確定日程）
  // ================================================================
  {
    id: "r8-yachimata-jitsuryoku-5",
    date: "2026-11-11",
    title: "【八街中】3年 実力テスト⑤",
    category: "中学 定期・実力",
    jhsSchool: "八街中",
    schoolOrOrg: "八街市立八街中学校（公式年間行事予定）",
    targetGrades: "中3",
    status: "confirmed",
    advice: "三者面談・受験校決定の参考になる実力テストです。",
  },
  {
    id: "r8-chuo-jitsuryoku-5",
    date: "2026-11-11",
    title: "【八街中央中】3年 実力テスト⑤",
    category: "中学 定期・実力",
    jhsSchool: "八街中央中",
    schoolOrOrg: "八街市立八街中央中学校（公式年間行事予定）",
    targetGrades: "中3",
    status: "confirmed",
    advice: "三者面談・受験校決定の参考になる実力テストです。",
  },
  {
    id: "r8-yachimata-teiki-3-g12",
    date: "2026-11-19",
    endDate: "2026-11-20",
    title: "【八街中】1・2年 第3回 定期テスト",
    category: "中学 定期・実力",
    jhsSchool: "八街中",
    schoolOrOrg: "八街市立八街中学校（公式年間行事予定）",
    targetGrades: "中1・中2",
    status: "confirmed",
    advice: "難易度が上がる2学期単元。早めの質問・演習で苦手を解消します。",
  },
  {
    id: "r8-chuo-teiki-3-g12",
    date: "2026-11-19",
    endDate: "2026-11-20",
    title: "【八街中央中】1・2年 第3回 定期テスト",
    category: "中学 定期・実力",
    jhsSchool: "八街中央中",
    schoolOrOrg: "八街市立八街中央中学校（公式年間行事予定）",
    targetGrades: "中1・中2",
    status: "confirmed",
    advice: "難易度が上がる2学期単元。早めの質問・演習で苦手を解消します。",
  },
  {
    id: "r8-kita-teiki-3-g12",
    date: "2026-11-26",
    endDate: "2026-11-27",
    title: "【八街北中】1・2年 第3回 定期テスト／3年 実力テスト⑤",
    category: "中学 定期・実力",
    jhsSchool: "八街北中",
    schoolOrOrg: "八街市立八街北中学校（公式年間行事予定）",
    targetGrades: "中1〜中3",
    status: "confirmed",
    advice: "1・2年は定期テスト対策、3年は入試本番を見据えた実戦演習を仕上げます。",
  },

  // ================================================================
  // 2026年12月（高校・予備校模試目安）
  // ================================================================
  {
    id: "2026-12-hs-term2",
    date: "2026-12-08",
    endDate: "2026-12-11",
    title: "高校 2学期期末考査（目安）",
    category: "高校 定期・模試",
    schoolOrOrg: "近隣高校（佐倉・成田国際・成東・八街・匝瑳など）",
    targetGrades: "高1〜高3",
    status: "tentative",
    advice: "考査2週間前から提出物・演習範囲の総仕上げを進めましょう。",
  },
  {
    id: "2026-12-jhs-mock",
    date: "2026-12-13",
    title: "千葉県高校入試 Sもぎ／Vもぎ（12月回目安）",
    category: "予備校・外部模試",
    schoolOrOrg: "総進図書（Sもぎ）／進学研究会（Vもぎ）",
    targetGrades: "中3",
    status: "tentative",
    advice: "冬期講習前の志望校判定・弱点単元の特定に活用しましょう。",
  },
  {
    id: "2026-12-univ-pre",
    date: "2026-12-20",
    title: "全統プレ共通テスト／直前プレ模試（目安）",
    category: "予備校・外部模試",
    schoolOrOrg: "河合塾・駿台・東進など",
    targetGrades: "高3・高卒",
    status: "tentative",
    advice: "本番と同じ時間配分・マーク形式の最終リハーサルとして受験します。",
  },

  // ================================================================
  // 2027年1月〜3月（令和9年度 千葉県公立高校入試・大学入試 公式確定日程）
  // 出典：千葉県教育委員会 / 大学入試センター / 文部科学省
  // ================================================================
  {
    id: "r9-univ-kyotsu",
    date: "2027-01-16",
    endDate: "2027-01-17",
    title: "令和9年度 大学入学共通テスト（本試験）",
    shortTitle: "大学入学共通テスト",
    isCountdownTarget: true,
    category: "入試本番",
    schoolOrOrg: "大学入試センター（公式発表）",
    targetGrades: "高3・既卒",
    status: "confirmed",
    advice: "直前期は時間配分とマークミス防止を徹底し、本番リズムに合わせて朝型へ整えましょう。",
  },
  {
    id: "r9-univ-kyotsu-makeup",
    date: "2027-01-23",
    endDate: "2027-01-24",
    title: "令和9年度 大学入学共通テスト（追・再試験）",
    category: "入試本番",
    schoolOrOrg: "大学入試センター（公式発表）",
    targetGrades: "高3・既卒",
    status: "confirmed",
  },
  {
    id: "r9-chiba-hs-exam",
    date: "2027-02-16",
    endDate: "2027-02-17",
    title: "令和9年度 千葉県公立高校入試（本検査）",
    shortTitle: "千葉県公立高校入試",
    isCountdownTarget: true,
    category: "入試本番",
    schoolOrOrg: "千葉県教育委員会（公式発表）",
    targetGrades: "中3",
    status: "confirmed",
    advice: "過去問演習とリスニング・記述対策の総仕上げ。出願（2/2〜4）・志願変更（2/9〜10）日程も要確認。",
  },
  {
    id: "r9-univ-nat-zenki",
    date: "2027-02-25",
    title: "令和9年度 国公立大学 二次試験（前期日程）",
    shortTitle: "国公立二次［前期］",
    isCountdownTarget: true,
    category: "入試本番",
    schoolOrOrg: "文部科学省（2月25日以降・各大学日程）",
    targetGrades: "高3・既卒",
    status: "confirmed",
    advice: "共通テスト後は志望大学の過去問と記述・論述対策に集中します。各大学の募集要項も必ずご確認ください。",
  },
  {
    id: "r9-chiba-hs-result",
    date: "2027-03-02",
    title: "千葉県公立高校入試 入学許可候補者発表（合格発表）",
    category: "入試本番",
    schoolOrOrg: "千葉県教育委員会（午前9時発表）",
    targetGrades: "中3",
    status: "confirmed",
  },
  {
    id: "r9-univ-pub-chuki",
    date: "2027-03-08",
    title: "令和9年度 公立大学 二次試験（中期日程）",
    shortTitle: "国公立二次［中期］",
    isCountdownTarget: true,
    category: "入試本番",
    schoolOrOrg: "文部科学省（3月8日以降・実施大学日程）",
    targetGrades: "高3・既卒",
    status: "confirmed",
    advice: "公立大学中期日程の出願・受験校ごとの出題傾向を早めに確認しましょう。",
  },
  {
    id: "r9-univ-nat-koki",
    date: "2027-03-12",
    title: "令和9年度 国公立大学 二次試験（後期日程）",
    shortTitle: "国公立二次［後期］",
    isCountdownTarget: true,
    category: "入試本番",
    schoolOrOrg: "文部科学省（3月12日以降・各大学日程）",
    targetGrades: "高3・既卒",
    status: "confirmed",
    advice: "小論文・面接・総合問題など、後期日程特有の配点・出題形式への準備を進めましょう。",
  },

  // ================================================================
  // 2027年1月（令和8年度 公式確定日程 ＋ 予備校模試目安）
  // ================================================================
  {
    id: "r8-yachimata-jan-test",
    date: "2027-01-08",
    title: "【八街中】3年 校内テスト／1・2年 総合学力調査",
    category: "中学 定期・実力",
    jhsSchool: "八街中",
    schoolOrOrg: "八街市立八街中学校（公式年間行事予定）",
    targetGrades: "中1〜中3",
    status: "confirmed",
    advice: "冬休みの総復習成果を確認。中3は入試直前の実践演習に直結します。",
  },
  {
    id: "r8-chuo-jan-test",
    date: "2027-01-08",
    title: "【八街中央中】3年 実力テスト⑥／1・2年 学力テスト",
    category: "中学 定期・実力",
    jhsSchool: "八街中央中",
    schoolOrOrg: "八街市立八街中央中学校（公式年間行事予定）",
    targetGrades: "中1〜中3",
    status: "confirmed",
    advice: "冬休みの総復習成果を確認。中3は入試直前の実践演習に直結します。",
  },
  {
    id: "r8-kita-jan-test",
    date: "2027-01-08",
    title: "【八街北中】1・2年 総合学力調査／3年 校内テスト",
    category: "中学 定期・実力",
    jhsSchool: "八街北中",
    schoolOrOrg: "八街市立八街北中学校（公式年間行事予定）",
    targetGrades: "中1〜中3",
    status: "confirmed",
    advice: "冬休みの総復習成果を確認。中3は入試直前の実践演習に直結します。",
  },
  {
    id: "2027-01-kyotsu-same-day",
    date: "2027-01-16",
    endDate: "2027-01-17",
    title: "共通テスト同日体験受験／進研模試（目安）",
    category: "予備校・外部模試",
    schoolOrOrg: "東進・ベネッセ（進研模試）など",
    targetGrades: "高1・高2",
    status: "tentative",
    advice: "高2生は受験生0学期のスタート。目標点との差を把握して学習計画を立てます。",
  },
  {
    id: "2027-01-smogi-final",
    date: "2027-01-17",
    title: "千葉県高校入試 Sもぎ／Vもぎ（直前回目安）",
    category: "予備校・外部模試",
    schoolOrOrg: "総進図書（Sもぎ）／進学研究会（Vもぎ）",
    targetGrades: "中3",
    status: "tentative",
    advice: "公立入試本番まで約1ヶ月。時間配分とケアレスミス対策を徹底しましょう。",
  },

  // ================================================================
  // 2027年2月（令和8年度 公式確定日程 ＋ 高校目安）
  // ================================================================
  {
    id: "r8-kita-teiki-4",
    date: "2027-02-09",
    endDate: "2027-02-10",
    title: "【八街北中】1・2年 第4回 定期テスト",
    category: "中学 定期・実力",
    jhsSchool: "八街北中",
    schoolOrOrg: "八街市立八街北中学校（公式年間行事予定）",
    targetGrades: "中1・中2",
    status: "confirmed",
    advice: "学年の内申を締めくくる重要テスト。3週間前から計画的に仕上げます。",
  },
  {
    id: "r8-yachimata-teiki-4",
    date: "2027-02-10",
    endDate: "2027-02-12",
    title: "【八街中】1・2年 第4回 定期テスト",
    category: "中学 定期・実力",
    jhsSchool: "八街中",
    schoolOrOrg: "八街市立八街中学校（公式年間行事予定）",
    targetGrades: "中1・中2",
    status: "confirmed",
    advice: "学年の内申を締めくくる重要テスト。3週間前から計画的に仕上げます。",
  },
  {
    id: "r8-chuo-teiki-4",
    date: "2027-02-10",
    endDate: "2027-02-12",
    title: "【八街中央中】1・2年 第4回 定期テスト",
    category: "中学 定期・実力",
    jhsSchool: "八街中央中",
    schoolOrOrg: "八街市立八街中央中学校（公式年間行事予定）",
    targetGrades: "中1・中2",
    status: "confirmed",
    advice: "学年の内申を締めくくる重要テスト。3週間前から計画的に仕上げます。",
  },
  {
    id: "2027-02-hs-final",
    date: "2027-02-25",
    endDate: "2027-03-02",
    title: "高校 学年末考査（目安）",
    category: "高校 定期・模試",
    schoolOrOrg: "近隣高校（佐倉・成田国際・成東・八街・匝瑳など）",
    targetGrades: "高1・高2",
    status: "tentative",
    advice: "単位修得・評定平均に直結します。苦手科目は早めに個別質問で解消しましょう。",
  },

  // ================================================================
  // 2027年4月〜11月（次年度 高校・予備校模試 目安枠）
  // ================================================================
  {
    id: "2027-04-shinken-april",
    date: "2027-04-17",
    title: "高校 校内実力テスト・進研模試（春回目安）",
    category: "高校 定期・模試",
    schoolOrOrg: "近隣高校（佐倉・成田国際・成東・八街・匝瑳など）",
    targetGrades: "高1〜高3",
    status: "tentative",
    advice: "新学年のスタートダッシュ。春休みの課題範囲を確実に定着させて臨みます。",
  },
  {
    id: "2027-05-zento-1",
    date: "2027-05-02",
    title: "第1回 全統共通テスト模試／駿台全国模試（目安）",
    category: "予備校・外部模試",
    schoolOrOrg: "河合塾・駿台など",
    targetGrades: "高3・高卒",
    status: "tentative",
    advice: "受験学年最初の全国模試。結果に一喜一憂せず、夏までの優先課題を洗い出します。",
  },
  {
    id: "2027-05-hs-mid1",
    date: "2027-05-18",
    endDate: "2027-05-21",
    title: "高校 1学期中間考査（目安）",
    category: "高校 定期・模試",
    schoolOrOrg: "近隣高校（佐倉・成田国際・成東・八街・匝瑳など）",
    targetGrades: "高1〜高3",
    status: "tentative",
    advice: "高1は初めての高校定期考査。科目数・進度が上がるため早めの準備が鍵です。",
  },
  {
    id: "2027-06-smogi-june",
    date: "2027-06-13",
    title: "千葉県高校入試 Sもぎ／Vもぎ（6月回目安）",
    category: "予備校・外部模試",
    schoolOrOrg: "総進図書（Sもぎ）／進学研究会（Vもぎ）",
    targetGrades: "中3",
    status: "tentative",
    advice: "中1・中2範囲の定着度を確認し、夏期講習の重点単元を決める大切な模試です。",
  },
  {
    id: "2027-07-hs-end1",
    date: "2027-07-06",
    endDate: "2027-07-09",
    title: "高校 1学期期末考査（目安）",
    category: "高校 定期・模試",
    schoolOrOrg: "近隣高校（佐倉・成田国際・成東・八街・匝瑳など）",
    targetGrades: "高1〜高3",
    status: "tentative",
    advice: "1学期の評定が確定します。直後に進研模試が続く高校も多いため両立計画を立てます。",
  },
  {
    id: "2027-07-shinken-july",
    date: "2027-07-10",
    title: "7月 進研総合学力記述模試（目安）",
    category: "高校 定期・模試",
    schoolOrOrg: "ベネッセ（校内実施中心）",
    targetGrades: "高1〜高3",
    status: "tentative",
    advice: "夏休みの学習テーマを明確にする全国記述模試です。",
  },
  {
    id: "2027-08-zento-2",
    date: "2027-08-08",
    title: "第2回 全統共通テスト模試・全統記述模試（目安）",
    category: "予備校・外部模試",
    schoolOrOrg: "河合塾・駿台・東進など",
    targetGrades: "高3・高卒",
    status: "tentative",
    advice: "夏の基礎固めの成果を測る重要模試。復習ノートの作成までセットで行います。",
  },
  {
    id: "2027-08-smogi-aug",
    date: "2027-08-29",
    title: "千葉県高校入試 Sもぎ／Vもぎ（8月回目安）",
    category: "予備校・外部模試",
    schoolOrOrg: "総進図書（Sもぎ）／進学研究会（Vもぎ）",
    targetGrades: "中3",
    status: "tentative",
    advice: "夏期講習の総まとめ。2学期の志望校別対策へつなげます。",
  },
  {
    id: "2027-10-hs-mid2",
    date: "2027-10-19",
    endDate: "2027-10-22",
    title: "高校 2学期中間考査（目安）",
    category: "高校 定期・模試",
    schoolOrOrg: "近隣高校（佐倉・成田国際・成東・八街・匝瑳など）",
    targetGrades: "高1〜高3",
    status: "tentative",
    advice: "文化祭・体育祭後にすぐ考査が来る高校が多いため、行事期間中も少しずつ準備します。",
  },
  {
    id: "2027-10-zento-3",
    date: "2027-10-24",
    title: "第3回 全統共通テスト模試／駿台ベネッセ模試（目安）",
    category: "予備校・外部模試",
    schoolOrOrg: "河合塾・駿台・ベネッセなど",
    targetGrades: "高3・高卒",
    status: "tentative",
    advice: "志望校決定に向けた重要データ。過去問演習と並行して弱点補強を行います。",
  },
  {
    id: "2027-11-smogi-nov",
    date: "2027-11-07",
    title: "千葉県高校入試 Sもぎ／Vもぎ（11月回目安）",
    category: "予備校・外部模試",
    schoolOrOrg: "総進図書（Sもぎ）／進学研究会（Vもぎ）",
    targetGrades: "中3",
    status: "tentative",
    advice: "三者面談・受験校検討の重要な判断材料になります。",
  },
];
