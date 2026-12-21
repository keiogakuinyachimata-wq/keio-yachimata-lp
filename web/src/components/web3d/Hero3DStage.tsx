"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { AudienceKey } from "@/data/lpData";
import { HERO_SCENE_CONFIG } from "@/config/sceneConfig";
import { useWeb3DCapability } from "./useWeb3DCapability";

// SSR を回避し、ファーストビューのテキスト描画（LCP）を優先しつつ 3D を遅延読込
const Spiral3DCanvas = dynamic(() => import("./Spiral3DCanvas"), {
  ssr: false,
  loading: () => null,
});

interface Hero3DStageProps {
  audience: AudienceKey;
}

/**
 * WebGL 非対応・低スペック端末・prefers-reduced-motion 時の静止フォールバック。
 * 慶桜学院の象徴「四つ葉スパイラル」を軽量な SVG で表現。
 */
function SpiralFallbackVisual() {
  return (
    <svg
      className="keio-3d-fallback-svg"
      viewBox="0 0 600 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="spiralGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="spiralGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fcd34d" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      <path
        d="M300 160 C380 60, 520 60, 520 160 C520 260, 380 260, 300 160 C220 60, 80 60, 80 160 C80 260, 220 260, 300 160 Z"
        stroke="url(#spiralGrad1)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M300 160 C370 85, 495 85, 495 160 C495 235, 370 235, 300 160 C230 85, 105 85, 105 160 C105 235, 230 235, 300 160 Z"
        stroke="url(#spiralGrad2)"
        strokeWidth="2.5"
        strokeDasharray="6 8"
      />
      <circle cx="520" cy="160" r="8" fill="#fbbf24" />
      <circle cx="80" cy="160" r="7" fill="#38bdf8" />
      <circle cx="300" cy="160" r="6" fill="#ffffff" fillOpacity="0.9" />
    </svg>
  );
}

export function Hero3DStage({ audience }: Hero3DStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { shouldRender3D, ready } = useWeb3DCapability();
  const [contextLost, setContextLost] = useState(false);
  const [inView, setInView] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  // 画面外では 3D レンダリングを一時停止して端末負荷を抑制
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // スクロール進捗（0〜1）を 3D シーンへ伝達
  useEffect(() => {
    if (!shouldRender3D || contextLost) return;
    const handleScroll = () => {
      const ratio = Math.min(window.scrollY / 600, 1);
      setScrollProgress(ratio);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [shouldRender3D, contextLost]);

  const show3D = ready && shouldRender3D && !contextLost;

  return (
    <div ref={containerRef} className="keio-hero-3d-layer" aria-hidden="true">
      {show3D ? (
        <Spiral3DCanvas
          audience={audience}
          scrollProgress={scrollProgress}
          paused={!inView}
          onContextLost={() => setContextLost(true)}
        />
      ) : HERO_SCENE_CONFIG.fallbackImageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={HERO_SCENE_CONFIG.fallbackImageUrl}
          alt=""
          className="keio-3d-fallback-svg"
          loading="eager"
          decoding="async"
        />
      ) : (
        <SpiralFallbackVisual />
      )}
    </div>
  );
}
