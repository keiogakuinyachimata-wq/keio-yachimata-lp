"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  delayMs?: number;
}

/**
 * スクロール連動のリビール表示。
 * prefers-reduced-motion 有効時はアニメーションなしで即時表示する。
 */
export function RevealSection({
  children,
  className = "",
  id,
  delayMs = 0,
}: RevealSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      className={`keio-reveal ${visible ? "is-visible" : ""} ${className}`}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </section>
  );
}
