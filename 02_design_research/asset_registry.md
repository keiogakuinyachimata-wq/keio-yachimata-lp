---
title: "慶桜学院HP 画像・3D素材管理台帳"
date: "2026-12-17"
status: "approved"
owner: "compliant-image-assets"
next_agent: "human"
source_refs:
  - ".agents/rules/security-guardrails.md"
  - ".agents/skills/compliant-image-assets/SKILL.md"
  - ".agents/skills/blender-gltf-pipeline/SKILL.md"
---

# 慶桜学院HP 画像・3D素材管理台帳

Web サイト（`/web/public/`）に配置・配信するすべての画像・3D 素材の出所、権利確認、最適化スペック、注記要否を一元管理する台帳です。

| ファイルパス | 種別 | 出所・生成方法 | 用途・配置箇所 | 容量 / 仕様 | alt / 注記 | 権利・誤認確認 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `/web/public/draco/draco_decoder.*` | WASM/JS | `three` 公式パッケージ同梱物をセルフホスト | `.glb` Draco 展開用（外部 CDN 不使用） | 合計約 745 KB | 非表示（内部ローダー） | 2026-12-17 確認済（Apache-2.0 / MIT） |
| `/web/public/models/keio-hero.glb` | 3D (`.glb`) | Blender 5.3.0 + `00_system/scripts/blender_generate_keio_hero.py` による完全オリジナル生成（元ファイル: `assets_raw/keio-hero.blend`） | ヒーローセクション背景「八の字スパイラル」3D シーン | **39.9 KB** / Draco 圧縮（Lv.6） / 6メッシュ・約8,500 tris・120fループアニメーション | 装飾 3D（`aria-hidden="true"`）・抽象モチーフのため誤認リスクなし | 2026-12-17 確認済（完全オリジナル・権利侵害なし） |
| `/web/public/images/logos/keio-main-logo.webp` | 画像 (`.webp`) | 慶桜学院 公式提供ロゴを WebP 最適化 | ヘッダーブランドロゴ・フッターロゴ | **42.0 KB** / 512×512px | `alt="理系・文系総合進学塾 慶桜学院 ロゴ"`（公式ロゴのため注記不要） | 2026-12-17 確認済（公式提供素材） |
| `/web/src/app/icon.png` | アイコン (`.png`) | 慶桜学院 公式提供ロゴから生成 | ブラウザタブ用ファビコン | **75.3 KB** / 256×256px | ファビコン | 2026-12-17 確認済（公式提供素材） |
| `/web/public/images/logos/keio-systematic-logo.webp` | 画像 (`.webp`) | 慶桜学院 系統学習コース 公式提供ロゴを WebP 最適化 | 八の字スパイラル PILLAR 01（系統学習コース） | **37.8 KB** / 512×512px | `alt="慶桜学院 系統学習コース ロゴ"`（公式ロゴのため注記不要） | 2026-12-17 確認済（公式提供素材） |
| `/web/public/images/logos/keio-inquiry-logo.webp` | 画像 (`.webp`) | 慶桜学院 科学探究・キャリア探究（HATSUGA QUEST EDUCATION）公式提供ロゴを WebP 最適化 | 八の字スパイラル PILLAR 02（科学探究・キャリア探究） | **30.6 KB** / 341×512px | `alt="慶桜学院 科学探究・キャリア探究 HATSUGA QUEST EDUCATION ロゴ"`（公式ロゴのため注記不要） | 2026-12-17 確認済（公式提供素材） |
