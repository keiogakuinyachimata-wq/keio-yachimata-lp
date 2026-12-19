"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type YotsubaLeafKey = "systematic" | "scientific" | "career" | "autonomous";

interface LeafSpec {
  key: YotsubaLeafKey;
  /** 葉の向き角度（ラジアン）: 左=π, 上=π/2, 右=0, 下=-π/2 */
  angle: number;
  color: string;
  emissive: string;
  orbColor: string;
  phaseOffset: number;
}

const LEAF_SPECS: LeafSpec[] = [
  {
    key: "systematic",
    angle: Math.PI, // 左：系統学習
    color: "#3b82f6",
    emissive: "#2563eb",
    orbColor: "#93c5fd",
    phaseOffset: 0,
  },
  {
    key: "scientific",
    angle: Math.PI / 2, // 上：科学的探究
    color: "#a855f7",
    emissive: "#7c3aed",
    orbColor: "#d8b4fe",
    phaseOffset: 0.25,
  },
  {
    key: "career",
    angle: 0, // 右：キャリア探究
    color: "#f43f5e",
    emissive: "#e11d48",
    orbColor: "#fda4af",
    phaseOffset: 0.5,
  },
  {
    key: "autonomous",
    angle: -Math.PI / 2, // 下：自律学習
    color: "#f59e0b",
    emissive: "#d97706",
    orbColor: "#fde68a",
    phaseOffset: 0.75,
  },
];

interface SceneProps {
  activeLeaf: YotsubaLeafKey | null;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

/**
 * 慶桜学院独自メソッド「四つ葉スパイラル」を立体化した3DCGシーン。
 * 4つの学び（系統・科学・キャリア・自律）のリングが中央の核で交差・循環する。
 */
function YotsubaSpiralScene({ activeLeaf, pointerRef }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const orbRefs = useRef<(THREE.Mesh | null)[]>([]);

  // 四つ葉の各ループ曲線・チューブジオメトリ・粒子を生成
  const { leaves, particleGeo } = useMemo(() => {
    const builtLeaves = LEAF_SPECS.map((spec) => {
      const pts: THREE.Vector3[] = [];
      const steps = 96;
      const cosA = Math.cos(spec.angle);
      const sinA = Math.sin(spec.angle);

      // 涙型（四つ葉の1枚）のループを原点から外側へ描き、Z軸に螺旋的なうねりを加える
      for (let i = 0; i <= steps; i++) {
        const u = (i / steps) * Math.PI * 2;
        // 葉のローカル座標：原点から +X 方向へ伸びて戻るループ
        const localX = (1 - Math.cos(u)) * 0.96;
        const localY = Math.sin(u) * (0.58 + 0.22 * (1 - Math.cos(u)) * 0.5);
        const localZ = Math.sin(u * 2) * 0.22;

        // 葉の配置角度へ回転
        const x = localX * cosA - localY * sinA;
        const y = localX * sinA + localY * cosA;
        const z = localZ;
        pts.push(new THREE.Vector3(x, y, z));
      }

      const curve = new THREE.CatmullRomCurve3(pts, true);
      const mainGeo = new THREE.TubeGeometry(curve, 110, 0.068, 16, true);
      const subGeo = new THREE.TubeGeometry(curve, 96, 0.022, 10, true);

      return {
        spec,
        curve,
        mainGeo,
        subGeo,
      };
    });

    // 周囲に静かに漂う知性の粒子（決定論的配置）
    const count = 110;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = (i / count) * Math.PI * 2 * 6;
      const radius = 1.7 + ((i * 41) % 100) / 48;
      positions[i * 3] = Math.cos(theta) * radius;
      positions[i * 3 + 1] = Math.sin(theta) * radius * 0.85;
      positions[i * 3 + 2] = (((i * 67) % 100) / 100 - 0.5) * 2.2;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    return { leaves: builtLeaves, particleGeo: pGeo };
  }, []);

  // アンマウント時の WebGL リソース解放
  useEffect(() => {
    return () => {
      leaves.forEach((leaf) => {
        leaf.mainGeo.dispose();
        leaf.subGeo.dispose();
      });
      particleGeo.dispose();
    };
  }, [leaves, particleGeo]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    if (groupRef.current) {
      // アクティブな葉に応じて視点をわずかに傾けて立体感を演出
      const focusBiasX =
        activeLeaf === "scientific" ? 0.22 : activeLeaf === "autonomous" ? -0.22 : 0;
      const focusBiasY =
        activeLeaf === "systematic" ? 0.26 : activeLeaf === "career" ? -0.26 : 0;

      const targetRotY =
        Math.sin(t * 0.35) * 0.28 + pointerRef.current.x * 0.34 + focusBiasY;
      const targetRotX =
        Math.cos(t * 0.26) * 0.16 - pointerRef.current.y * 0.22 + focusBiasX;

      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        dt * 3.2
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        dt * 3.2
      );
      groupRef.current.rotation.z = Math.sin(t * 0.18) * 0.08;
      groupRef.current.position.y = Math.sin(t * 0.8) * 0.06;
    }

    // 中央の核（「なぜ学ぶか」のクリスタル）
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.55;
      coreRef.current.rotation.x = t * 0.35;
      const pulse = 1 + Math.sin(t * 1.8) * 0.06;
      coreRef.current.scale.setScalar(pulse);
    }

    if (haloRef.current) {
      haloRef.current.rotation.z = -t * 0.28;
      haloRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.4) * 0.15;
    }

    // 4つの光オーブが各葉の軌道を循環
    leaves.forEach((leaf, idx) => {
      const orb = orbRefs.current[idx];
      if (!orb) return;
      const speed = activeLeaf === leaf.spec.key ? 0.2 : 0.12;
      const u = (t * speed + leaf.spec.phaseOffset) % 1;
      orb.position.copy(leaf.curve.getPointAt(u));
    });

    if (particlesRef.current) {
      particlesRef.current.rotation.z = t * 0.035;
      particlesRef.current.rotation.y = Math.sin(t * 0.12) * 0.15;
    }
  });

  return (
    <>
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 5, 5]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-3, 2, 3]} intensity={1.2} color="#60a5fa" />
      <pointLight position={[3, -2, 3]} intensity={1.1} color="#fbbf24" />
      <pointLight position={[0, 0, 2.5]} intensity={0.9} color="#f43f5e" />

      <group ref={groupRef} scale={0.92}>
        {/* 4枚の立体ループ（四つ葉スパイラル） */}
        {leaves.map((leaf, idx) => {
          const isFocused = activeLeaf === null || activeLeaf === leaf.spec.key;
          const isSelected = activeLeaf === leaf.spec.key;

          return (
            <group key={leaf.spec.key} scale={isSelected ? 1.07 : 1}>
              <mesh geometry={leaf.mainGeo}>
                <meshStandardMaterial
                  color={leaf.spec.color}
                  emissive={leaf.spec.emissive}
                  emissiveIntensity={isSelected ? 0.95 : isFocused ? 0.45 : 0.14}
                  roughness={0.22}
                  metalness={0.62}
                  transparent
                  opacity={isFocused ? 0.95 : 0.34}
                />
              </mesh>
              <mesh geometry={leaf.subGeo} position={[0, 0, 0.09]}>
                <meshStandardMaterial
                  color={leaf.spec.orbColor}
                  emissive={leaf.spec.orbColor}
                  emissiveIntensity={isSelected ? 0.8 : 0.35}
                  roughness={0.18}
                  metalness={0.4}
                  transparent
                  opacity={isFocused ? 0.78 : 0.2}
                />
              </mesh>
              {/* 軌道上を巡る光オーブ */}
              <mesh
                ref={(el) => {
                  orbRefs.current[idx] = el;
                }}
              >
                <sphereGeometry args={[isSelected ? 0.12 : 0.088, 20, 20]} />
                <meshStandardMaterial
                  color={leaf.spec.orbColor}
                  emissive={leaf.spec.orbColor}
                  emissiveIntensity={isSelected ? 1.5 : 1.05}
                  roughness={0.12}
                />
              </mesh>
            </group>
          );
        })}

        {/* 中央の核（4つの学びが交差する「なぜ学ぶか」のコア） */}
        <mesh ref={coreRef}>
          <octahedronGeometry args={[0.26, 0]} />
          <meshStandardMaterial
            color="#fef3c7"
            emissive="#f59e0b"
            emissiveIntensity={0.85}
            roughness={0.15}
            metalness={0.75}
          />
        </mesh>

        {/* コアを包むゴールドの細リング */}
        <mesh ref={haloRef}>
          <torusGeometry args={[0.42, 0.016, 12, 64]} />
          <meshStandardMaterial
            color="#fde68a"
            emissive="#f59e0b"
            emissiveIntensity={0.6}
            roughness={0.2}
            metalness={0.85}
          />
        </mesh>
      </group>

      {/* 背景の知性パーティクル */}
      <points ref={particlesRef} geometry={particleGeo}>
        <pointsMaterial
          color="#e2e8f0"
          size={0.036}
          transparent
          opacity={0.58}
          sizeAttenuation
        />
      </points>
    </>
  );
}

interface YotsubaSpiral3DCanvasProps {
  activeLeaf: YotsubaLeafKey | null;
  paused: boolean;
  onContextLost: () => void;
}

export default function YotsubaSpiral3DCanvas({
  activeLeaf,
  paused,
  onContextLost,
}: YotsubaSpiral3DCanvasProps) {
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.1], fov: 44 }}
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
      <YotsubaSpiralScene activeLeaf={activeLeaf} pointerRef={pointerRef} />
    </Canvas>
  );
}
