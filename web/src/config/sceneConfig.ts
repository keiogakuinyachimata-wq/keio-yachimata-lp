/**
 * 慶桜学院HP Web3D シーン設定
 *
 * Blender で作成した最適化済み .glb モデルを /web/public/models/ に配置したあと、
 * heroModelUrl にパス（例: "/models/keio-hero.glb"）を指定するだけで
 * ヒーローの 3D シーンを実モデルへ切り替えられます。
 */
export interface HeroSceneConfig {
  /** Blender 書き出し .glb のパス（null の場合は内蔵の四つ葉スパイラル 3D を表示） */
  heroModelUrl: string | null;
  /** WebGL 非対応・動き軽減時に表示する静止画パス（null の場合は内蔵 SVG を表示） */
  fallbackImageUrl: string | null;
  /** セルフホストされた Draco デコーダのディレクトリ（外部 CDN は使用しない） */
  dracoDecoderPath: string;
  /** モデルの表示スケール */
  modelScale: number;
  /** モデルの基準位置 [x, y, z] */
  modelPosition: [number, number, number];
  /** 自動回転のスピード係数 */
  autoRotateSpeed: number;
}

export const HERO_SCENE_CONFIG: HeroSceneConfig = {
  heroModelUrl: "/models/keio-hero.glb",
  fallbackImageUrl: null,
  dracoDecoderPath: "/draco/",
  modelScale: 1.0,
  modelPosition: [0.45, 0, 0],
  autoRotateSpeed: 0.25,
};
