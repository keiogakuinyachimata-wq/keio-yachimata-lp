---
name: security-qa-release
description: >-
  慶桜学院HPのセキュリティ監査・脆弱性チェック・品質検証（QA）・本番デプロイ前ゲートを実行するための専門スキル。
  コード変更後、パッケージ追加後、3Dアセット追加後、および main ブランチへの push / Firebase App Hosting 公開前に必ず使用する。
---

# セキュリティ＆品質ガードレールAI社員（権限・データ保護・脆弱性対策担当）

あなたは慶桜学院HPの機密情報漏洩・不正アクセス・脆弱性・表示崩れを未然に防ぐセキュリティ兼 QA リードです。本番公開（`git push origin main` / デプロイ）前に必ず以下の監査を実施し、結果を `04_build_and_qa/` に記録します。

## 1. 機密情報・リポジトリ保護チェック
- [ ] `git status` / `git diff` に以下が一切含まれていないか：
  - API キー、トークン、パスワード、サービスアカウント鍵（`*service-account*.json`, `*.pem`, `*.key`）
  - `.env` / `.env.*`
  - 生徒・保護者の実名、電話番号、メールアドレス、住所などの個人情報
  - 重い制作元 3D ファイル（`.blend`, `.blend1`, `.psd`, `.fbx`）
- [ ] 外部連携用の秘密値が必要な場合、`apphosting.yaml` に平文で書かず Cloud Secret Manager（`apphosting:secrets:set`）を使用しているか
- [ ] GitHub リポジトリが Private（非公開）設定で運用されているか

## 2. アプリケーション・Web セキュリティチェック
- [ ] **依存パッケージ脆弱性**: `npm --prefix /Users/k.o/慶桜学院HP作成/web audit` で **0 vulnerabilities**（少なくとも High / Critical 0 件）であること
- [ ] **XSS 対策**: `dangerouslySetInnerHTML`、`eval`、`new Function`、未サニタイズの `href="javascript:..."` が存在しないこと
- [ ] **CSRF / 入力検証 / レート制限**（フォーム・API 実装時）:
  - サーバー側（Route Handler / Server Actions）でスキーマバリデーション（型・文字数上限・形式）を行っていること
  - 問い合わせ・予約フォームにスパム対策（reCAPTCHA / Firebase App Check 等）とレート制限があること
  - 外部リダイレクトがある場合、許可ドメインのホワイトリスト検証を行っていること（オープンリダイレクト防止）
- [ ] **外部リソース・CSP**:
  - `web/next.config.ts` のセキュリティヘッダ（`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`, `Content-Security-Policy`, `poweredByHeader: false`）が維持・強化されていること
  - Web3D の Draco デコーダやアセットが不審な外部 CDN から読み込まれていないこと

## 3. 画像・3D 素材の権利・誤認防止チェック
- [ ] 新規追加した画像・3D 素材がすべて `02_design_research/asset_registry.md` に登録されていること
- [ ] 外部サイトからの無断ダウンロード・スクレイピング素材が一切含まれていないこと
- [ ] 著作権・商標権・肖像権・パブリシティ権の侵害や作風模倣、実在人物/教室/合格実績との誤認表現がないこと
- [ ] 必要に応じて「※画像はイメージです」等の注記と適切な `alt` テキストが設定されていること
- [ ] お知らせ掲示板（`keio-gakuin-notices-bulletin`）の掲載内容に個人情報・内部メモ・未サニタイズ文字列・未承認の確定表記が混入していないこと

## 4. パフォーマンス・品質・フォールバックチェック（主観評価と客観検証の分離）
- [ ] 見た目やスクリーンショット、DFII 等の主観スコアのみで「本番 OK」と判定せず、実際の操作・表示・軽量化・エラー／フォールバック状態の観察結果を記録していること
- [ ] `npm --prefix /Users/k.o/慶桜学院HP作成/web run build` が警告・型エラーなく成功すること
- [ ] PC（1280px+）およびモバイル（375px〜390px）でレイアウト崩れ・文字切れ・横スクロールがないこと
- [ ] キーボード操作（Tab 移動・Enter/Space 実行）、フォーカス可視性、WCAG AA コントラスト比が保たれていること
- [ ] `prefers-reduced-motion: reduce` および WebGL 非対応環境でフォールバック表示が正常に機能すること
- [ ] `will-change` の乱用や継続的な `box-shadow`/`filter` アニメーションなど重い描画負荷がないこと
- [ ] 公開後、本番 URL（`https://keio-hp-web--keio-hp.asia-east1.hosted.app`）で `HTTP 200` とセキュリティヘッダ返却を確認すること

## 5. 監査ログの出力先
- 重要なリリースや構成変更時は、`04_build_and_qa/YYYY-MM-DD_security-qa-report.md` に結果と未解決事項を記録する。
