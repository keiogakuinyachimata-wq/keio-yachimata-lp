"use client";

import { useEffect, useState } from "react";

export interface Web3DCapability {
  /** Web3D キャンバスを描画してよいか */
  shouldRender3D: boolean;
  /** OS の「視差効果を減らす / 動きを減らす」設定が有効か */
  reducedMotion: boolean;
  /** 判定完了フラグ（SSR とのハイドレーション不一致を防止） */
  ready: boolean;
}

interface NavigatorConnection {
  saveData?: boolean;
}

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: true });
    if (!gl) return false;
    // チェック用コンテキストを即座に解放してリソースリークを防止
    const ext = gl.getExtension("WEBGL_lose_context");
    ext?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function useWeb3DCapability(): Web3DCapability {
  const [state, setState] = useState<Web3DCapability>({
    shouldRender3D: false,
    reducedMotion: false,
    ready: false,
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const evaluate = () => {
      const reducedMotion = mediaQuery.matches;
      const connection = (
        navigator as Navigator & { connection?: NavigatorConnection }
      ).connection;
      const saveData = Boolean(connection?.saveData);
      const lowCoreDevice =
        typeof navigator.hardwareConcurrency === "number" &&
        navigator.hardwareConcurrency <= 2;
      const webglAvailable = !reducedMotion && !saveData && !lowCoreDevice
        ? detectWebGLSupport()
        : false;

      setState({
        shouldRender3D: webglAvailable,
        reducedMotion,
        ready: true,
      });
    };

    evaluate();
    mediaQuery.addEventListener("change", evaluate);
    return () => mediaQuery.removeEventListener("change", evaluate);
  }, []);

  return state;
}
