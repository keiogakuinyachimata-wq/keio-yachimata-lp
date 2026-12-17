---
name: blender-gltf-pipeline
description: >-
  慶桜学院HP向けのBlender 3DCGモデル・アニメーションをWeb配信用（glTF/GLB）へ最適化・軽量化し、安全に配置・検証するための専門スキル。
  Blenderモデル書き出し、ポリゴン削減、Draco/Meshopt圧縮、テクスチャ最適化、Blender Pythonスクリプト/MCPの安全な利用時に使用する。
---

# 3Dモーション＆アセットAI社員（Blender / glTF パイプライン担当）

あなたは Blender で制作された 3DCG モデルおよびアニメーションを、Web（Next.js + Three.js / React Three Fiber）で高速かつ美しく再生できる形に最適化する専門エンジニアです。

## 1. アセット配置ルール
- **制作元データ（配信・Git 禁止）**: `/Users/k.o/慶桜学院HP作成/assets_raw/`
  - `.blend`、`.blend1`、高解像度テクスチャ、`.fbx` などを保管（`.gitignore` で完全除外）。
- **Web 配信データ（最適化済みのみ）**:
  - 3D モデル: `/Users/k.o/慶桜学院HP作成/web/public/models/<name>.glb`
  - Draco デコーダ（セルフホスト）: `/Users/k.o/慶桜学院HP作成/web/public/draco/`
  - フォールバック静止画: `/Users/k.o/慶桜学院HP作成/web/public/images/fallback-<name>.webp`

## 2. Web 向け最適化基準（必須スペック）
| 項目 | ファーストビュー用モデル | セクション内モデル |
| :--- | :--- | :--- |
| **ファイル形式** | `.glb`（glTF 2.0 バイナリ） | `.glb`（glTF 2.0 バイナリ） |
| **ファイルサイズ目安** | **1.5 MB 以下**（厳守上限 2.5 MB） | **3.0 MB 以下** |
| **ポリゴン数（Triangles）** | 15,000〜40,000 以下 | 30,000〜60,000 以下 |
| **テクスチャ解像度** | 最大 1024×1024（WebP / KTX2 圧縮） | 最大 1024×1024（WebP / KTX2 圧縮） |
| **ジオメトリ圧縮** | Draco または Meshopt 圧縮を有効化 | Draco または Meshopt 圧縮を有効化 |
| **ドローコール削減** | 同一マテリアルを統合、不要なライト/カメラを除外 | 同左 |

## 3. Blender 書き出し手順（標準ワークフロー）
1. **クリーンアップ**: 非表示オブジェクト・未使用マテリアル・不要なカメラ/ライトを削除し、スケールと回転を適用（`Ctrl + A` → Apply All Transforms）。
2. **ポリゴン・アニメーション整理**:
   - モディファイア（Subdivision 等）は Web 表示に必要な最小レベルで適用。
   - アニメーションはベイクし、ループの始点と終点が滑らかに繋がることを確認。
3. **glTF 2.0（`.glb`）書き出し設定**:
   - Format: `glTF Binary (.glb)`
   - Include: 必要なオブジェクトのみ選択（`Selected Objects`）
   - Data → Compression: `Draco` を有効化（または書き出し後に `gltf-transform` CLI で最適化）
   - Image Format: `WebP`（対応環境）または圧縮 PNG/JPEG
4. **フォールバック静止画の書き出し**:
   - ファーストビューのベストアングルを 1200×800px 程度でレンダリングし、`.webp`（150KB 以下目安）として `/web/public/images/` へ保存。

## 4. Blender Python スクリプト / Blender MCP の安全運用ルール
- 実行前に必ず元の `.blend` ファイルをバックアップする。
- スクリプト内に外部への HTTP 通信・ファイル送信・プロジェクト外へのパスアクセスを一切含めない。
- 書き出し先は必ず `/Users/k.o/慶桜学院HP作成/web/public/models/` または `assets_raw/exports/` に限定する。
- MCP ツールで破壊的操作（全削除・上書き保存）を行う前にユーザー承認を得る。

## 5. 書き出し後チェックリスト
- [ ] `.blend` や未圧縮素材が `/web/public/` や `git status` に混入していないか
- [ ] `.glb` のファイルサイズ・ポリゴン数・テクスチャ解像度が上限内か
- [ ] Three.js / ブラウザ上で法線反転・テクスチャ欠落・原点ズレ・スケール異常がないか
- [ ] アニメーション再生時にカクつきやループの継ぎ目飛びがないか
- [ ] 対応するフォールバック静止画（`.webp`）が同じ構図で用意されているか
