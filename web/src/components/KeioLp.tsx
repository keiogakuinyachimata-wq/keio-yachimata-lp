"use client";

import { useRef, useState } from "react";
import { LP_DATA, type AudienceKey } from "@/data/lpData";

export function KeioLp() {
  const [audience, setAudience] = useState<AudienceKey>("student");
  const titleRef = useRef<HTMLHeadingElement>(null);
  const data = LP_DATA[audience];

  const handleSelectAudience = (nextAudience: AudienceKey) => {
    setAudience(nextAudience);
    // タブ切替後に見出しへフォーカスを移動（スクロール位置は維持）
    requestAnimationFrame(() => {
      const el = titleRef.current;
      if (!el) return;
      try {
        el.focus({ preventScroll: true });
      } catch {
        // preventScroll 未サポート環境向けフォールバック
        el.focus();
      }
    });
  };

  return (
    <main className="keio-lp-wrap">
      <div
        className="keio-lp-audience-bar"
        role="region"
        aria-label="表示対象の切り替え"
      >
        <span className="keio-lp-audience-label">
          慶桜学院（八街市エリア対応）案内ページ
        </span>
        <div className="keio-lp-tabs" role="tablist">
          <button
            id="tab-student"
            type="button"
            className="keio-lp-tab"
            role="tab"
            aria-selected={audience === "student"}
            data-audience="student"
            onClick={() => handleSelectAudience("student")}
          >
            生徒向け
          </button>
          <button
            id="tab-parent"
            type="button"
            className="keio-lp-tab"
            role="tab"
            aria-selected={audience === "parent"}
            data-audience="parent"
            onClick={() => handleSelectAudience("parent")}
          >
            保護者向け
          </button>
        </div>
      </div>

      <section className="keio-lp-hero" aria-live="polite">
        <span id="lp-badge" className="keio-lp-badge">
          {data.badge}
        </span>
        <h1
          id="lp-hero-title"
          ref={titleRef}
          className="keio-lp-hero-title"
          tabIndex={-1}
        >
          {data.heroTitle}
        </h1>
        <p id="lp-hero-sub" className="keio-lp-hero-sub">
          {data.heroSub}
        </p>
        <div className="keio-lp-cta-group">
          <a
            id="lp-cta-primary"
            className="keio-lp-btn keio-lp-btn--primary"
            href="#keio-faq"
            data-section="faq"
          >
            {data.ctaPrimary}
          </a>
          <a
            id="lp-cta-secondary"
            className="keio-lp-btn keio-lp-btn--secondary"
            href="#keio-features"
            data-section="features"
          >
            {data.ctaSecondary}
          </a>
        </div>
      </section>

      <section id="keio-features" className="keio-lp-section">
        <h2 id="lp-features-heading" className="keio-lp-section-title">
          {data.featuresHeading}
        </h2>
        <div id="lp-features-grid" className="keio-lp-grid">
          {data.features.map((item) => (
            <article key={item.title} className="keio-lp-card">
              <h3 className="keio-lp-card-title">{item.title}</h3>
              <p>{item.p1}</p>
              <p>{item.p2}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="keio-faq" className="keio-lp-section">
        <h2 id="lp-faq-heading" className="keio-lp-section-title">
          {data.faqHeading}
        </h2>
        <div id="lp-faq-list" className="keio-lp-faq-list">
          {data.faqs.map((faq) => (
            <div key={faq.q} className="keio-lp-faq-item">
              <h3 className="keio-lp-faq-q">{faq.q}</h3>
              <p className="keio-lp-faq-a">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
