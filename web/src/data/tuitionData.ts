/**
 * 慶桜学院 授業料一覧・スカラシップ制度・HP限定特典データ
 * （令和8年〈2026年〉現在・税込／ホームページ割引5%適用後価格）
 */

export type TuitionStageKey = "elementary" | "junior" | "high";

export interface ElementaryJuniorRow {
  format: string;
  unitMinutes: string;
  sessionsPerDay: string;
  subjects: string;
  week1: string;
  week2: string;
  week3: string;
}

export interface ElementaryJuniorGroup {
  gradeLabel: string;
  note?: string;
  rows: ElementaryJuniorRow[];
}

export interface HighSchoolRow {
  format: string;
  unitMinutes: string;
  weeklySessions: string;
  subjects: string;
  course1: string;
  course2: string;
  course3: string;
}

export interface ScholarshipTier {
  condition: string;
  benefit: string;
  highlight?: boolean;
}

export interface ScholarshipItem {
  target: string;
  examLabel: string;
  tiers: ScholarshipTier[];
}

export const TUITION_META = {
  asOf: "令和8年度（2026年度）現在",
  taxNote: "すべて税込表示・ホームページ割引（5%OFF）適用後の価格です。",
  enrollmentFeeNormal: "¥11,000",
  enrollmentFeeCampaign: "無料（¥0）",
};

/** ホームページ限定 3 大特典 */
export const HP_CAMPAIGN_BENEFITS = [
  {
    badge: "特典 01",
    title: "無料体験授業 最大6回",
    detail: "授業の雰囲気や講師との相性をしっかり確かめてから始められます。",
  },
  {
    badge: "特典 02",
    title: "入塾費用 無料",
    detail: "通常 ¥11,000 の入塾費用が「ホームページを見た」で無料になります。",
  },
  {
    badge: "特典 03",
    title: "年間通常授業料 5%引き",
    detail: "下記の一覧はすべて 5% 割引適用後の税込月謝を表示しています。",
  },
];

/** 小学生 通常コース */
export const ELEMENTARY_TUITION_GROUPS: ElementaryJuniorGroup[] = [
  {
    gradeLabel: "小1〜小3",
    rows: [
      {
        format: "個人（1対1）",
        unitMinutes: "50分",
        sessionsPerDay: "1コマ",
        subjects: "選択可",
        week1: "¥12,100",
        week2: "¥15,125",
        week3: "¥18,150",
      },
      {
        format: "個別（1対2〜3）",
        unitMinutes: "50分",
        sessionsPerDay: "2コマ",
        subjects: "選択可",
        week1: "¥12,100",
        week2: "¥15,125",
        week3: "¥18,150",
      },
      {
        format: "小集団（基礎／発展）",
        unitMinutes: "40分",
        sessionsPerDay: "3コマ",
        subjects: "英・国・算",
        week1: "—",
        week2: "—",
        week3: "¥18,150",
      },
    ],
  },
  {
    gradeLabel: "小4〜小6",
    rows: [
      {
        format: "個人（1対1）",
        unitMinutes: "50分",
        sessionsPerDay: "1コマ",
        subjects: "選択可",
        week1: "¥15,730",
        week2: "¥18,755",
        week3: "¥21,780",
      },
      {
        format: "個別（1対2〜3）",
        unitMinutes: "50分",
        sessionsPerDay: "2コマ",
        subjects: "選択可",
        week1: "¥15,730",
        week2: "¥18,755",
        week3: "¥21,780",
      },
      {
        format: "小集団（基礎／発展）",
        unitMinutes: "40分",
        sessionsPerDay: "3コマ",
        subjects: "英・国・算",
        week1: "—",
        week2: "—",
        week3: "¥21,780",
      },
    ],
  },
];

/** 中学生 通常コース */
export const JUNIOR_TUITION_GROUPS: ElementaryJuniorGroup[] = [
  {
    gradeLabel: "中1〜中2",
    rows: [
      {
        format: "個人（1対1）",
        unitMinutes: "50分",
        sessionsPerDay: "1コマ",
        subjects: "選択可",
        week1: "¥18,150",
        week2: "¥22,990",
        week3: "¥27,830",
      },
      {
        format: "個別（1対2〜3）",
        unitMinutes: "50分",
        sessionsPerDay: "2コマ",
        subjects: "選択可",
        week1: "¥18,150",
        week2: "¥22,990",
        week3: "¥27,830",
      },
      {
        format: "小集団（基礎／発展）",
        unitMinutes: "40分",
        sessionsPerDay: "3コマ",
        subjects: "英・数・理",
        week1: "—",
        week2: "—",
        week3: "¥27,830",
      },
    ],
  },
  {
    gradeLabel: "中3（高校受験学年）",
    note: "※中3のみ小集団の1コマ時間が 50分 へ拡大します。",
    rows: [
      {
        format: "個人（1対1）",
        unitMinutes: "50分",
        sessionsPerDay: "1コマ",
        subjects: "選択可",
        week1: "¥21,780",
        week2: "¥27,830",
        week3: "¥36,300",
      },
      {
        format: "個別（1対2〜3）",
        unitMinutes: "50分",
        sessionsPerDay: "2コマ",
        subjects: "選択可",
        week1: "¥21,780",
        week2: "¥27,830",
        week3: "¥36,300",
      },
      {
        format: "小集団（基礎／発展）",
        unitMinutes: "50分",
        sessionsPerDay: "3コマ",
        subjects: "英・数・理",
        week1: "—",
        week2: "—",
        week3: "¥36,300",
      },
    ],
  },
];

/** 高校生・高卒生 通常コース */
export const HIGH_TUITION_ROWS: HighSchoolRow[] = [
  {
    format: "個人（1対1）",
    unitMinutes: "50分",
    weeklySessions: "1コマ／週",
    subjects: "選択可",
    course1: "¥24,200",
    course2: "¥36,300",
    course3: "¥48,400",
  },
  {
    format: "個別（1対2〜3）",
    unitMinutes: "50分",
    weeklySessions: "2コマ／週",
    subjects: "選択可",
    course1: "¥24,200",
    course2: "¥36,300",
    course3: "¥48,400",
  },
  {
    format: "小集団（標準）",
    unitMinutes: "50分",
    weeklySessions: "4コマ／週",
    subjects: "選択可",
    course1: "¥24,200",
    course2: "¥36,300",
    course3: "¥48,400",
  },
  {
    format: "小集団（速習）",
    unitMinutes: "50分",
    weeklySessions: "6コマ／週",
    subjects: "選択可",
    course1: "¥36,300",
    course2: "¥48,400",
    course3: "¥60,500",
  },
];

/** スカラシップ制度（成績優秀者キャッシュバック：模試・テスト実施月の月謝が対象） */
export const SCHOLARSHIP_ITEMS: ScholarshipItem[] = [
  {
    target: "中学生",
    examLabel: "塾内テスト（実施月の月謝が対象）",
    tiers: [
      {
        condition: "430点〜449点",
        benefit: "50% キャッシュバック",
      },
      {
        condition: "450点以上",
        benefit: "100% キャッシュバック",
        highlight: true,
      },
    ],
  },
  {
    target: "高校生",
    examLabel: "大手予備校全国模試 合計得点（実施月の月謝が対象）",
    tiers: [
      {
        condition: "85%〜89%",
        benefit: "50% キャッシュバック",
      },
      {
        condition: "90%以上",
        benefit: "100% キャッシュバック",
        highlight: true,
      },
    ],
  },
];

/** 料金に関する注記・補足 */
export const TUITION_NOTES: string[] = [
  "全コース週1回より受講できます（小集団コースは週3回パッケージ設定です）。",
  "教材費・教室維持費・季節講習費等は上記月謝に含まれておりません（コースにより異なりますので個別にご相談ください）。",
  "春期・夏期・冬期の季節講習は、集団指導・個別指導・個人指導どの指導形態でも同一料金で受講できます（中3夏期講習例：全27日間・162コマ ¥117,445 ※HP割引適用後・諸経費別）。",
  "定期テスト対策・共通テスト対策・各種資格検定対策（英検・数検・P検等）の追加授業や特別講座も週1回1コマから希望制で受講可能です。",
  "不登校生の学習・進路のご相談も受け付けております。",
];
