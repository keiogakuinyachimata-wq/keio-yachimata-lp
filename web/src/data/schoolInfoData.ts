/**
 * 慶桜学院 公式情報・指導形態・サポート体制・志望校ターゲット・生徒の声データ
 * （公式情報に基づき構造化。スマホでも鮮明に読めるWebテキストとして提供）
 */

export interface InstructionFormatItem {
  id: string;
  ratioBadge: string;
  title: string;
  subtitle: string;
  /** 2026-12-21 PDCA反映：保護者が迷わず選べる学年別おすすめ活用例 */
  gradeTargetNote?: string;
  description: string;
  bestFor: string[];
}

export interface SpecialProgramItem {
  category: string;
  title: string;
  detail: string;
}

export interface TargetSchoolGroup {
  stage: string;
  badge: string;
  description: string;
  schools: string[];
}

export interface SupportPillarItem {
  id: string;
  icon: string;
  tag: string;
  title: string;
  description: string;
}

export interface StudentVoiceItem {
  id: string;
  resultBadge: string;
  headline: string;
  profile: string;
  metrics: {
    label: string;
    value: string;
  }[];
  story: string;
  appreciatedPoints: string[];
}

/** 3つの指導形態（一人ひとりの目標と性格に最適化） */
export const INSTRUCTION_FORMATS: InstructionFormatItem[] = [
  {
    id: "one-on-one",
    ratioBadge: "講師 1 ： 生徒 1",
    title: "完全1対1個人指導",
    subtitle: "完全オーダーメイド学習",
    gradeTargetNote:
      "【学年別おすすめ】高校生・受験学年の弱点補強や難関大・総合型／推薦対策に最適",
    description:
      "学力・理解度・性格に合わせて学習計画を最適化。苦手科目の徹底克服から難関校対策、総合型選抜・学校推薦型選抜の個別対策まで柔軟に対応します。",
    bestFor: [
      "自分のペースでじっくり質問しながら進めたい",
      "苦手単元をピンポイントで克服したい",
      "総合型選抜・推薦入試の志望理由書や面接まで伴走してほしい",
    ],
  },
  {
    id: "individual",
    ratioBadge: "講師 1 ： 生徒 2〜3",
    title: "個別指導",
    subtitle: "解説 × 実践演習の黄金比",
    gradeTargetNote:
      "【学年別おすすめ】小学生の学習習慣定着や、中学生の八街4中定期テスト対策の王道",
    description:
      "「わかる」だけで終わらせず、自力で「解ける」ようになる問題演習時間をしっかり確保。解説と実践演習を交互に行うことで得点力を着実に定着させます。",
    bestFor: [
      "解説を聞いたあと、自分の手で問題を解く時間を多く取りたい",
      "部活や習い事と両立しながら効率よく成績を伸ばしたい",
      "定期テストの点数を安定して引き上げたい",
    ],
  },
  {
    id: "small-group",
    ratioBadge: "講師 1 ： 生徒 4〜10",
    title: "少人数グループ集団指導",
    subtitle: "協働学習 × 先取り＆反復",
    gradeTargetNote:
      "【学年別おすすめ】中学生の主要5教科・切磋琢磨や、小・中学生の探究ワークショップに最適",
    description:
      "目が届く少人数クラスで、先取り学習と反復復習を実施。アクティブラーニングや協働学習を取り入れ、仲間と切磋琢磨しながら高い目標へ挑みます。",
    bestFor: [
      "仲間と一緒に前向きな刺激を受けながら学びたい",
      "学校の授業より一歩先取りして余裕を持ちたい",
      "県立上位校・難関私立・難関大学を本気で目指したい",
    ],
  },
];

/** テスト対策・検定・弱点克服・探究の特別講座 */
export const SPECIAL_PROGRAMS: SpecialProgramItem[] = [
  {
    category: "定期テスト・模試",
    title: "定期テスト対策 ＆ 模試解説講座",
    detail:
      "八街エリア各中学校の進度・過去問傾向に準拠した個別演習と、模試の誤答分析による解法定着で得点力を伸ばします。",
  },
  {
    category: "資格・検定",
    title: "各種検定対策（英検・漢検・数検）",
    detail:
      "高校入試・大学入試（総合型選抜・推薦入試）でも強みになる英語検定・漢字検定・数学検定の合格を段階的に支援します。",
  },
  {
    category: "弱点克服（小集団）",
    title: "計算力養成・フォニックス＆語源英単語",
    detail:
      "高校入試に向けた数学・理科の計算力養成や、発音×リズムで覚えるフォニックス基礎英単語、語源・構造から覚える英単語講座を開講。",
  },
  {
    category: "季節講習・探究",
    title: "季節講習 ＆ 大人も学べる科学的探究",
    detail:
      "春・夏・冬の季節講習は集団・個別・個人のどの指導形態でも同一料金で受講可能。DNA・化学反応・環境問題などを扱う科学的探究は小中高生に加え大人の方も受講できます。",
  },
];

/** 志望校ターゲット（具体校名で目指す水準を明確化） */
export const TARGET_SCHOOL_GROUPS: TargetSchoolGroup[] = [
  {
    stage: "高校受験（県立最上位・上位〜人気校）",
    badge: "千葉県立高校",
    description:
      "選抜クラスからベーシック・スタンダードクラスまで学力段階に応じて編成し、志望校合格へ導きます。",
    schools: [
      "千葉高校",
      "千葉東高校",
      "市立千葉高校",
      "佐倉高校",
      "八千代高校",
      "成田国際高校",
      "幕張総合高校",
      "成東高校",
      "検見川高校",
    ],
  },
  {
    stage: "高校受験（私立難関・上位校）",
    badge: "私立高校",
    description:
      "入試傾向に合わせた思考力・記述力対策と徹底した過去問演習で、難関私立合格を射程に収めます。",
    schools: [
      "渋谷教育学園幕張高校",
      "昭和学院秀英高校",
      "成田高校",
      "千葉黎明高校（特進Ⅰ）",
    ],
  },
  {
    stage: "大学受験（国公立・難関私大・総合型/推薦）",
    badge: "大学受験科",
    description:
      "基礎学力養成から二次・私大個別対策、共通テスト90%超を目指す即応指導、さらに総合型選抜・公募制学校推薦型・指定校推薦の個別総合指導まで対応。",
    schools: [
      "東京大学",
      "京都大学",
      "東京科学大学",
      "千葉大学",
      "共通テスト90%超対応",
      "総合型・学校推薦型選抜",
    ],
  },
];

/** 八街エリアの保護者・生徒を支える 5 大学習サポート環境 */
export const SUPPORT_PILLARS: SupportPillarItem[] = [
  {
    id: "bus",
    icon: "01",
    tag: "通塾サポート",
    title: "無料送迎車完備",
    description:
      "お仕事やご家庭の事情で送り迎えが難しい保護者さまのために、無料送迎車を運行しています。送迎のご確認・ご相談は公式 LINE（24時間受付）またはお電話よりお気軽にお問い合わせください。",
  },
  {
    id: "ipad",
    icon: "02",
    tag: "ICT・振替対応",
    title: "iPad 無料貸出",
    description:
      "欠席時の振替授業やオンライン（リモート）授業の受講用に、iPad を無料で貸し出しています。学びを止めない環境を整えています。",
  },
  {
    id: "study-room",
    icon: "03",
    tag: "学習習慣づくり",
    title: "自習室・空き教室を毎日開放",
    description:
      "塾生は授業がない日でも自習室を自由に利用でき、わからない問題はその場で質問できます。「家だと集中できない」を解消します。",
  },
  {
    id: "line-qa",
    icon: "04",
    tag: "家庭学習フォロー",
    title: "公式 LINE で家庭学習中も質問OK",
    description:
      "帰宅後やテスト前の家庭学習でつまずいても、公式 LINE からすぐ質問可能。毎授業の宿題と学習計画も個別に管理します。",
  },
  {
    id: "counseling",
    icon: "05",
    tag: "保護者連携",
    title: "定期的な三者面談・進路相談",
    description:
      "学習状況や模試結果、部活・習い事との両立状況をご家庭と共有し、一人ひとりに最適な進路と学習計画をアップデートします。",
  },
];

/** 生徒の声・合格体験談 */
export const STUDENT_VOICES: StudentVoiceItem[] = [
  {
    id: "narita-kokusai-mo",
    resultBadge: "千葉県立 成田国際高校 合格",
    headline: "中3夏から実力テスト200点台後半 → 380点へ。VもぎA判定で志望校合格！",
    profile: "M.O さん（中3夏期講習より入塾）",
    metrics: [
      { label: "実力テスト", value: "200点台後半 → 380点" },
      { label: "模擬試験", value: "Vもぎ A判定 取得" },
    ],
    story:
      "中学3年生の夏期講習から入塾しました。授業がない日も毎日自習室を使って勉強習慣を固め、家での学習中にわからない問題が出たときも公式LINEですぐに質問して解決できたことが大きな力になりました。学科対策だけでなく、作文や面接の対策まで丁寧に指導していただいたおかげで、自信を持って本番に臨むことができました。",
    appreciatedPoints: [
      "毎日使える自習室で学習リズムを確立",
      "公式LINEですぐに質問に回答してもらえる安心感",
      "作文・面接対策まで一人ひとりに合わせた丁寧な指導",
    ],
  },
];
