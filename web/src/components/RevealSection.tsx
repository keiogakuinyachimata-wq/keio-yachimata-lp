"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  delayMs?: number;
  /** true の場合は初期描画（SSR含む）から即時表示（大型・最重要セクション向け） */
  immediate?: boolean;
}

/**
 * スクロール連動のリビール表示（フェイルセーフ強化版）。
 *
 * - threshold: 0 により、背の高い大型セクション（四つ葉スパイラル・料金表等）でも
 *   スマホ幅（375px）で 1px でも画面に入れば確実に可視化する
 * - メニュー押下（hashchange / keio:nav-jump）および 800ms 安全タイマーにより、
 *   いかなる環境でも opacity: 0 のまま真っ白になる状態を構造的に防止する
 * - prefers-reduced-motion 有効時はアニメーションなしで即時表示する
 */
export function RevealSection({
  children,
  className = "",
  id,
  delayMs = 0,
  immediate = false,
}: RevealSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) {
      setVisible(true);
      return;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) {
      setVisible(true);
      return;
    }

    // 既に画面内、または画面上部を通過済み（アンカージャンプ直後含む）なら即座に表示
    const checkInViewport = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight || 800;
      if (rect.top <= vh + 120) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (checkInViewport()) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 120) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0, rootMargin: "120px 0px 120px 0px" }
    );

    observer.observe(el);

    // メニューからのハッシュジャンプ・アンカークリック時は即座に可視化を解放
    const handleForceReveal = () => {
      setVisible(true);
      observer.disconnect();
    };
    window.addEventListener("hashchange", handleForceReveal);
    window.addEventListener("keio:nav-jump", handleForceReveal);

    // 万が一のブラウザObserver未発火に対する最終フェイルセーフ（800ms）
    const fallbackTimer = window.setTimeout(() => {
      setVisible(true);
      observer.disconnect();
    }, 800);

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", handleForceReveal);
      window.removeEventListener("keio:nav-jump", handleForceReveal);
      window.clearTimeout(fallbackTimer);
    };
  }, [immediate]);

  return (
    <section
      id={id}
      ref={ref}
      className={`keio-reveal ${visible ? "is-visible" : ""} ${className}`}
      style={!immediate && delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </section>
  );
}
