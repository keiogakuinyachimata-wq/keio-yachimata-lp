/**
 * 親子12ペルソナ（小中高 × 偏差値30〜60帯）向け
 * 「四つ葉スパイラル学習指導プログラム」自分ごと化翻訳データ
 *
 * 出典正本:
 * - docs/obsidian/01_慶桜学院_経営理念・教育体系（確定版）.md
 * - docs/obsidian/02_親子12ペルソナ魅力翻訳＆季節講座マップ.md
 */

export type PersonaGradeKey = "elementary" | "junior" | "high";
export type PersonaGoalKey = "foundation" | "test" | "challenge";

export interface PersonaGuideContent {
  /** 対象目安（偏差値・学力帯のイメージ） */
  bandLabel: string;
  /** よくある悩み（共感フレーズ） */
  painQuote: string;
  /** ベネフィット結論（だからこう変わる） */
  headline: string;
  /** 四つ葉スパイラルの具体的な活かし方 */
  solution: string;
  /** 特に効く葉（四つ葉の柱） */
  keyLeaves: string[];
  /** 最初の1歩（押し売りのない安心ステップ） */
  firstStep: string;
  /** 関連セクションへの内部リンク */
  actionHref: string;
  actionLabel: string;
}

export const PERSONA_GRADE_TABS: {
  key: PersonaGradeKey;
  label: string;
  sub: string;
}[] = [
  { key: "elementary", label: "小学生", sub: "小1〜小6" },
  { key: "junior", label: "中学生", sub: "中1〜中3" },
  { key: "high", label: "高校生・既卒", sub: "高1〜高3・既卒" },
];

export const PERSONA_GOAL_TABS: {
  key: PersonaGoalKey;
  label: string;
}[] = [
  { key: "foundation", label: "基礎からやり直したい" },
  { key: "test", label: "テスト本番で解き切りたい" },
  { key: "challenge", label: "上位校・探究・推薦を狙いたい" },
];

export const PERSONA_GUIDE_MAP: Record<
  PersonaGradeKey,
  Record<PersonaGoalKey, PersonaGuideContent>
> = {
  elementary: {
    foundation: {
      bandLabel: "つまずきの遡り・勉強嫌い克服",
      painQuote:
        "「学校の授業が分からず勉強が嫌いになってきた。家で教えると親子でケンカになる…」",
      headline:
        "つまずいた前の学年までそっと戻り、「自分の手でできた！」から自信を回復します。",
      solution:
        "小中高一貫カリキュラムで学年の枠を外してつまずきの前段階まで遡り、答えを急がず1問ずつ「わかった」を「自分でできる」へ定着させます。",
      keyLeaves: ["【葉1】系統学習（遡り一貫）", "【葉4】自律学習（最小単位）"],
      firstStep:
        "まずは学校のドリル1問からスタート。強引な勧誘や予習は一切不要です。",
      actionHref: "#keio-contact-channels",
      actionLabel: "まずはLINEで気軽に相談する ↓",
    },
    test: {
      bandLabel: "中1ギャップ予防・思考の土台づくり",
      painQuote:
        "「カラーテストは取れるのに文章題で止まる。中学に入って急に点数が落ちないか心配…」",
      headline:
        "丸暗記を卒業し、「なぜその式になるか」を自分の言葉で説明できる土台を固めます。",
      solution:
        "脳科学に基づく検索学習（見ずに思い出す練習）と分散学習で定着力を高め、中学進学後の定期テストや記述問題で手が止まらない思考習慣を育てます。",
      keyLeaves: ["【葉1】科学的学習法（検索・分散）", "【葉4】自律学習"],
      firstStep:
        "直近のテストやドリルを持参いただければ、思考のクセと定着ステップを整理します。",
      actionHref: "#keio-courses",
      actionLabel: "小学生コースの詳細を見る ↓",
    },
    challenge: {
      bandLabel: "知的好奇心の解放・中学上位スタート",
      painQuote:
        "「もっと考える力を伸ばしたいけれど、詰め込み一辺倒の塾は子どもが嫌がる…」",
      headline:
        "物語の主人公になって謎を解く「HQE Jr.」と先取り系統学習で、学びが面白くなります。",
      solution:
        "劇場型謎解き科学探究（HQE Jr.）で仲間と観察・仮説・検証を楽しみながら非認知能力を養成。小中高一貫の概念接続で先取り学習も無理なく進められます。",
      keyLeaves: ["【葉2】HQE Jr.（劇場型謎解き）", "【葉1】小中高一貫"],
      firstStep:
        "HQE Jr. の概要や体験日程は、下のアコーディオンまたは特設ページで確認できます。",
      actionHref: "#keio-hqe",
      actionLabel: "HQE Jr. の詳細を見る ↓",
    },
  },
  junior: {
    foundation: {
      bandLabel: "定期テスト立て直し・学習のやり方づくり",
      painQuote:
        "「テストが平均点に届かない。何から手をつければいいのか本人も親も分からない…」",
      headline:
        "テスト答案から「次に直す1単元」だけを特定し、小学校〜前学年の穴から確実に埋めます。",
      solution:
        "GPDCAサイクルでつまずきの原因を客観的に測定し、小中高一貫カリキュラムで前段階へ遡って解消。八街市内4中別の4日間定期テスト対策で得点の手応えを作ります。",
      keyLeaves: ["【葉1】系統学習（遡り×GPDCA）", "【葉4】毎日使える自習室"],
      firstStep:
        "直近の定期テスト答案や学校ワークを1冊お持ちください。まず次回のテスト防衛から始めます。",
      actionHref: "#keio-exam-calendar",
      actionLabel: "八街4中のテスト対策日程を見る ↓",
    },
    test: {
      bandLabel: "脱「わかったつもり」・内申点防衛",
      painQuote:
        "「授業や解説を聞くと分かるのに、テスト本番で手が止まる。ワークが1周で終わってしまう…」",
      headline:
        "「見ずに解き直す」検索学習とワーク3周の仕組みで、本番の得点力と内申点を守ります。",
      solution:
        "「なんとなくわかった」で次へ進ませず、自力再現チェックまで隣で伴走。テスト2週間前・1週間前の土日（計4日間）に学校ワークを3周仕上げ、帰宅後も公式LINEで質問できます。",
      keyLeaves: ["【葉1】科学的学習法（検索・分散）", "【葉4】自力再現定着"],
      firstStep:
        "無料体験（最大6回）で、学校ワークの類題を自力で解き直す成功体験を確かめられます。",
      actionHref: "#keio-tuition",
      actionLabel: "中学生の税込月謝・特典を見る ↓",
    },
    challenge: {
      bandLabel: "県立上位校・難関私立・主体的な進路選択",
      painQuote:
        "「400点前後から県立上位校（佐倉・成田国際・千葉等）を狙いたい。将来の進路も考えたい…」",
      headline:
        "GPDCAによる弱点分析とキャリア探究で、上位校合格の得点力と納得の志望理由を両立します。",
      solution:
        "一人ひとりの認知特性と誤答傾向をGPDCAで点検・改善し、記述・応用問題を突破。高校・大学分析（キャリア探究）やHQE Jr. で学ぶ目的を明確化し、塾内テスト・スカラシップ（実施月の月謝 最大100%キャッシュバック）にも挑戦できます。",
      keyLeaves: ["【葉1】問題解決型指導（GPDCA）", "【葉3】キャリア探究", "【葉2】HQE Jr."],
      firstStep:
        "塾内テストや模試結果をもとに、志望校から逆算した学習計画をご提案します。",
      actionHref: "#keio-formats",
      actionLabel: "指導形態・志望校ターゲットを見る ↓",
    },
  },
  high: {
    foundation: {
      bandLabel: "授業の遅れ解消・評定平均の防衛",
      painQuote:
        "「高校の進度が速すぎてついていけない。定期考査の赤点や評定平均が心配…」",
      headline:
        "中学・高1の基礎概念まで戻って整理し、定期考査と評定平均の防衛から焦らず再出発します。",
      solution:
        "小中高一貫の視点でつまずきの根を特定し、完全1対1個人指導・個別指導で理解を定着。八街駅前の毎日開放自習ブースとLINE質問で、電車通学・部活と両立する学習リズムを作ります。",
      keyLeaves: ["【葉1】小中高一貫（基礎再構築）", "【葉4】自律学習・自習ブース"],
      firstStep:
        "まずは定期考査の結果と通学スケジュールを持ち寄り、無理のない週計画を一緒に組みます。",
      actionHref: "#keio-contact-channels",
      actionLabel: "個別学習相談を予約する ↓",
    },
    test: {
      bandLabel: "共通テスト・一般選抜 × 部活・通学の両立",
      painQuote:
        "「電車通学と部活で時間が足りない。一般選抜の模試が伸び悩み、推薦も気になっている…」",
      headline:
        "検索学習×分散学習×GPDCAで限られた時間の得点効率を高め、評定と一般学力を両立します。",
      solution:
        "気合や根性ではなく、メタ認知と目標逆算の自律学習サイクルを仕組み化。部活帰りに直行できる自習ブースと帰宅後の公式LINE質問で、学校の評定平均を守りながら模試・過去問を攻略します。",
      keyLeaves: ["【葉1】科学的学習法×GPDCA", "【葉4】自己調整学習"],
      firstStep:
        "模試帳票1枚から「得点に直結する優先科目」と1週間の自習計画を整理します。",
      actionHref: "#keio-admissions",
      actionLabel: "大学入試「二刀流」方針を見る ↓",
    },
    challenge: {
      bandLabel: "難関国公立 × 総合型・学校推薦型（公募制等）二刀流",
      painQuote:
        "「国公立・難関私大の一般選抜と、総合型・公募制推薦を本気で両立して選択肢を広げたい…」",
      headline:
        "HQE Sr.（個人探究）の一次データ・論文力と、系統学習の確かな学力で「二刀流」を完成させます。",
      solution:
        "自ら問いを立てて仮説検証・データ分析・論文/プレゼン表現まで仕上げるHQE Sr.と、学問・大学分析を深めるキャリア探究を、一般選抜の系統学習と両輪で伴走。借り物ではない志望理由と口頭試問力を育てます。",
      keyLeaves: ["【葉2】HQE Sr.（個人探究）", "【葉3】キャリア探究", "【葉1】系統学習"],
      firstStep:
        "高1・高2の受験0学期から始められるロードマップとHQE Sr.の詳細をご覧ください。",
      actionHref: "#keio-hqe",
      actionLabel: "HQE Sr.・二刀流の詳細を見る ↓",
    },
  },
};
