/**
 * テスト・模試カレンダー構造化データ
 *
 * 運用ルール（誤掲載防止）:
 * - status が "confirmed" の項目のみ「確定」バッジを表示する
 * - 例年の実施時期に基づく年間目安枠は必ず status: "tentative"（目安・要確認）とする
 * - 各中学・高校の年間行事予定表が共有され次第、学校名・日付・status: "confirmed" を更新する
 */

export type ExamCategory =
  | "すべて"
  | "中学 定期・実力"
  | "高校 定期・模試"
  | "予備校・外部模試";

export type ExamStatus = "confirmed" | "tentative";

export interface ExamEvent {
  id: string;
  /** YYYY-MM-DD（開始日） */
  date: string;
  /** YYYY-MM-DD（複数日にわたるテストの終了日・任意） */
  endDate?: string;
  title: string;
  category: Exclude<ExamCategory, "すべて">;
  schoolOrOrg: string;
  targetGrades: string;
  status: ExamStatus;
  /** 塾からの対策アドバイス（任意） */
  advice?: string;
}

export const EXAM_CATEGORIES: ExamCategory[] = [
  "すべて",
  "中学 定期・実力",
  "高校 定期・模試",
  "予備校・外部模試",
];

/**
 * 2026年12月〜2027年12月の年間テスト・模試スケジュール枠
 * ※各学校の確定予定表を反映するまでは status: "tentative"（目安・要確認）として表示
 */
export const EXAM_CALENDAR_EVENTS: ExamEvent[] = [
  // ===== 2026年12月 =====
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

  // ===== 2027年1月 =====
  {
    id: "2027-01-jhs-jitsuryoku",
    date: "2027-01-14",
    title: "中学校 実力テスト・確認テスト（目安）",
    category: "中学 定期・実力",
    schoolOrOrg: "八街市内中学校（八街中・中央中・北中・南中など）",
    targetGrades: "中1〜中3",
    status: "tentative",
    advice: "冬休みの総復習成果を確認。中3は入試本番に向けた実践演習に直結します。",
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

  // ===== 2027年2月 =====
  {
    id: "2027-02-jhs-final",
    date: "2027-02-18",
    endDate: "2027-02-19",
    title: "中学校 学年末テスト（定期テスト目安）",
    category: "中学 定期・実力",
    schoolOrOrg: "八街市内中学校（八街中・中央中・北中・南中など）",
    targetGrades: "中1・中2",
    status: "tentative",
    advice: "学年の内申を左右する最重要テスト。3週間前から計画的にワークを仕上げます。",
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

  // ===== 2027年4月 =====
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

  // ===== 2027年5月 =====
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
    advice: "高1は初めての高校定期考査。中学より科目数・進度が上がるため早めの準備が鍵です。",
  },
  {
    id: "2027-05-jhs-mid1",
    date: "2027-05-27",
    endDate: "2027-05-28",
    title: "中学校 1学期中間テスト（定期テスト目安）",
    category: "中学 定期・実力",
    schoolOrOrg: "八街市内中学校（八街中・中央中・北中・南中など）",
    targetGrades: "中1〜中3",
    status: "tentative",
    advice: "中1は初めての定期テスト。慶桜学院の系統学習で正しい勉強の型を身につけましょう。",
  },

  // ===== 2027年6月 =====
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
    id: "2027-06-jhs-end1",
    date: "2027-06-24",
    endDate: "2027-06-25",
    title: "中学校 1学期期末テスト（定期テスト目安）",
    category: "中学 定期・実力",
    schoolOrOrg: "八街市内中学校（八街中・中央中・北中・南中など）",
    targetGrades: "中1〜中3",
    status: "tentative",
    advice: "実技教科も含めた総合対策が必要。テスト2週間前からの学習計画表で進めます。",
  },

  // ===== 2027年7月 =====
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

  // ===== 2027年8月 =====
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

  // ===== 2027年9月 =====
  {
    id: "2027-09-jhs-jitsuryoku",
    date: "2027-09-09",
    title: "中学校 実力テスト（2学期初回目安）",
    category: "中学 定期・実力",
    schoolOrOrg: "八街市内中学校（八街中・中央中・北中・南中など）",
    targetGrades: "中1〜中3",
    status: "tentative",
    advice: "夏休み明けの実力確認。中3は進路希望調査の参考にもなります。",
  },

  // ===== 2027年10月 =====
  {
    id: "2027-10-jhs-mid2",
    date: "2027-10-14",
    endDate: "2027-10-15",
    title: "中学校 2学期中間テスト（定期テスト目安）",
    category: "中学 定期・実力",
    schoolOrOrg: "八街市内中学校（八街中・中央中・北中・南中など）",
    targetGrades: "中1〜中3",
    status: "tentative",
    advice: "2学期は難易度が高い単元が増えます。分からない箇所を放置せず早めに解消しましょう。",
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

  // ===== 2027年11月 =====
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
  {
    id: "2027-11-jhs-end2",
    date: "2027-11-25",
    endDate: "2027-11-26",
    title: "中学校 2学期期末テスト（定期テスト目安）",
    category: "中学 定期・実力",
    schoolOrOrg: "八街市内中学校（八街中・中央中・北中・南中など）",
    targetGrades: "中1〜中3",
    status: "tentative",
    advice: "中3は受験内申に大きく影響する山場。全教科の提出物と過去問対策を徹底します。",
  },
];
