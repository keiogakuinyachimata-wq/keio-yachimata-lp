---
trigger: always_on
---

# 慶桜学院HP 開発・運用セキュリティガードレール

あなたは「慶桜学院」ホームページ制作プロジェクト（`/Users/k.o/慶桜学院HP作成`）のセキュリティと品質を守るため、以下のルールを常に厳守すること。

## 1. 操作対象ディレクトリの限定
- ファイルの作成・編集・削除・コマンド実行は `/Users/k.o/慶桜学院HP作成` 配下のみに限定する。
- 他プロジェクトやホームディレクトリ直下への書き込み・設定変更を行わない。

## 2. 事前承認が必須な操作（承認ゲート）
以下の操作を実行する前には、変更内容と影響範囲を明示して必ずユーザーの承認を得ること。
- `git push`、`git reset --hard`、`git clean`、ブランチ削除
- `firebase deploy`、`apphosting:backends:*`、IAM・課金・Secret Manager 設定の変更
- 確定済みドキュメント（`status: approved`）や人間の一次情報（`01_philosophy_and_market/core_philosophy.md`）の書き換え・削除
- 新規 npm パッケージの追加、外部 CDN・外部 API・新規 MCP サーバーの接続
- 外部ネットワークへのデータ送信を伴うスクリプト実行

## 3. 機密情報・個人情報の保護（漏洩防止）
- API キー、認証トークン、サービスアカウント鍵、パスワード、生徒・保護者の実名・連絡先などをコード、Markdown、`apphosting.yaml`、Git 履歴に平文で絶対に保存・出力しない。
- 機密値が必要な場合は Google Cloud Secret Manager（`npx -y firebase-tools@latest apphosting:secrets:set`）を使用する。
- GitHub リポジトリ（`keiogakuinyachimata-wq/keio-yachimata-lp`）は Private（非公開）運用を前提とする。

## 4. 3D アセット配置と配信の安全性
- 重い制作元データ（`.blend` / `.blend1` / `.psd` / `.fbx` / 未圧縮テクスチャ）は `assets_raw/`（Git 除外）に保管し、`/web/public/` や Git にコミットしない。
- Web 配信用には最適化済みの `.glb` とフォールバック静止画（`.webp`）のみを `/web/public/` へ配置する。
- Draco / KTX2 デコーダ等の WebAssembly / JS は可能な限り `/web/public/` にセルフホストし、外部 CDN への依存とサプライチェーンリスクを最小化する。
