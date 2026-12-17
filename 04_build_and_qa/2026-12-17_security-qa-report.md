---
title: "慶桜学院HP Web3D版 セキュリティ・QA監査レポート"
date: "2026-12-17"
status: "approved"
owner: "security-qa"
next_agent: "human"
source_refs:
  - ".agents/rules/security-guardrails.md"
  - ".agents/skills/security-qa-release/SKILL.md"
  - "web/next.config.ts"
  - "web/src/components/KeioLp.tsx"
  - "web/src/components/web3d/Hero3DStage.tsx"
---

# 慶桜学院HP Web3D版 セキュリティ・QA監査レポート

## 1. 対象環境・リリース情報
- **公開 URL**: `https://keio-hp-web--keio-hp.asia-east1.hosted.app`
- **Firebase プロジェクト / バックエンド**: `keio-hp` / `keio-hp-web`（`asia-east1`）
- **対象コミット**: `61d7d1d`（`main` ブランチ）
- **技術構成**: Next.js `16.5.2` / React `19` / Three.js + React Three Fiber

## 2. セキュリティ監査結果
- [x] **機密情報・個人情報チェック**: コード・Markdown・設定ファイル・Git 差分に API キー、認証鍵、`.env`、生徒・保護者の個人情報が一切含まれないことを確認。
- [x] **3D 元データ除外**: `.gitignore` に `assets_raw/`・`*.blend`・`*.psd`・`*.fbx` 等を追加済み。
- [x] **依存パッケージ脆弱性**: `npm audit` にて **`0 vulnerabilities`** を確認。
- [x] **XSS / インジェクション対策**: `dangerouslySetInnerHTML`、`eval`、未サニタイズ URL の不使用を確認。
- [x] **HTTP セキュリティヘッダ**: `web/next.config.ts` に `poweredByHeader: false`、`X-Frame-Options: DENY`、`X-Content-Type-Options: nosniff`、`Strict-Transport-Security`、`Referrer-Policy`、`Permissions-Policy`、`Content-Security-Policy`（`frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none';`）を設定し、本番レスポンスへの付与を確認。

## 3. 品質・フォールバック・本番疎通確認
- [x] **ビルド検証**: `npm run build`（TypeScript 型チェック・静的ページ生成）がエラーなく完了。
- [x] **Web3D フォールバック**: `prefers-reduced-motion: reduce`、WebGL 非対応、省データモード、低コア端末で自動的に静止 SVG ビジュアルへフォールバックする実装を確認。
- [x] **メモリリーク・負荷対策**: 画面外での `frameloop="demand"` 停止、アンマウント時の `dispose()`、`webglcontextlost` ハンドリングを実装済み。
- [x] **本番反映確認**: 本番 URL にて `HTTP/2 200` および新 UI（`keio-spiral-banner` 含む）の配信を確認。

## 4. 今後の継続確認事項（次フェーズ向け）
- GitHub リポジトリ（`keiogakuinyachimata-wq/keio-yachimata-lp`）が Private 設定であることの維持。
- 体験・相談フォーム（Firestore 等）を追加する際は、Firestore Security Rules・サーバー側入力検証・App Check / reCAPTCHA を必須導入すること。
- Blender 実モデル（`.glb`）を追加する際は、Draco デコーダを `/web/public/draco/` へセルフホストし、ファイルサイズ上限（初回 1.5MB 目安）を厳守すること。
