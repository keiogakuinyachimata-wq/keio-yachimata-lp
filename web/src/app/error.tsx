"use client";

import Link from "next/link";
import { SITE_LINKS } from "@/config/siteLinks";

/**
 * 予期しない例外時の安全なカスタムエラー画面。
 * - セキュリティ原則に従い、スタックトレース・内部パス・例外詳細は画面へ一切表示しない。
 * - 訪問者が迷わず再読み込み・トップ復帰・相談窓口へ進める導線のみ提供する。
 */
export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#faf9f6",
        color: "#1d1d1f",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "48px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "560px",
          width: "100%",
          backgroundColor: "#f2efe9",
          border: "1px solid rgba(29, 29, 31, 0.12)",
          borderRadius: "14px",
          padding: "36px 28px",
        }}
      >
        <p
          style={{
            margin: "0 0 8px",
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.14em",
            color: "#16306e",
          }}
        >
          TEMPORARY ERROR
        </p>
        <h1
          style={{
            margin: "0 0 14px",
            fontSize: "24px",
            lineHeight: 1.45,
            color: "#1d1d1f",
          }}
        >
          ページの表示に一時的な問題が発生しました
        </h1>
        <p
          style={{
            margin: "0 0 24px",
            fontSize: "15px",
            lineHeight: 1.85,
            color: "#515154",
          }}
        >
          ご不便をおかけしております。しばらく経ってから再読み込みをお試しいただくか、トップページ・公式LINE・お電話よりお問い合わせください。
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          <button
            type="button"
            onClick={() => reset()}
            className="keio-lp-btn keio-lp-btn--primary"
          >
            ページを再読み込みする
          </button>
          <Link href="/" className="keio-lp-btn keio-lp-btn--outline">
            トップページへ戻る
          </Link>
        </div>

        <p
          style={{
            margin: "24px 0 0",
            paddingTop: "16px",
            borderTop: "1px solid rgba(29, 29, 31, 0.12)",
            fontSize: "13.5px",
            lineHeight: 1.8,
            color: "#515154",
          }}
        >
          お急ぎのお問い合わせ：
          <a
            href={SITE_LINKS.phoneHref}
            style={{ color: "#16306e", fontWeight: 700, marginLeft: "4px" }}
          >
            {SITE_LINKS.phoneDisplay}
          </a>
          {" ／ "}
          <a
            href={SITE_LINKS.lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#16306e", fontWeight: 700 }}
          >
            公式LINE ↗
          </a>
        </p>
      </div>
    </main>
  );
}
