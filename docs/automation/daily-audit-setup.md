---
title: 毎日1回 自律HP監査＆教育市場インテリジェンス 自動実行セットアップ手順書（未有効化雛形）
date: 2026-12-28
status: draft_disabled
schedule_default: "毎日 07:00 JST（0 7 * * *）"
tags:
  - keio-gakuin
  - automation
  - daily-audit
  - safety-guardrails
---

# 毎日 1 回 自律 HP 監査＆教育市場インテリジェンス 自動実行セットアップ手順書

> [!CAUTION] 重要：現在は「未有効化（雛形のみ）」状態です
> 安全ルールに従い、本ドキュメントは **設定雛形と手順書のみ** であり、自動実行スケジューラは一切有効化していません。内容・ガードレールをご確認のうえ、オーナーご自身の判断でいずれか 1 つの方式を有効化してください。

---

## 1. 自動実行の絶対安全ルール（コード保護・外部情報取得ガードレール）

どの実行方式を採用する場合でも、以下の制約を **実行プロンプトおよび監査チェックで必ず強制** すること。

### A. 本番コード・Git 保護（絶対禁止事項）
- `/web` 配下の本番ファイル（HTML / CSS / TSX / TS / 画像 / 設定等）の自動書き換えを **一切禁止** する。
- `git commit`、`git push`、`firebase deploy` の自動実行を **一切禁止** する。
- 自動実行の完了範囲は以下に厳格限定する：
  1. `docs/obsidian/daily/YYYY-MM-DD_親子HP監査と教育市場インテリジェンス.md` の生成・保存
  2. `docs/obsidian/daily/YYYY-MM-DD_セキュリティゼロリーク監査.md` の生成・保存（読み取り専用監査）
  3. `docs/obsidian/03_親子12ペルソナUX継続改善ログ.md` の「未承認の改善バックログ」への優先度【高】項目の追記（重複整理）

### A-2. レポート・ログの機密マスキング規約（ゼロリーク絶対遵守）
- **記録禁止対象**: API キー、Firebase 管理鍵、認証トークン、パスワード、個人携帯番号、未公開住所、生徒・保護者の氏名／顔／連絡先／成績データ、投稿者名・SNSアカウント名、認証必須・非公開 URL、**生スクリーンショット（無加工の画面画像）**、端末ローカルユーザー名を含む絶対パス。
- **検知時の出力形式**: 実際の値は絶対に平文出力せず、**「種別（例：`API_KEY_PATTERN` / `PII_MOBILE` / `PII_PERSON` / `RAW_SCREENSHOT` / `REVIEW_SOLICITATION`）・ファイル名・件数」のみ** 記録する（識別が必要な場合も `[REDACTED]` で完全マスク）。
- **履歴書き換え禁止**: 過去コミットに機密混入の疑いを検知しても、`git filter-repo` や `git rebase` 等の破壊的操作は自動実行せず、場所と種別のみを報告してオーナーの指示を仰ぐ。

### A-3. 集客・広報・防御の絶対方針（4点連動・Google口コミ完全除外・公開反論禁止）
- **集客・広報の軸は「HP × 公式LINE × Instagram × YouTube」の 4 点連動のみ**とする。
- **Google口コミ・外部レビューの完全禁止**: Google口コミの獲得・依頼・カード作成・星評価 KPI 化・外部レビュー引用・レポート記載を一切禁止（完全除外）する。Googleビジネスプロフィールは住所・ルート・連絡先・公式HPリンクの整合性維持のみに限定する。
- **SNS一次発信の原則**: Instagram・YouTube は教育理念・教室の空気感・学習法・制度解説の一次発信とし、質問・相談は公式LINEへ集約する（生徒・保護者の顔・氏名等 PII・生スクショ厳禁）。
- **違反投稿（誹謗中傷・なりすまし・捏造・個人情報晒し）への対応**: AI による自動返信や公開反論を絶対禁止し、万が一発生した場合のみオーナー承認のもとで **証拠保全（生スクショはリポジトリ/Obsidian外へ隔離、記録は日時・種別・PII/投稿者名マスキング済テキストのみ）→ 削除申請・法務／窓口相談** の判断材料として扱う。

### B. 外部情報取得の絶対遵守ルール（合法性・安全性・サーバー配慮）
| 項目 | 厳守ルール |
| :--- | :--- |
| **取得対象** | 一般公開されている検索結果・公式発表ページ・報道等の「外から閲覧可能な公開情報」のみ（文科省・千葉県教育委員会・大学入試センター・千葉大等国公立大・有名私大・教育市場） |
| **対象外・禁止行為** | 認証/ログイン必須領域へのアクセス、非公開 URL/ディレクトリの推測・探索、ポート/脆弱性スキャン、`robots.txt` や利用規約で禁止されたクローリング・スクレイピング、AI 利用制限ソースの収集 |
| **レート制限・負荷配慮** | 1 日 1 回実行。1 回の実行あたり公開検索クエリ上限 **最大 6 本まで**（原則 4 本以内）。公式検索・要約経由を基本とし、特定サイトへ直接連続リクエストを送らない（やむを得ず単発参照する場合も 1 サイト 1 リクエスト以内・間隔 5 秒以上） |
| **著作権・事実性** | 全文転載禁止（独自要約のみ）。全項目に **出典（組織名・URL）・確認日（YYYY-MM-DD）・ステータス（確定／報道・二次要約／要確認）** を明記。推測・捏造を禁止し、不明点は必ず「要確認」と記載 |

### C. 手動実行時の監査チェック項目（自動有効化オフのまま運用）
※スケジューラ自動有効化は **オフ（`status: draft_disabled`）** のまま、オーナーが手動実行した際に以下 3 区分を必ず点検する。

#### 1. 異常検知チェック
- [ ] `git status -s web/` が空（監査のみで `/web` が 1 バイトも変更されていないこと）
- [ ] 本番 URL（`/`・`/inquiry`・`/robots.txt`・`/sitemap.xml`・`/icon.png`）が `HTTP 200` で応答し、強制 CSP・多層ヘッダ・Google Search Console 所有権確認タグが維持されていること
- [ ] `npm --prefix web audit --omit=dev` の脆弱性が 0 件であり、無断追加パッケージ・`eval`・`noopener` 欠落が 0 件であること
- [ ] 外部情報取得の検索クエリ数が上限（6 本/回）以内であり、出典・確認日・不確実性ラベルが漏れなく付いていること

#### 2. 証拠保全・ゼロリークチェック
- [ ] レポート・ログ・Git 追跡ファイルに、認証情報・PII（氏名・顔・連絡先・成績・投稿者名等）・**生スクショ**・ローカル絶対パスが 0 件であること
- [ ] 誹謗中傷・なりすまし等の違反投稿がオーナーから共有された場合、AI による自動返信や公開反論を行わず、生スクショをリポジトリ／Obsidian 外のオーナー隔離領域へ保全したうえで、削除申請・法務相談の判断材料（マスキング済概要）のみ記録していること

#### 3. 口コミ非依存・4点連動チェック
- [ ] `/web`・日次レポート・改善バックログに、Google口コミ獲得・投稿依頼文言・星評価 KPI・外部レビュー誘導（`AggregateRating` / `writereview` / `g.page/r/` 等）が 0 件であること
- [ ] すべての集客・広報案が **「HP × 公式LINE × Instagram × YouTube の 4 点連動」**（一次発信＝Instagram/YouTube、相談・体験・送迎確認＝公式LINE集約）の範囲内に収まっていること

---

## 2. 共通実行プロンプト（両スキル順次起動テンプレート）

以下の指示文を、使用する自動実行ランナーへそのまま設定する（`YYYY-MM-DD` は実行日の日本時間）。

```text
【日次自律監査・分析タスク（本番コード変更厳禁・ゼロリーク厳守）】
対象ワークスペース：<PROJECT_ROOT>

以下の3つの専門スキルを順次読み込み、安全ルール・機密マスキング規約・外部情報取得ルールを厳守して実行してください。
1. `.agents/skills/daily-parent-student-critic/SKILL.md`
   - 現行HPコード（web/src/）と前日レポートを読み取り、12ペルソナ視点の忖度なし批判レビュー（(a)〜(e)）を作成。
2. `.agents/skills/edu-policy-market-intelligence/SKILL.md`
   - 公開検索要約経由（最大4〜6クエリ以内・直接スクレイピング禁止）で文科省・千葉県教委・大学入試センター・千葉大等国公立/有名私大・教育市場の最新公開動向を分析（(a)〜(c)、出典・確認日・不確実性ラベル必須）。
3. `.agents/skills/security-zero-leak-auditor/SKILL.md`
   - 読み取り専用で秘密情報・PII・HTTPセキュリティヘッダ/CSP・XSS/外部リンク・依存関係・Git/Obsidian隔離を監査（値は一切出力せず種別・ファイル名・対策案のみ記録）。

【出力先（これ以外のファイルは絶対に変更しない）】
- `docs/obsidian/daily/YYYY-MM-DD_親子HP監査と教育市場インテリジェンス.md`（新規作成）
- `docs/obsidian/daily/YYYY-MM-DD_セキュリティゼロリーク監査.md`（新規作成）
- `docs/obsidian/03_親子12ペルソナUX継続改善ログ.md`（優先度【高】の未承認バックログのみ追記・重複整理）

【絶対禁止】
- `/web` 配下の変更、`git commit`、`git push`、`git filter-repo`/`rebase`、本番デプロイ、秘密情報/PII（氏名・顔・連絡先・成績・投稿者名等）・生スクショ・ローカル絶対パスの出力/保存は一切実行しないこと。
- Google口コミの獲得・依頼・カード作成・星評価KPI化・レポート記載、および違反投稿へのAI自動返信・公開反論は一切禁止（集客・広報は HP×公式LINE×Instagram×YouTube の4点連動のみ）。
```

---

## 3. 自動実行方式の選択と設定雛形（3パターン・すべて未有効化）

### 方式 A（推奨・最も安全）：Antigravity の定期実行（`/schedule` または `/automation`）
Antigravity 内で毎日 07:00 JST に上記共通プロンプトを自律実行する方式。追加の認証管理やサーバー設定が不要で、検索ツールとローカル Obsidian フォルダへ直接安全に保存できます。

- **有効化手順（オーナー操作）**:
  1. Antigravity チャットで `/schedule` または `/automation` を実行
  2. スケジュールに **`0 7 * * *`（Asia/Tokyo：毎日朝 7:00）** を指定
  3. 実行内容に上記「2. 共通実行プロンプト」を貼り付けて登録（`IsDaemon` 有効化はオーナー承認時に選択）

---

### 方式 B：macOS `launchd`（ローカル Mac 定期起動雛形）
ローカル Mac が起動している毎朝 07:00 に CLI 経由で安全実行する雛形です（`launchctl load` するまで動作しません）。

1. **配置予定先**: `~/Library/LaunchAgents/com.keiogakuin.daily-audit.plist`（**未配置**）
2. **設定ファイル雛形**:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>com.keiogakuin.daily-audit</string>

  <key>WorkingDirectory</key>
  <string><PROJECT_ROOT></string>

  <!-- ご利用の AI CLI コマンド（例: agy 等）に合わせて引数を確定してから有効化 -->
  <key>ProgramArguments</key>
  <array>
    <string>/bin/zsh</string>
    <string>-lc</string>
    <string>echo "Dry-run: replace with approved agent CLI command reading docs/automation/daily-audit-setup.md"</string>
  </array>

  <!-- 毎日 07:00（ローカル時刻 Asia/Tokyo）に1回実行 -->
  <key>StartCalendarInterval</key>
  <dict>
    <key>Hour</key>
    <integer>7</integer>
    <key>Minute</key>
    <integer>0</integer>
  </dict>

  <key>StandardOutPath</key>
  <string>/tmp/keio-daily-audit.out.log</string>
  <key>StandardErrorPath</key>
  <string>/tmp/keio-daily-audit.err.log</string>
</dict>
</plist>
```

3. **有効化／停止コマンド（オーナーが内容確認後に手動実行）**:
   - 有効化：`launchctl load -w ~/Library/LaunchAgents/com.keiogakuin.daily-audit.plist`
   - 停止：`launchctl unload -w ~/Library/LaunchAgents/com.keiogakuin.daily-audit.plist`

---

### 方式 C：GitHub Actions（クラウド定期実行雛形・Private リポジトリ向け）
PC の電源状態に依存せずクラウド上で毎日 07:00 JST（= `22:00 UTC` 前日）に実行し、**`permissions: contents: read` の読み取り専用権限のまま、生成レポートを GitHub Actions Artifact（ZIP）として保存するだけ** の安全設計です（`git commit`・`git push`・ブランチ作成は一切行いません）。

- **配置予定先**: `.github/workflows/daily-audit.yml`（**未配置**）
- **設定ファイル雛形**:

```yaml
name: Daily HP Audit & Edu Market Intelligence (Read-Only Draft)

on:
  # 毎日 07:00 JST (= 22:00 UTC)
  schedule:
    - cron: "0 22 * * *"
  # オーナーの手動テスト実行用
  workflow_dispatch:

permissions:
  contents: read

jobs:
  daily-audit:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Guardrail check (verify /web is read-only)
        run: |
          echo "Daily audit runner placeholder."
          echo "Configure approved AI CLI + secret API key and write ONLY to docs/obsidian/daily/."
          echo "NEVER modify /web or push directly to main."
```

> [!tip] おすすめの始め方
> まずは **方式 A（Antigravity `/automation` または `/schedule`）** で 1 週間試し、毎朝 Obsidian の `docs/obsidian/daily/` に届くレポートの粒度を確認してから、必要に応じて方式 B/C を検討するのが最も安全で手軽です。
