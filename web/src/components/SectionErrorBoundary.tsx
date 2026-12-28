"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";
import { SITE_LINKS } from "@/config/siteLinks";

interface SectionErrorBoundaryProps {
  /** 障害発生時に利用者へ案内するセクション名（内部情報・スタックトレースは非表示） */
  sectionName: string;
  /** アンカー遷移先を維持するための任意ID */
  fallbackId?: string;
  children: ReactNode;
}

interface SectionErrorBoundaryState {
  hasError: boolean;
}

/**
 * 主要セクション単位のエラー境界（Error Boundary）。
 * 万が一いずれかのセクション描画で例外が発生してもページ全体の真っ白化を防ぎ、
 * 再表示ボタンと公式LINE・電話の連絡導線を安全に維持する。
 */
export class SectionErrorBoundary extends Component<
  SectionErrorBoundaryProps,
  SectionErrorBoundaryState
> {
  constructor(props: SectionErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): SectionErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _errorInfo: ErrorInfo) {
    // 本番画面にスタックトレース・内部パスを露出しない
  }

  private handleRetry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <section
          id={this.props.fallbackId}
          className="keio-lp-section keio-section-fallback"
          role="alert"
          style={{
            background: "#F2EFE9",
            border: "1px solid rgba(29, 29, 31, 0.14)",
            borderRadius: "12px",
            padding: "28px 24px",
            margin: "32px 0",
          }}
        >
          <p
            style={{
              margin: "0 0 8px",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: "#16306E",
            }}
          >
            NOTICE｜表示の復旧案内
          </p>
          <h2
            style={{
              margin: "0 0 10px",
              fontSize: "18px",
              fontWeight: 700,
              color: "#1D1D1F",
            }}
          >
            「{this.props.sectionName}」の読み込みに一時的な不具合が発生しました
          </h2>
          <p
            style={{
              margin: "0 0 18px",
              fontSize: "14.5px",
              lineHeight: 1.8,
              color: "#515154",
            }}
          >
            下のボタンから再表示をお試しください。改善しない場合は、お電話または公式LINEより直接ご案内いたします。
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <button
              type="button"
              onClick={this.handleRetry}
              className="keio-lp-btn keio-lp-btn--primary"
            >
              このセクションを再表示する
            </button>
            <a
              href={SITE_LINKS.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="keio-lp-btn keio-lp-btn--outline"
            >
              公式LINEで相談する ↗
            </a>
            <a
              href={SITE_LINKS.phoneHref}
              className="keio-lp-btn keio-lp-btn--outline"
            >
              お電話（{SITE_LINKS.phoneDisplay}）
            </a>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}
