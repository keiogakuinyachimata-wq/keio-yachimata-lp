---
title: "慶桜学院HP 画像・動画・3D素材管理台帳"
date: "2026-12-28"
status: "approved"
owner: "compliant-image-assets"
next_agent: "human"
source_refs:
  - ".agents/rules/security-guardrails.md"
  - ".agents/skills/compliant-image-assets/SKILL.md"
  - ".agents/skills/blender-gltf-pipeline/SKILL.md"
  - "web/src/config/mediaAssets.ts"
  - "ops/approvals/media.md"
---

# 慶桜学院HP 画像・動画・3D素材管理台帳

Web サイト（`/web/public/` および `/web/src/app/icon.png`）に配置・配信するすべての画像・動画・3D 素材の出所、権利確認、最適化スペック、注記要否を一元管理する台帳です（2026-12-28 全件実測棚卸し反映）。

## 1. 現在ページ上で配信・表示中の素材

| ファイルパス | 種別 | 出所・生成方法 | 用途・配置箇所 | 容量 / 仕様（実測） | alt / 注記 | 権利・誤認確認 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `/web/src/app/icon.png` | アイコン (`.png`) | 慶桜学院 公式提供ロゴから生成 | ブラウザタブ用ファビコン | **78.7 KB** / 256×256px | ファビコン | 確認済（公式提供素材） |
| `/web/public/images/logos/keio-header-banner.webp` | 画像 (`.webp`) | 慶桜学院 公式ワイドバナーロゴを WebP 最適化（`mediaAssets.ts` 管理） | PC ヘッダー中央ロゴ帯 | **40.0 KB** / 1600×333px | `alt="理系・文系総合進学塾 慶桜学院 KEIO GAKUIN 八街校"`（公式ロゴのため注記不要） | 確認済（公式提供素材・2026-12-19 追加） |
| `/web/public/images/logos/keio-main-logo.webp` | 画像 (`.webp`) | 慶桜学院 公式プレートロゴを WebP 最適化（2026-12-19 差し替え版） | スマホヘッダーロゴ（`<picture>` 切替） | **47.6 KB** / 900×407px | `alt="理系・文系総合進学塾 慶桜学院 KEIO GAKUIN 八街校"` | 確認済（公式提供素材） |
| `/web/public/images/logos/keio-emblem-logo.webp` | 画像 (`.webp`) | 慶桜学院 公式桜紋章ロゴを WebP 最適化 | フッター・YouTube 枠・`/inquiry` ヘッダー | **44.8 KB** / 512×512px | `alt="理系・文系総合進学塾 慶桜学院 桜紋章ロゴ"` | 確認済（公式提供素材・2026-12-20 追加） |
| `/web/public/images/logos/keio-inquiry-logo.webp` | 画像 (`.webp`) | 慶桜学院 科学探究（HATSUGA QUEST EDUCATION）公式提供ロゴを WebP 最適化 | HQE アコーディオン・`/inquiry` 特設ページ | **31.4 KB** / 341×512px | `alt="慶桜学院 科学的探究プログラム HATSUGA QUEST EDUCATION（HQE）ロゴ"` | 確認済（公式提供素材） |
| `/web/public/media/principal-greeting.mp4` | 動画 (`.mp4`) | 慶桜学院 塾長ご挨拶 公式撮影・提供動画 | Hero 内「塾長からのご挨拶」縦型動画プレイヤー | **4.39 MB** / 縦型 9:16（`preload="metadata"`・自動再生なし） | `aria-label` 設定・`prefers-reduced-motion` 時はポスター静止画へフォールバック | 確認済（塾長本人提供・2026-12-19 追加） |
| `/web/public/media/principal-greeting-poster.webp` | 画像 (`.webp`) | 上記塾長ご挨拶動画から切り出した軽量 WebP ポスター | 動画の初期サムネイル／省モーション時フォールバック | **19.8 KB** / 540×960px | `alt="慶桜学院 塾長からのご挨拶（静止画サムネイル）"` | 確認済（塾長本人提供・2026-12-19 追加） |
| `/web/public/images/editorial/learning-order-step.webp` | 画像 (`.webp`) | 慶桜学院向け制作「学びの順番」図解イラストを WebP 最適化 | Immediate Relief セクション「学びの順番」図解 | **27.0 KB** / 1200×670px | `alt="まずは系統学習の土台でテスト・内申を守り…学びの順番イメージ"` | 確認済（2026-12-22 追加・抽象図解のため人物誤認なし） |
| `/web/public/images/editorial/yotsuba-spiral-v2.webp` | 画像 (`.webp`) | 慶桜学院 公式提供「四つ葉スパイラル学習指導プログラム」新図解（2026-12-28 差し替え・旧 `yotsuba-spiral.webp` 削除済）を WebP 最適化 | 四つ葉スパイラル図解・拡大モーダル・OGP 画像 | **117.0 KB** / 1400×1064px | `alt="慶桜学院 独自メソッド 四つ葉スパイラル学習指導プログラム公式図解…"` | 2026-12-28 公式提供・確認済（旧画像削除済） |
| `/web/public/images/gallery/classroom-real.webp` | 画像 (`.webp`) | 慶桜学院 八街校 実写教室写真を WebP 最適化 | 学習環境ギャラリー（実際の教室風景） | **45.4 KB** / 960×720px | `alt="慶桜学院の実際の教室風景…"`（生徒の顔写りなし） | 確認済（公式実写・2026-12-19 追加） |
| `/web/public/images/gallery/self-study-booth.webp` | 画像 (`.webp`) | 慶桜学院 八街校 実写自習ブース写真を WebP 最適化 | 学習環境ギャラリー（個別自習ブース） | **30.3 KB** / 960×720px | `alt="慶桜学院の実際の個別自習ブース…"`（生徒の顔写りなし） | 確認済（公式実写・2026-12-19 追加） |
| `/web/public/images/gallery/exterior-building.webp` | 画像 (`.webp`) | 慶桜学院 八街校 建物外観（大平商店 2F）実写写真を WebP 最適化 | アクセスセクション（教室外観） | **99.9 KB** / 960×720px | `alt="慶桜学院が入る大平商店…の建物外観"` | 確認済（公式実写・2026-12-19 追加） |
| `/web/public/images/gallery/exterior-signboard.webp` | 画像 (`.webp`) | 慶桜学院 八街校 道路沿い看板実写写真を WebP 最適化 | アクセスセクション（目印看板） | **180.2 KB** / 960×720px | `alt="道路沿いにある慶桜学院と大平のピーナツの目印看板"`（現行電話番号をキャプションで注記済） | 確認済（公式実写・2026-12-19 追加） |
| `/web/public/images/gallery/science-data-study.webp` | 画像 (`.webp`) | 学習イメージ画像を WebP 最適化 | 学習環境ギャラリー（科学的探究イメージ） | **36.1 KB** / 960×720px | `alt="科学的探究・データ分析の学習イメージ…"`・キャプションに「（イメージ）」明記 | 確認済（誤認防止注記済・2026-12-19 追加） |
| `/web/public/images/gallery/exam-daruma-study.webp` | 画像 (`.webp`) | 受験学習イメージ画像を WebP 最適化 | 学習環境ギャラリー（志望校合格演習イメージ） | **59.7 KB** / 960×720px | `alt="志望校合格に向けた英語・受験学習のイメージ…"`・キャプションに「（イメージ）」明記 | 確認済（誤認防止注記済・2026-12-19 追加） |
| `/web/public/images/gallery/daily-notebook.webp` | 画像 (`.webp`) | ノート学習イメージ画像を WebP 最適化 | 学習環境ギャラリー（毎日の学習習慣イメージ） | **38.3 KB** / 960×720px | `alt="日々のノートづくりと自走する学習習慣のイメージ"`・キャプションに「（イメージ）」明記 | 確認済（誤認防止注記済・2026-12-19 追加） |

## 2. 保管中・現在ページ未参照の素材（整理候補）

※以下は `/web/public/` に配置されているものの、現在の `/`・`/inquiry` の本番 DOM では参照されていない素材です（将来の再利用またはクリーンアップ判断対象）。

| ファイルパス | 種別 | 出所・生成方法 | 状況 | 容量 / 仕様（実測） | 権利・確認メモ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/web/public/draco/draco_decoder.*` | WASM/JS | `three` 公式パッケージ同梱物をセルフホスト | 未使用コンポーネント `web3d/` 用 | 合計約 745 KB | 確認済（Apache-2.0 / MIT・外部 CDN 不使用） |
| `/web/public/models/keio-hero.glb` | 3D (`.glb`) | Blender 5.3.0 独自生成（元データ `assets_raw/keio-hero.blend`） | 未使用コンポーネント `web3d/` 用 | **39.9 KB** / Draco 圧縮 | 確認済（完全オリジナル・抽象モチーフ） |
| `/web/public/media/c5-spiral-sunrise-poster.webp` | 画像 (`.webp`) | `MEDIA-C5C6-001` 承認済み Blender レンダリング静止画 | 未使用コンポーネント `SpiralSunriseFeature.tsx` 用 | **25.9 KB** / 1280×720px | 確認済（2026-12-19 人間承認済・`ops/approvals/media.md`） |
| `/web/public/images/logos/keio-systematic-logo.webp` | 画像 (`.webp`) | 慶桜学院 系統学習コース 公式提供ロゴ | 現在ページ未参照 | **38.7 KB** / 512×512px | 確認済（公式提供素材） |
| `/web/public/images/editorial/hero-mentoring.webp` | 画像 (`.webp`) | エディトリアル用生成イメージ（2026-12-18） | 現在ページ未参照（整理候補） | **68.8 KB** / 1024×768px | 再利用時は「※画像はイメージです」注記を設定すること |
| `/web/public/images/editorial/inquiry-presentation.webp` | 画像 (`.webp`) | エディトリアル用生成イメージ（2026-12-18） | 現在ページ未参照（整理候補） | **99.9 KB** / 1024×768px | 再利用時は「※画像はイメージです」注記を設定すること |
| `/web/public/images/editorial/note-self-reproduction.webp` | 画像 (`.webp`) | エディトリアル用生成イメージ（2026-12-18） | 現在ページ未参照（整理候補） | **61.3 KB** / 1024×768px | 再利用時は「※画像はイメージです」注記を設定すること |
| `/web/public/images/editorial/yotsuba-spiral-exam.webp` | 画像 (`.webp`) | エディトリアル用生成イメージ（2026-12-18） | 現在ページ未参照（整理候補） | **97.5 KB** / 1024×768px | 再利用時は「※画像はイメージです」注記を設定すること |
