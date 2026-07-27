"use client";

import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Edges, Sparkles, Trail } from "@react-three/drei";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";

// The scene itself sits in a dark ink-toned panel, so outlines/structural
// lines need to be light (paper cream) rather than the site's usual ink-on-paper.
const OUTLINE = "#f2ead9";

// The glowing "idea core" everything orbits.
function Core() {
  const mesh = useRef<THREE.Mesh>(null);
  const light = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const pulse = 1 + Math.sin(t * 1.4) * 0.06;
    if (mesh.current) {
      mesh.current.scale.setScalar(pulse);
      mesh.current.rotation.y = t * 0.15;
    }
    if (light.current) light.current.intensity = 1.4 + Math.sin(t * 1.4) * 0.3;
  });

  return (
    <group>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[0.55, 1]} />
        <meshStandardMaterial
          color="#f2ead9"
          emissive="#ffd76b"
          emissiveIntensity={1.1}
          roughness={0.4}
          metalness={0.1}
        />
      </mesh>
      <pointLight ref={light} color="#ffd76b" intensity={1.4} distance={5} decay={2} />

      {/* static orbit rings for structure */}
      <mesh rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[1.3, 0.008, 8, 64]} />
        <meshBasicMaterial color={OUTLINE} transparent opacity={0.35} />
      </mesh>
      <mesh rotation={[Math.PI / 2.6, Math.PI / 3, 0]}>
        <torusGeometry args={[1.6, 0.008, 8, 64]} />
        <meshBasicMaterial color={OUTLINE} transparent opacity={0.25} />
      </mesh>
      <mesh rotation={[Math.PI / 6, -Math.PI / 4, 0]}>
        <torusGeometry args={[1.1, 0.008, 8, 64]} />
        <meshBasicMaterial color={OUTLINE} transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

// Generic orbiter: computes a tilted circular path each frame and wraps the
// icon in a glowing motion trail.
function Orbiter({
  radius,
  speed,
  phase,
  tilt,
  trailColor,
  children,
}: {
  radius: number;
  speed: number;
  phase: number;
  tilt: number;
  trailColor: string;
  children: React.ReactNode;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * speed + phase;
    const x = Math.cos(t) * radius;
    const z0 = Math.sin(t) * radius;
    const y = z0 * Math.sin(tilt);
    const z = z0 * Math.cos(tilt);
    if (ref.current) {
      ref.current.position.set(x, y, z);
      ref.current.rotation.y = t + Math.PI / 2;
    }
  });

  return (
    <Trail width={2.5} length={6} decay={1.2} color={trailColor} attenuation={(w) => w}>
      <group ref={ref}>{children}</group>
    </Trail>
  );
}

function BookIcon() {
  return (
    <group scale={0.4} rotation={[0.1, 0, 0.05]}>
      <mesh position={[0, -0.06, 0]} rotation={[0, 0.1, 0]}>
        <boxGeometry args={[0.7, 0.14, 0.5]} />
        <meshStandardMaterial color="#c1401f" flatShading roughness={1} />
        <Edges color={OUTLINE} />
      </mesh>
      <mesh position={[0.02, 0.08, 0.01]} rotation={[0, -0.12, 0]}>
        <boxGeometry args={[0.66, 0.13, 0.47]} />
        <meshStandardMaterial color="#e8dec8" flatShading roughness={1} />
        <Edges color={OUTLINE} />
      </mesh>
    </group>
  );
}

function AtomIcon() {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (group.current) group.current.rotation.y = state.clock.getElapsedTime() * 1.4;
  });
  return (
    <group scale={0.4}>
      <mesh>
        <icosahedronGeometry args={[0.3, 0]} />
        <meshStandardMaterial color="#4f6b3a" flatShading roughness={1} />
        <Edges color={OUTLINE} />
      </mesh>
      <group ref={group}>
        <mesh>
          <torusGeometry args={[0.55, 0.035, 8, 28]} />
          <meshStandardMaterial color={OUTLINE} roughness={1} />
        </mesh>
        <mesh rotation={[Math.PI / 2.4, Math.PI / 4, 0]}>
          <torusGeometry args={[0.55, 0.035, 8, 28]} />
          <meshStandardMaterial color={OUTLINE} roughness={1} />
        </mesh>
      </group>
    </group>
  );
}

function Lightbulb({ sparked }: { sparked: boolean }) {
  return (
    <group scale={0.38}>
      <mesh position={[0, 0.15, 0]}>
        <sphereGeometry args={[0.42, 10, 10]} />
        <meshStandardMaterial
          color="#e8b93d"
          emissive="#e8b93d"
          emissiveIntensity={sparked ? 1.6 : 0.6}
          flatShading
          roughness={1}
        />
        <Edges color={OUTLINE} />
      </mesh>
      <mesh position={[0, -0.32, 0]}>
        <cylinderGeometry args={[0.16, 0.19, 0.3, 8]} />
        <meshStandardMaterial color="#4a4335" flatShading roughness={1} />
        <Edges color={OUTLINE} />
      </mesh>
    </group>
  );
}

// A tiny candlestick chart — for the trading habit.
function CandlestickChart() {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.6) * 0.3;
    }
  });

  const candles = [
    { x: -0.32, h: 0.42, y: 0.06, color: "#4f6b3a" },
    { x: 0, h: 0.26, y: -0.08, color: "#c1401f" },
    { x: 0.32, h: 0.55, y: 0.14, color: "#4f6b3a" },
  ];

  return (
    <group ref={group} scale={0.42}>
      {candles.map((candle, i) => (
        <group key={i} position={[candle.x, 0, 0]}>
          <mesh position={[0, candle.y, 0]}>
            <boxGeometry args={[0.16, candle.h, 0.16]} />
            <meshStandardMaterial color={candle.color} flatShading roughness={1} />
            <Edges color={OUTLINE} />
          </mesh>
          <mesh position={[0, candle.y, 0]}>
            <cylinderGeometry args={[0.02, 0.02, candle.h + 0.3, 6]} />
            <meshStandardMaterial color={OUTLINE} roughness={1} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function BulbOrbiter(props: Omit<React.ComponentProps<typeof Orbiter>, "children">) {
  const [sparked, setSparked] = useState(false);

  return (
    <Orbiter {...props}>
      <group
        onClick={(e) => {
          e.stopPropagation();
          setSparked(true);
          setTimeout(() => setSparked(false), 700);
        }}
        onPointerOver={() => (document.body.style.cursor = "pointer")}
        onPointerOut={() => (document.body.style.cursor = "default")}
      >
        <Lightbulb sparked={sparked} />
        {sparked && (
          <Sparkles count={16} scale={0.7} size={3} speed={1.4} color="#ffd76b" />
        )}
      </group>
    </Orbiter>
  );
}

function TumbleGroup({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.08;
    group.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.15) * 0.15;
  });
  return <group ref={group}>{children}</group>;
}

function PointerRig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const { viewport } = useThree();

  useFrame((state) => {
    if (!group.current) return;
    const x = (state.pointer.x * viewport.width) / 30;
    const y = (state.pointer.y * viewport.height) / 30;
    group.current.rotation.y += (x - group.current.rotation.y) * 0.04;
    group.current.rotation.x += (-y - group.current.rotation.x) * 0.04;
  });

  return <group ref={group}>{children}</group>;
}

function CameraBreath() {
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    state.camera.position.x = Math.sin(t * 0.2) * 0.15;
    state.camera.position.y = Math.sin(t * 0.15) * 0.1;
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.2, 6.5], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      className="!absolute inset-0"
    >
      <Suspense fallback={null}>
        <CameraBreath />
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 4, 4]} intensity={0.5} color="#f2ead9" />
        <directionalLight position={[-4, -2, -3]} intensity={0.3} color="#2b5b73" />

        <Sparkles count={70} scale={[6, 6, 6]} size={1.3} speed={0.25} color="#e8dec8" />

        <PointerRig>
          <TumbleGroup>
            <Core />

            <Orbiter radius={1.3} speed={0.42} phase={0} tilt={0.35} trailColor="#c1401f">
              <BookIcon />
            </Orbiter>
            <Orbiter radius={1.6} speed={0.3} phase={2.1} tilt={-0.4} trailColor="#4f6b3a">
              <AtomIcon />
            </Orbiter>
            <BulbOrbiter radius={1.05} speed={0.58} phase={4.2} tilt={0.65} trailColor="#e8b93d" />
            <Orbiter radius={1.45} speed={0.36} phase={5.5} tilt={-0.55} trailColor="#2b5b73">
              <CandlestickChart />
            </Orbiter>
          </TumbleGroup>
        </PointerRig>

        <EffectComposer>
          <Bloom luminanceThreshold={0.3} luminanceSmoothing={0.9} intensity={0.8} mipmapBlur />
          <Vignette eskil={false} offset={0.2} darkness={0.5} />
        </EffectComposer>
      </Suspense>
    </Canvas>
  );
}
