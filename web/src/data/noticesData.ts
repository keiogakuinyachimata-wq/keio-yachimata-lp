/**
 * 「慶桜学院からのお知らせ」掲示板の構造化データ定義
 *
 * 運用ルール（keio-gakuin-notices-bulletin 準拠）:
 * - publishState が "published" の項目のみ本番ページに表示される
 * - 未確定の日程・料金・会場は推測で補完せず「追ってお知らせ」「教室にてご案内」等で明記する
 * - 生徒・保護者の個人情報（氏名・電話番号・メール・住所等）は一切記載しない
 */

export type NoticeCategory =
  | "すべて"
  | "定期テスト対策"
  | "模試"
  | "季節講習"
  | "英検・数検対策"
  | "キャリアセミナー"
  | "お知らせ";

export type NoticeStatusTag = "重要" | "受付中" | "締切間近" | "準備中" | "ご案内";

export type NoticePublishState =
  | "draft"
  | "pending_approval"
  | "published"
  | "archived";

export interface NoticeItem {
  id: string;
  title: string;
  category: Exclude<NoticeCategory, "すべて">;
  statusTag: NoticeStatusTag;
  target: string;
  schedule: string;
  deadline: string;
  summary: string;
  details: string[];
  howToApply: string;
  publishState: NoticePublishState;
  updatedAt: string;
}

export const NOTICE_CATEGORIES: NoticeCategory[] = [
  "すべて",
  "定期テスト対策",
  "模試",
  "季節講習",
  "英検・数検対策",
  "キャリアセミナー",
  "お知らせ",
];

export const KEIO_NOTICES: NoticeItem[] = [
  {
    id: "jhs-regular-exam-prep-2026",
    title:
      "【各中学校別】定期テスト対策講座（2週間前・1週間前の土日 計4日間 8:55〜17:05）のご案内",
    category: "定期テスト対策",
    statusTag: "重要",
    target: "八街中・八街中央中・八街北中・八街南中の中学生（中1〜中3）",
    schedule:
      "各中学校の定期テスト初日から2週間前の土日・1週間前の土日（計4日間・各日 8:55〜17:05）",
    deadline: "各対策講座の開始前日まで受付（塾生・体験生対象）",
    summary:
      "各中学校の定期テスト日程に合わせて、テスト初日から2週間前の土日・1週間前の土日の計4日間（各日 8:55〜17:05）に「定期テスト対策講座」を開講します。学校ワークの仕上げから過去問傾向演習、自力で解き切れるかの再現チェックまで徹底サポートします。",
    details: [
      "【直近の開催日程（中1・中2 第4回定期テスト対策・全4日間）】八街北中（2/9〜10）・八街中（2/10〜12）・八街中央中（2/10〜12）対象：2027年1月30日(土)・31日(日)［2週間前］、2月6日(土)・7日(日)［1週間前］ 各日 8:55〜17:05",
      "【年間実施ルール】各中学校の定期テスト初日から2週間前の土日・1週間前の土日の計4日間（各日 8:55〜17:05）に実施します。八街南中学校も学校の定期テスト日程確定に合わせ同基準（計4日間）で実施します。",
      "【対策内容】各中学校の試験範囲・進度に合わせた個別演習、学校ワーク・提出物の計画管理、「わかったつもり」を残さない自力再現確認を行います。",
      "詳細な日程は下の「入試本番・定期テスト・模試カレンダー」で「定期テスト対策」または中学校名を選択すると一目で確認できます。",
    ],
    howToApply:
      "塾生は教室または公式LINEにてお申し込みください。外部生の方も無料体験とあわせてご参加いただけますので、公式LINEまたはお電話（043-497-3769）よりお気軽にお問い合わせください。",
    publishState: "published",
    updatedAt: "2026-12-18",
  },
  {
    id: "trial-consultation-open",
    title: "無料体験学習・個別学習相談を随時受け付けています",
    category: "お知らせ",
    statusTag: "受付中",
    target: "小学生・中学生・高校生・保護者さま（八街市エリア）",
    schedule: "随時開催（ご希望の日時を個別調整）",
    deadline: "随時受付中",
    summary:
      "系統学習コース・科学探究／キャリア探究（HATSUGA QUEST EDUCATION）の体験や、定期テスト・受験・進路の個別相談を受け付けています。無理な勧誘は一切ありません。",
    details: [
      "お申し込み後、慶桜学院専用システム（keio-system）の「体験生用アカウント」を発行し、個別のご質問や面談日程の調整をスムーズに行えます。",
      "現在の学習状況やお悩みに合わせて、無理のない学習プランをご提案します。",
    ],
    howToApply:
      "ページ内の「体験・入塾までの流れ」をご確認のうえ、体験・相談エントリーよりお申し込みください。",
    publishState: "published",
    updatedAt: "2026-12-17",
  },
  {
    id: "seasonal-exam-prep-info",
    title: "季節講習・各種模擬試験・英検／数検対策講座のご案内について",
    category: "季節講習",
    statusTag: "ご案内",
    target: "小学生・中学生・高校生（塾生・外部生）",
    schedule: "各期の開催日程は確定次第、本掲示板に順次掲載します",
    deadline: "各講座の募集開始時にご案内します",
    summary:
      "春期・夏期・冬期の季節講習、各種模擬試験、英検対策・数検対策講座の日程・対象級・申込締切は、詳細が確定次第こちらの掲示板へ掲載いたします。",
    details: [
      "対象学年・開講時間・持ち物・申込締切などの詳細は、各回のご案内公開時に明記します。",
      "参加をご検討中の方は、公式 Instagram（@keiogakuin）や体験・個別相談でも最新状況をお問い合わせいただけます。",
    ],
    howToApply:
      "各行事の受付開始後、塾内案内または体験生用アカウント（keio-system）よりお申し込みいただけます。",
    publishState: "published",
    updatedAt: "2026-12-17",
  },
  {
    id: "career-seminar-info",
    title: "キャリアセミナー・探究イベント（HATSUGA QUEST EDUCATION）のご案内",
    category: "キャリアセミナー",
    statusTag: "準備中",
    target: "小学生・中学生・高校生・保護者さま",
    schedule: "次回開催日程は決定次第、本掲示板および公式SNSにてお知らせします",
    deadline: "受付開始時にご案内します",
    summary:
      "進路・学部選び・社会とつながる学び・科学的学習法をテーマにしたキャリアセミナーや探究イベントを企画・開催しています。",
    details: [
      "「まだ将来の夢が決まっていない」という生徒さんも大歓迎です。身近な疑問や興味から視野を広げる参加型プログラムです。",
      "開催形式（教室／オンライン）や参加方法は、各回の詳細発表時に本掲示板へ掲載します。",
    ],
    howToApply:
      "開催案内が公開され次第、本掲示板または体験生用アカウントよりお申し込みいただけます。",
    publishState: "published",
    updatedAt: "2026-12-17",
  },
];
