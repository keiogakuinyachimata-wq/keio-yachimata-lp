"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useWeb3DCapability } from "./useWeb3DCapability";
import type { YotsubaLeafKey } from "./YotsubaSpiral3DCanvas";

const YotsubaSpiral3DCanvas = dynamic(
  () => import("./YotsubaSpiral3DCanvas"),
  {
    ssr: false,
    loading: () => null,
  }
);

interface LeafInfo {
  key: YotsubaLeafKey;
  label: string;
  color: string;
  tagline: string;
  detail: string;
}

const LEAF_INFO_LIST: LeafInfo[] = [
  {
    key: "systematic",
    label: "系統学習",
    color: "#3b82f6",
    tagline: "基礎学力・一般入試の土台",
    detail:
      "「自力再現の型（インプット・解き直し・学校ワーク3周）」で定期テスト・共通テスト・一般選抜の確かな得点力を築きます。",
  },
  {
    key: "scientific",
    label: "科学的探究",
    color: "#a855f7",
    tagline: "仮説検証・データ分析力",
    detail:
      "身近な「なぜ？」を実験・観察・データで検証。一般入試の思考力問題と総合型・推薦入試の双方で強い武器になります。",
  },
  {
    key: "career",
    label: "キャリア探究",
    color: "#f43f5e",
    tagline: "自己理解・総合型／推薦対応",
    detail:
      "興味関心の発見から地域課題・プレゼン実践まで伴走。志望理由書・面接に活きる「自分の言葉」を育てます。",
  },
  {
    key: "autonomous",
    label: "自律学習",
    color: "#f59e0b",
    tagline: "自ら計画し自走する力",
    detail:
      "目標設定・自学自習・振り返りのサイクルを習慣化。「言われてやる勉強」から「自ら机に向かう学び」へ導きます。",
  },
];

/**
 * WebGL非対応・prefers-reduced-motion 時の上品な静止SVGフォールバック
 */
function YotsubaFallbackSvg() {
  return (
    <svg
      className="keio-yotsuba-3d-fallback"
      viewBox="0 0 400 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="140" cy="140" r="56" stroke="#3b82f6" strokeWidth="6" strokeOpacity="0.88" />
      <circle cx="200" cy="80" r="56" stroke="#a855f7" strokeWidth="6" strokeOpacity="0.88" />
      <circle cx="260" cy="140" r="56" stroke="#f43f5e" strokeWidth="6" strokeOpacity="0.88" />
      <circle cx="200" cy="200" r="56" stroke="#f59e0b" strokeWidth="6" strokeOpacity="0.88" />
      <circle cx="200" cy="140" r="18" fill="#fef3c7" stroke="#f59e0b" strokeWidth="3" />
    </svg>
  );
}

/**
 * 四つ葉スパイラル学習カリキュラムのインタラクティブ3DCGショーケース。
 * 画面外では自動一時停止し、動き軽減設定・低スペック端末では静止SVGへ安全にフォールバックする。
 */
export function YotsubaSpiral3DStage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { shouldRender3D, ready } = useWeb3DCapability();
  const [contextLost, setContextLost] = useState(false);
  const [inView, setInView] = useState(false);
  const [activeLeaf, setActiveLeaf] = useState<YotsubaLeafKey | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const show3D = ready && shouldRender3D && !contextLost;
  const currentInfo = LEAF_INFO_LIST.find((item) => item.key === activeLeaf);

  return (
    <div ref={containerRef} className="keio-yotsuba-3d-showcase">
      <div className="keio-yotsuba-3d-stage">
        <div className="keio-yotsuba-3d-badge">
          <span className="keio-yotsuba-3d-dot" aria-hidden="true" />
          <span>INTERACTIVE 3D MODEL</span>
        </div>

        <div className="keio-yotsuba-3d-canvas-wrap" aria-hidden="true">
          {show3D ? (
            <YotsubaSpiral3DCanvas
              activeLeaf={activeLeaf}
              paused={!inView}
              onContextLost={() => setContextLost(true)}
            />
          ) : (
            <YotsubaFallbackSvg />
          )}
        </div>

        <p className="keio-yotsuba-3d-hint">
          下の4つの学びをタップすると、該当する輪が立体的にフォーカスされます
        </p>
      </div>

      <div className="keio-yotsuba-3d-controls">
        <div
          className="keio-yotsuba-3d-chips"
          role="group"
          aria-label="四つ葉スパイラルの4つの学びを切り替え"
        >
          {LEAF_INFO_LIST.map((item) => {
            const isSelected = activeLeaf === item.key;
            return (
              <button
                key={item.key}
                type="button"
                className={`keio-yotsuba-3d-chip keio-tap-feedback ${
                  isSelected ? "is-active" : ""
                }`}
                style={
                  {
                    "--leaf-color": item.color,
                  } as React.CSSProperties
                }
                aria-pressed={isSelected}
                onClick={() =>
                  setActiveLeaf((prev) => (prev === item.key ? null : item.key))
                }
              >
                <span
                  className="keio-yotsuba-3d-chip-dot"
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="keio-yotsuba-3d-readout" aria-live="polite">
          {currentInfo ? (
            <>
              <span
                className="keio-yotsuba-3d-readout-tag"
                style={{ color: currentInfo.color }}
              >
                {currentInfo.label} ｜ {currentInfo.tagline}
              </span>
              <p className="keio-yotsuba-3d-readout-text">
                {currentInfo.detail}
              </p>
            </>
          ) : (
            <>
              <span className="keio-yotsuba-3d-readout-tag">
                交差・循環する4つの学び（全体表示）
              </span>
              <p className="keio-yotsuba-3d-readout-text">
                中央の「なぜ学ぶか」を核に、系統学習・科学的探究・キャリア探究・自律学習の4つが立体的に循環し、どの受験形式にも対応できる自走力を育みます。
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
