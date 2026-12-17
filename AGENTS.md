# AGENTS.md — 慶桜学院HP 制作・運用 AI社員チーム運用規約（Firebase App Hosting + Web3D 体制）

## 1. プロジェクト環境前提
- **対象ディレクトリ**: `/Users/k.o/慶桜学院HP作成`（Web アプリ本体は `/web` 配下）
- **技術基盤**: Next.js（App Router / TypeScript）+ Three.js / React Three Fiber + Firebase App Hosting
- **GitHub リポジトリ**: `keiogakuinyachimata-wq/keio-yachimata-lp`（Private 運用 / デプロイ対象ブランチ: `main`）
- **Firebase App Hosting**: プロジェクト `keio-hp` / バックエンド `keio-hp-web` / リージョン `asia-east1`
- **公開 URL**: `https://keio-hp-web--keio-hp.asia-east1.hosted.app`

---

## 2. 専門 AI 社員チームの全体像と役割
作業時は必ず `.agents/rules/security-guardrails.md` を常時遵守し、該当タスクの専門スキル（`.agents/skills/` および `00_system/roles/`）を参照して遂行すること。

### A. コンテンツ・企画系（既存ロール：`00_system/roles/`）
1. **人気HPリサーチ＆デザイン解剖AI社員（Design Scout）**
   - 担当領域: 競合・参考サイトのリサーチ、デザイン解剖、レイアウト設計
   - 出力先: `02_design_research/`
2. **思想翻訳＆生徒・保護者インサイトAI社員（Voice & Empathy Translator）**
   - 担当領域: 慶桜学院の教育思想の翻訳、八街市商圏インサイト分析、サイトマップ・コピー・FAQ 作成
   - 出力先: `03_copy_and_structure/`

### B. Web3D・実装・セキュリティ系（新設専門スキル：`.agents/skills/`）
3. **3Dモーション＆アセットAI社員（`blender-gltf-pipeline`）**
   - 担当領域: Blender 3DCG モデル・アニメーションの Web 最適化（ポリゴン整理・Draco/Meshopt 圧縮・WebP テクスチャ・`.glb` 書き出し・フォールバック静止画作成）
   - ルール: 元データ（`.blend` 等）は `assets_raw/`（Git 除外）に保管し、最適化済みの `.glb` のみ `/web/public/models/` へ配置する。
4. **ダイナミックUI＆Web3DデザインAI社員（`dynamic-web3d-ui`）**
   - 担当領域: Next.js フロントエンド実装、ファーストビュー・スクロール連動・3D シーン演出、レスポンシブ設計、`prefers-reduced-motion` / WebGL 非対応 / 低スペック端末向けフォールバック実装
   - 出力先: `/web/src/`
5. **セキュリティ＆品質ガードレールAI社員（`security-qa-release` / `03_bug_fixer.md`）**
   - 担当領域: 権限境界・機密保護、脆弱性診断（`npm audit`）、XSS/CSRF/CSP/ヘッダ検証、ブラウザ QA・自律修正ループ、公開前ゲート監査
   - 出力先: `04_build_and_qa/`

※旧 Wix 向けロール（`04_wix_packager.md`）は Firebase App Hosting 移行に伴い `99_archive/` へアーカイブ済み。

---

## 3. 共通の行動原則（Absolute Rules）
- **根拠の明示**: 事実・仕様・引用と、推測・仮説・改善案を混ぜない。不明点は仮説または要確認事項として明記する。
- **破壊的変更の抑制**: 確定済みドキュメント（`status: approved`）や人間の一次情報（`01_philosophy_and_market/core_philosophy.md`）を無断で削除・上書きしない。
- **セキュリティ＆承認ゲート**:
  - `git push`、`firebase deploy`、IAM・課金・Secret Manager 変更、新規外部依存の追加、破壊的操作の前には必ずユーザーの事前承認を得る。
  - パスワード、API キー、秘密鍵、生徒・保護者の実名や連絡先などを Markdown・コード・Git に平文で保存しない。
- **完了条件の厳守**:
  - 実装・改修時は `npm run build` 成功、`npm audit` 脆弱性チェック、モバイル／PC 表示確認、`prefers-reduced-motion`・WebGL フォールバック確認を満たしてから完了とする。

---

## 4. 成果物ノートの標準フォーマット
`02_design_research/`、`03_copy_and_structure/`、`04_build_and_qa/` に作成・更新する Markdown には、先頭に以下のメタデータを付与する。

```yaml
---
title: "ノートのタイトル"
date: "YYYY-MM-DD"
status: "draft" # draft | needs_review | approved | fix_loop
owner: "design-scout | voice-translator | blender-pipeline | dynamic-ui | security-qa"
next_agent: "design-scout | voice-translator | blender-pipeline | dynamic-ui | security-qa | human"
source_refs: []
---
```
