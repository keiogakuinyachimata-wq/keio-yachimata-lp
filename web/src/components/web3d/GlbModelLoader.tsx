"use client";

import {
  Component,
  Suspense,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { useFrame } from "@react-three/fiber";
import { Center, useAnimations, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { HERO_SCENE_CONFIG } from "@/config/sceneConfig";

interface GlbModelProps {
  url: string;
  scrollProgress: number;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

function LoadedGlbModel({ url, scrollProgress, pointerRef }: GlbModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  // ローカルにセルフホストした /draco/ デコーダのみを使用（外部 CDN 通信なし）
  const { scene, animations } = useGLTF(
    url,
    HERO_SCENE_CONFIG.dracoDecoderPath
  );
  const { actions, names } = useAnimations(animations, groupRef);

  // Blender で設定されたアニメーションクリップがあれば自動でループ再生
  useEffect(() => {
    names.forEach((name) => {
      const action = actions[name];
      if (action) {
        action.reset().fadeIn(0.35).play();
      }
    });
    return () => {
      names.forEach((name) => {
        actions[name]?.fadeOut(0.2);
      });
    };
  }, [actions, names]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const clampedDelta = Math.min(delta, 0.05);

    const targetRotY =
      Math.sin(t * HERO_SCENE_CONFIG.autoRotateSpeed) * 0.25 +
      pointerRef.current.x * 0.35 +
      scrollProgress * 0.85;
    const targetRotX =
      Math.cos(t * 0.2) * 0.1 -
      pointerRef.current.y * 0.2 +
      scrollProgress * 0.3;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      clampedDelta * 3.5
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      clampedDelta * 3.5
    );
  });

  return (
    <group
      ref={groupRef}
      position={HERO_SCENE_CONFIG.modelPosition}
      scale={HERO_SCENE_CONFIG.modelScale}
    >
      <Center>
        <primitive object={scene} />
      </Center>
    </group>
  );
}

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class GlbErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface SafeGlbSceneProps {
  url: string;
  scrollProgress: number;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  fallback: ReactNode;
}

/**
 * Blender .glb モデルを安全に読み込むラッパー。
 * 読み込み中およびエラー時は自動的に fallback（内蔵 3D スパイラル）へ切り替える。
 */
export function SafeGlbScene({
  url,
  scrollProgress,
  pointerRef,
  fallback,
}: SafeGlbSceneProps) {
  return (
    <GlbErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <LoadedGlbModel
          url={url}
          scrollProgress={scrollProgress}
          pointerRef={pointerRef}
        />
      </Suspense>
    </GlbErrorBoundary>
  );
}
