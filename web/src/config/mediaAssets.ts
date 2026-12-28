/**
 * 慶桜学院HP 画像・メディアアセット一元設定ファイル
 *
 * 既存のメディア承認フロー（ops/approvals/media.md）を壊さず、
 * 本番アセットの差し替えを 1 ファイルで安全に行えるようパス・寸法・元ファイル名を集約管理します。
 */

export interface ImageAssetSpec {
  /** public/ 配下の配信パス（差し替え時はここを変更） */
  src: string;
  /** 代替テキスト */
  alt: string;
  /** CLS防止用の幅（px） */
  width: number;
  /** CLS防止用の高さ（px） */
  height: number;
  /** 承認管理・差し替え参照用の元アセット名 */
  sourceRef: string;
}

export const MEDIA_ASSETS = {
  /** 公式ワイドバナー（PCヘッダー／校舎表記） */
  officialBannerWide: {
    src: "/images/logos/keio-header-banner.webp",
    alt: "理系・文系総合進学塾 慶桜学院 KEIO GAKUIN 八街校",
    width: 1600,
    height: 333,
    sourceRef: "Gemini_Generated_Image_8d8457bc9f0b0cb5.png",
  },
  /** 公式プレートロゴ（スマホヘッダー／フッター表記） */
  officialBannerCompact: {
    src: "/images/logos/keio-main-logo.webp",
    alt: "理系・文系総合進学塾 慶桜学院 KEIO GAKUIN 八街校",
    width: 900,
    height: 407,
    sourceRef: "Gemini_Generated_Image_8d8457bc9f0b0cb5.png",
  },
  /** 公式桜紋章エンブレム（フッター・正方形アイコン枠） */
  officialEmblem: {
    src: "/images/logos/keio-emblem-logo.webp",
    alt: "理系・文系総合進学塾 慶桜学院 桜紋章ロゴ",
    width: 512,
    height: 512,
    sourceRef: "keio-emblem-logo.webp",
  },
  /** 科学的探究（HATSUGA QUEST EDUCATION）公式ロゴ */
  hqeLogo: {
    src: "/images/logos/keio-inquiry-logo.webp",
    alt: "慶桜学院 科学的探究プログラム HATSUGA QUEST EDUCATION（HQE）ロゴ",
    width: 320,
    height: 480,
    sourceRef: "ABDA4629-361D-45C0-81E4-737E6F7E092D_2.png",
  },
  /** 四つ葉スパイラル学習指導プログラム（系統学習×科学的探究×キャリア探究×自律学習）公式図解 */
  yotsubaSpiralDiagram: {
    src: "/images/editorial/yotsuba-spiral-v3.webp",
    alt: "慶桜学院 独自メソッド 四つ葉スパイラル学習指導プログラム公式図解（系統学習・科学的探究 HatsugaQuestEducation・キャリア探究・自律学習の4つの学びがらせん状に交差・循環する構造）",
    width: 1400,
    height: 1064,
    sourceRef: "media_1798447912977_136b6454.jpg",
  },
  /** 学びの順番（土台から四つ葉スパイラルへのステップアップ）イラスト */
  learningOrderStep: {
    src: "/images/editorial/learning-order-step.webp",
    alt: "まずは系統学習の土台でテスト・内申を守り、慣れたら四つ葉スパイラル（科学的探究・キャリア探究・自律学習）へ無理なく広げる学びの順番イメージ",
    width: 1200,
    height: 670,
    sourceRef: "keio_gakuin_learning_order_1797901593973.jpg",
  },
} as const satisfies Record<string, ImageAssetSpec>;

/** 動画アセット一元管理（prefers-reduced-motion 時は静止画ポスターへフォールバック） */
export const VIDEO_ASSETS = {
  principalGreeting: {
    src: "/media/principal-greeting.mp4",
    poster: "/media/principal-greeting-poster.webp",
    posterAlt: "慶桜学院 塾長からのご挨拶（静止画サムネイル）",
    ariaLabel: "慶桜学院 塾長からのご挨拶動画（約44秒・音声あり）",
  },
} as const;
