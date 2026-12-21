"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { AudienceKey } from "@/data/lpData";
import { HERO_SCENE_CONFIG } from "@/config/sceneConfig";
import { SafeGlbScene } from "./GlbModelLoader";

interface SpiralSceneProps {
  audience: AudienceKey;
  scrollProgress: number;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

/**
 * 系統学習（基礎・構造）と探究学習（問い・広がり）が循環する
 * 「四つ葉スパイラル（レムニスケート螺旋）」の 3D ジオメトリ表現。
 * 将来 Blender で作成した .glb モデルを適用する場合は、
 * 本コンポーネント内のメッシュを useGLTF("/models/xxx.glb", "/draco/") に差し替えて利用する。
 */
function FigureEightSpiral({
  audience,
  scrollProgress,
  pointerRef,
}: SpiralSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const orb1Ref = useRef<THREE.Mesh>(null);
  const orb2Ref = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // 四つ葉（レムニスケート）＋奥行き螺旋の曲線生成
  const { primaryCurve, secondaryCurve, primaryGeo, secondaryGeo, particleGeo } =
    useMemo(() => {
      const buildLoopPoints = (phaseOffset: number, depthScale: number) => {
        const pts: THREE.Vector3[] = [];
        const steps = 160;
        for (let i = 0; i <= steps; i++) {
          const t = (i / steps) * Math.PI * 2 + phaseOffset;
          const denom = 1 + Math.sin(t) * Math.sin(t);
          const x = (2.65 * Math.cos(t)) / denom;
          const y = (2.65 * Math.sin(t) * Math.cos(t)) / denom;
          const z = Math.sin(t * 2) * depthScale;
          pts.push(new THREE.Vector3(x, y, z));
        }
        return new THREE.CatmullRomCurve3(pts, true);
      };

      const c1 = buildLoopPoints(0, 0.55);
      const c2 = buildLoopPoints(Math.PI / 6, -0.45);

      const g1 = new THREE.TubeGeometry(c1, 180, 0.055, 16, true);
      const g2 = new THREE.TubeGeometry(c2, 160, 0.026, 12, true);

      // 背景に漂う知性の粒子（決定論的シードで SSR/再計算でも安定）
      const count = 140;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 * 5;
        const radius = 1.6 + ((i * 37) % 100) / 36;
        positions[i * 3] = Math.cos(angle) * radius;
        positions[i * 3 + 1] = (((i * 53) % 100) / 100 - 0.5) * 3.8;
        positions[i * 3 + 2] = Math.sin(angle) * radius - 0.8;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

      return {
        primaryCurve: c1,
        secondaryCurve: c2,
        primaryGeo: g1,
        secondaryGeo: g2,
        particleGeo: pGeo,
      };
    }, []);

  // アンマウント時のメモリ解放（WebGL メモリリーク防止）
  useEffect(() => {
    return () => {
      primaryGeo.dispose();
      secondaryGeo.dispose();
      particleGeo.dispose();
    };
  }, [primaryGeo, secondaryGeo, particleGeo]);

  // 対象タブに応じたテーマカラー（生徒向け＝探究の躍動 / 保護者向け＝知性と安心）
  const colors =
    audience === "student"
      ? {
          primary: "#60a5fa",
          secondary: "#fbbf24",
          orb1: "#f59e0b",
          orb2: "#38bdf8",
        }
      : {
          primary: "#93c5fd",
          secondary: "#fcd34d",
          orb1: "#fbbf24",
          orb2: "#60a5fa",
        };

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const clampedDelta = Math.min(delta, 0.05);

    if (groupRef.current) {
      const targetRotY =
        Math.sin(t * 0.28) * 0.25 +
        pointerRef.current.x * 0.35 +
        scrollProgress * 0.85;
      const targetRotX =
        Math.cos(t * 0.22) * 0.12 -
        pointerRef.current.y * 0.22 +
        scrollProgress * 0.35;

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
      groupRef.current.position.y = Math.sin(t * 0.7) * 0.08;
    }

    // 軌道上を循環する光ノード（系統学習 ⇄ 探究学習の往還）
    if (orb1Ref.current) {
      const u1 = (t * 0.14) % 1;
      orb1Ref.current.position.copy(primaryCurve.getPointAt(u1));
    }
    if (orb2Ref.current) {
      const u2 = (t * 0.11 + 0.5) % 1;
      orb2Ref.current.position.copy(secondaryCurve.getPointAt(u2));
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.04;
    }
  });

  return (
    <>
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 5, 4]} intensity={1.35} color="#ffffff" />
      <pointLight position={[-3, -2, 2]} intensity={1.1} color="#f59e0b" />
      <pointLight position={[3, 2, -2]} intensity={0.9} color="#38bdf8" />

      <group ref={groupRef} position={[0.45, 0, 0]} scale={0.95}>
        <mesh geometry={primaryGeo}>
          <meshStandardMaterial
            color={colors.primary}
            emissive={colors.primary}
            emissiveIntensity={0.35}
            roughness={0.22}
            metalness={0.68}
          />
        </mesh>

        <mesh geometry={secondaryGeo}>
          <meshStandardMaterial
            color={colors.secondary}
            emissive={colors.secondary}
            emissiveIntensity={0.42}
            roughness={0.28}
            metalness={0.55}
            transparent
            opacity={0.85}
          />
        </mesh>

        <mesh ref={orb1Ref}>
          <sphereGeometry args={[0.13, 24, 24]} />
          <meshStandardMaterial
            color={colors.orb1}
            emissive={colors.orb1}
            emissiveIntensity={1.1}
            roughness={0.15}
          />
        </mesh>

        <mesh ref={orb2Ref}>
          <sphereGeometry args={[0.1, 24, 24]} />
          <meshStandardMaterial
            color={colors.orb2}
            emissive={colors.orb2}
            emissiveIntensity={1.0}
            roughness={0.15}
          />
        </mesh>
      </group>

      <points ref={particlesRef} geometry={particleGeo}>
        <pointsMaterial
          color="#dbeafe"
          size={0.032}
          transparent
          opacity={0.55}
          sizeAttenuation
        />
      </points>
    </>
  );
}

interface Spiral3DCanvasProps {
  audience: AudienceKey;
  scrollProgress: number;
  paused: boolean;
  onContextLost: () => void;
}

export default function Spiral3DCanvas({
  audience,
  scrollProgress,
  paused,
  onContextLost,
}: Spiral3DCanvasProps) {
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.2], fov: 44 }}
      frameloop={paused ? "demand" : "always"}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener(
          "webglcontextlost",
          (event) => {
            event.preventDefault();
            onContextLost();
          },
          false
        );
      }}
    >
      {HERO_SCENE_CONFIG.heroModelUrl ? (
        <SafeGlbScene
          url={HERO_SCENE_CONFIG.heroModelUrl}
          scrollProgress={scrollProgress}
          pointerRef={pointerRef}
          fallback={
            <FigureEightSpiral
              audience={audience}
              scrollProgress={scrollProgress}
              pointerRef={pointerRef}
            />
          }
        />
      ) : (
        <FigureEightSpiral
          audience={audience}
          scrollProgress={scrollProgress}
          pointerRef={pointerRef}
        />
      )}
    </Canvas>
  );
}
