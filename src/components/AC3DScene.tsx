import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Html,
  OrbitControls,
  RoundedBox,
} from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { AC_PARTS, Language, PartId } from '../data/content';

interface AC3DSceneProps {
  explodeProgress: number; // 0 to 1
  isClean: boolean;
  selectedPart: PartId | null;
  onSelectPart: (part: PartId | null) => void;
  onToggleExplode: () => void;
  lang: Language;
}

const PART_BASE_OFFSETS: Record<PartId, [number, number, number]> = {
  casing: [0, 0.36, 1.45],
  filters: [0, 0.42, 0.88],
  evaporator: [0, 0.1, 0.25],
  turbine: [0, -0.22, -0.25],
  drain: [0, -0.45, -0.95],
};

const PART_HOTSPOT_LOCAL: Record<PartId, [number, number, number]> = {
  casing: [0.95, 0.15, 0.28],
  filters: [-0.85, 0.2, 0.12],
  evaporator: [0.9, 0.1, 0.15],
  turbine: [-0.95, -0.05, 0.16],
  drain: [0.85, -0.18, 0.2],
};

/**
 * Floating dust/mold spores when dirty, and fresh ice-blue airflow stream when clean.
 */
function AirParticles({ isClean, explodeProgress }: { isClean: boolean; explodeProgress: number }) {
  const dirtyCount = 65;
  const cleanCount = 85;

  const dirtyRef = useRef<THREE.InstancedMesh>(null);
  const cleanRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const dirtySeeds = useMemo(
    () =>
      Array.from({ length: dirtyCount }, () => ({
        x: (Math.random() - 0.5) * 3.2,
        y: (Math.random() - 0.5) * 1.6,
        z: (Math.random() - 0.5) * 2.2,
        speed: 0.25 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        scale: 0.014 + Math.random() * 0.018,
      })),
    []
  );

  const cleanSeeds = useMemo(
    () =>
      Array.from({ length: cleanCount }, (_, i) => ({
        x: (Math.random() - 0.5) * 2.1,
        progress: (i / cleanCount) + Math.random() * 0.1,
        speed: 0.55 + Math.random() * 0.45,
        sway: Math.random() * Math.PI * 2,
        scale: 0.012 + Math.random() * 0.014,
      })),
    []
  );

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();

    if (dirtyRef.current) {
      for (let i = 0; i < dirtyCount; i++) {
        const s = dirtySeeds[i];
        const visibleScale = isClean ? 0.0001 : s.scale * (0.65 + explodeProgress * 0.5);
        dummy.position.set(
          s.x + Math.sin(t * s.speed + s.phase) * 0.18,
          s.y + Math.cos(t * s.speed * 0.8 + s.phase) * 0.15,
          s.z + Math.sin(t * s.speed * 0.6 + s.phase) * 0.2
        );
        dummy.scale.setScalar(visibleScale);
        dummy.updateMatrix();
        dirtyRef.current.setMatrixAt(i, dummy.matrix);
      }
      dirtyRef.current.instanceMatrix.needsUpdate = true;
    }

    if (cleanRef.current) {
      for (let i = 0; i < cleanCount; i++) {
        const s = cleanSeeds[i];
        s.progress = (s.progress + delta * s.speed) % 1;
        const p = s.progress;
        const zStart = 0.28 + explodeProgress * 1.1;
        const yStart = -0.24 + explodeProgress * 0.2;
        dummy.position.set(
          s.x + Math.sin(t * 2 + s.sway) * 0.05,
          yStart - p * 0.95,
          zStart + p * 1.35
        );
        const fade = Math.sin(p * Math.PI);
        const visibleScale = isClean ? s.scale * fade : 0.0001;
        dummy.scale.setScalar(visibleScale);
        dummy.updateMatrix();
        cleanRef.current.setMatrixAt(i, dummy.matrix);
      }
      cleanRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group>
      <instancedMesh ref={dirtyRef} args={[undefined, undefined, dirtyCount]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshStandardMaterial color="#78716c" roughness={0.9} transparent opacity={0.65} />
      </instancedMesh>
      <instancedMesh ref={cleanRef} args={[undefined, undefined, cleanCount]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0ea5e9"
          emissiveIntensity={0.8}
          transparent
          opacity={0.75}
        />
      </instancedMesh>
    </group>
  );
}

/**
 * Smooth camera focus controller that animates to a selected part and yields back to user drag.
 */
function CameraRig({
  selectedPart,
  explodeProgress,
  controlsRef,
}: {
  selectedPart: PartId | null;
  explodeProgress: number;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { camera } = useThree();
  const isTransitioning = useRef(false);
  const desiredTarget = useRef(new THREE.Vector3(0, 0, 0));
  const desiredCamPos = useRef(new THREE.Vector3(2.8, 1.35, 3.85));

  useEffect(() => {
    if (selectedPart) {
      const offset = PART_BASE_OFFSETS[selectedPart];
      const tx = offset[0] * explodeProgress;
      const ty = offset[1] * explodeProgress;
      const tz = offset[2] * explodeProgress;
      desiredTarget.current.set(tx, ty, tz);
      desiredCamPos.current.set(tx + 1.55, ty + 0.72, tz + 2.35);
      isTransitioning.current = true;
    } else {
      desiredTarget.current.set(0, 0, 0);
      desiredCamPos.current.set(2.65, 1.25, 3.85);
      isTransitioning.current = true;
    }
  }, [selectedPart, explodeProgress]);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const stopTransition = () => {
      isTransitioning.current = false;
    };
    controls.addEventListener('start', stopTransition);
    return () => controls.removeEventListener('start', stopTransition);
  }, [controlsRef]);

  useFrame((_, delta) => {
    if (!isTransitioning.current || !controlsRef.current) return;
    const step = 1 - Math.exp(-5 * delta);
    camera.position.lerp(desiredCamPos.current, step);
    controlsRef.current.target.lerp(desiredTarget.current, step);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(desiredCamPos.current) < 0.03 &&
      controlsRef.current.target.distanceTo(desiredTarget.current) < 0.03
    ) {
      isTransitioning.current = false;
    }
  });

  return null;
}

function SplitACModel({
  explodeProgress,
  isClean,
  selectedPart,
  onSelectPart,
  onToggleExplode,
  lang,
}: AC3DSceneProps) {
  const [hoveredPart, setHoveredPart] = useState<PartId | null>(null);

  const casingRef = useRef<THREE.Group>(null);
  const filtersRef = useRef<THREE.Group>(null);
  const evaporatorRef = useRef<THREE.Group>(null);
  const turbineRef = useRef<THREE.Group>(null);
  const turbineRotorRef = useRef<THREE.Group>(null);
  const drainRef = useRef<THREE.Group>(null);
  const louverRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    document.body.style.cursor = hoveredPart ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hoveredPart]);

  // Aluminum radiator fins positions
  const finPositions = useMemo(() => {
    const count = 24;
    return Array.from({ length: count }, (_, i) => -1.02 + (i / (count - 1)) * 2.04);
  }, []);

  // Turbine blade angles
  const bladeAngles = useMemo(() => {
    const count = 14;
    return Array.from({ length: count }, (_, i) => (i / count) * Math.PI * 2);
  }, []);

  // Dirt spot offsets
  const filterDirtSpots = useMemo(
    () => [
      [-0.65, 0.05, 0.025],
      [-0.35, -0.04, 0.025],
      [0.32, 0.06, 0.025],
      [0.72, -0.02, 0.025],
    ] as [number, number, number][],
    []
  );

  const moldSpots = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        x: -0.9 + (i / 11) * 1.8,
        angle: i * 1.1,
      })),
    []
  );

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();

    const animateGroup = (
      ref: React.RefObject<THREE.Group | null>,
      part: PartId
    ) => {
      if (!ref.current) return;
      const base = PART_BASE_OFFSETS[part];
      const isHovered = hoveredPart === part;
      const isSelected = selectedPart === part;
      const hoverBoost = isHovered || isSelected ? 0.16 : 0;
      const breathe = isHovered ? Math.sin(t * 4) * 0.02 : 0;

      const targetX = base[0] * explodeProgress;
      const targetY = base[1] * explodeProgress + breathe;
      const targetZ = base[2] * explodeProgress + hoverBoost;

      ref.current.position.x = THREE.MathUtils.damp(ref.current.position.x, targetX, 7, delta);
      ref.current.position.y = THREE.MathUtils.damp(ref.current.position.y, targetY, 7, delta);
      ref.current.position.z = THREE.MathUtils.damp(ref.current.position.z, targetZ, 7, delta);
    };

    animateGroup(casingRef, 'casing');
    animateGroup(filtersRef, 'filters');
    animateGroup(evaporatorRef, 'evaporator');
    animateGroup(turbineRef, 'turbine');
    animateGroup(drainRef, 'drain');

    // Rotate turbine rotor smoothly (faster & steadier when clean)
    if (turbineRotorRef.current) {
      const speed = isClean ? 6.5 : 2.2 + Math.sin(t * 7) * 0.35;
      turbineRotorRef.current.rotation.x += delta * speed;
    }

    // Open louvers slightly when clean or exploded
    if (louverRef.current) {
      const targetRot = isClean ? -0.65 : -0.25;
      louverRef.current.rotation.x = THREE.MathUtils.damp(
        louverRef.current.rotation.x,
        targetRot,
        5,
        delta
      );
    }
  });

  const handlePartClick = (e: any, part: PartId) => {
    e.stopPropagation();
    if (explodeProgress < 0.15) {
      onToggleExplode();
    } else {
      onSelectPart(selectedPart === part ? null : part);
    }
  };

  const renderHotspot = (part: PartId) => {
    if (explodeProgress < 0.25) return null;
    const isSelected = selectedPart === part;
    const info = AC_PARTS[part];
    const pos = PART_HOTSPOT_LOCAL[part];

    return (
      <Html position={pos} center distanceFactor={5} zIndexRange={[10, 0]}>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelectPart(isSelected ? null : part);
          }}
          className={`group flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-lg transition-all whitespace-nowrap border ${
            isSelected
              ? 'bg-slate-900 text-white border-sky-400 scale-105'
              : isClean
                ? 'bg-white/95 text-sky-700 border-sky-300 hover:bg-sky-50'
                : 'bg-white/95 text-slate-900 border-orange-400 hover:bg-orange-50'
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              isClean ? 'bg-sky-500' : 'bg-orange-500 animate-pulse'
            }`}
          />
          <span>{info.shortLabel[lang]}</span>
        </button>
      </Html>
    );
  };

  const highlightEmissive = (part: PartId) =>
    hoveredPart === part || selectedPart === part ? '#0ea5e9' : '#000000';
  const highlightIntensity = (part: PartId) =>
    selectedPart === part ? 0.16 : hoveredPart === part ? 0.08 : 0;

  return (
    <group>
      {/* 1. FRONT CASING & LOUVERS */}
      <group
        ref={casingRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredPart('casing');
        }}
        onPointerOut={() => setHoveredPart(null)}
        onClick={(e) => handlePartClick(e, 'casing')}
      >
        {/* Main curved front cover */}
        <RoundedBox args={[2.56, 0.72, 0.16]} radius={0.05} smoothness={4} position={[0, 0.05, 0.22]} castShadow receiveShadow>
          <meshStandardMaterial
            color="#f8fafc"
            roughness={0.22}
            metalness={0.05}
            emissive={highlightEmissive('casing')}
            emissiveIntensity={highlightIntensity('casing')}
          />
        </RoundedBox>
        {/* Sleek accent trim */}
        <RoundedBox args={[2.5, 0.035, 0.04]} radius={0.015} smoothness={2} position={[0, -0.18, 0.29]}>
          <meshStandardMaterial color="#cbd5e1" roughness={0.3} metalness={0.4} />
        </RoundedBox>
        {/* Status LED indicator */}
        <mesh position={[0.92, -0.05, 0.305]}>
          <boxGeometry args={[0.16, 0.035, 0.01]} />
          <meshStandardMaterial
            color={isClean ? '#0ea5e9' : '#f97316'}
            emissive={isClean ? '#0ea5e9' : '#f97316'}
            emissiveIntensity={1.6}
          />
        </mesh>
        {/* Movable bottom louver */}
        <RoundedBox
          ref={louverRef}
          args={[2.32, 0.075, 0.025]}
          radius={0.01}
          smoothness={2}
          position={[0, -0.29, 0.24]}
          castShadow
        >
          <meshStandardMaterial color="#f1f5f9" roughness={0.25} metalness={0.08} />
        </RoundedBox>
        {/* Dirty dust film on louvers when dirty */}
        {!isClean && (
          <mesh position={[0, -0.29, 0.255]}>
            <boxGeometry args={[2.1, 0.04, 0.005]} />
            <meshStandardMaterial color="#64748b" roughness={0.95} transparent opacity={0.45} />
          </mesh>
        )}
        {renderHotspot('casing')}
      </group>

      {/* 2. MESH FILTERS (Left & Right curved frames) */}
      <group
        ref={filtersRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredPart('filters');
        }}
        onPointerOut={() => setHoveredPart(null)}
        onClick={(e) => handlePartClick(e, 'filters')}
      >
        {[-0.58, 0.58].map((xPos, idx) => (
          <group key={idx} position={[xPos, 0.06, 0.14]} rotation={[-0.18, 0, 0]}>
            <RoundedBox args={[1.05, 0.44, 0.025]} radius={0.01} smoothness={2}>
              <meshStandardMaterial
                color="#334155"
                roughness={0.5}
                emissive={highlightEmissive('filters')}
                emissiveIntensity={highlightIntensity('filters')}
              />
            </RoundedBox>
            {/* Fine mesh inner surface */}
            <mesh position={[0, 0, 0.015]}>
              <planeGeometry args={[0.96, 0.36]} />
              <meshStandardMaterial
                color={isClean ? '#94a3b8' : '#57534e'}
                roughness={0.85}
                wireframe
              />
            </mesh>
          </group>
        ))}
        {/* Dust accumulation patches when dirty */}
        {!isClean &&
          filterDirtSpots.map((pos, i) => (
            <mesh key={i} position={[pos[0], pos[1] + 0.06, 0.165]} rotation={[-0.18, 0, 0]}>
              <circleGeometry args={[0.14, 12]} />
              <meshStandardMaterial color="#44403c" roughness={1} transparent opacity={0.78} />
            </mesh>
          ))}
        {renderHotspot('filters')}
      </group>

      {/* 3. EVAPORATOR COIL / RADIATOR */}
      <group
        ref={evaporatorRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredPart('evaporator');
        }}
        onPointerOut={() => setHoveredPart(null)}
        onClick={(e) => handlePartClick(e, 'evaporator')}
      >
        {/* Core backing */}
        <RoundedBox args={[2.12, 0.42, 0.14]} radius={0.015} smoothness={2} position={[0, 0.06, 0.02]}>
          <meshStandardMaterial
            color="#94a3b8"
            metalness={0.75}
            roughness={0.3}
            emissive={highlightEmissive('evaporator')}
            emissiveIntensity={highlightIntensity('evaporator')}
          />
        </RoundedBox>
        {/* Aluminum cooling fins */}
        {finPositions.map((x, i) => (
          <mesh key={i} position={[x, 0.06, 0.03]}>
            <boxGeometry args={[0.012, 0.43, 0.16]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.22} />
          </mesh>
        ))}
        {/* Copper U-bend pipes on left & right */}
        {[-1.08, 1.08].map((xSide, sIdx) =>
          [-0.06, 0.06, 0.18].map((yPipe, pIdx) => (
            <mesh
              key={`${sIdx}-${pIdx}`}
              position={[xSide, yPipe, 0.03]}
              rotation={[0, 0, Math.PI / 2]}
            >
              <torusGeometry args={[0.045, 0.016, 8, 16, Math.PI]} />
              <meshStandardMaterial color="#d97706" metalness={0.85} roughness={0.22} />
            </mesh>
          ))
        )}
        {/* Biofilm patches when dirty */}
        {!isClean &&
          [-0.55, 0.05, 0.6].map((xBio, i) => (
            <mesh key={i} position={[xBio, 0.03, 0.115]}>
              <boxGeometry args={[0.38, 0.24, 0.01]} />
              <meshStandardMaterial color="#4d5e3a" roughness={0.95} transparent opacity={0.62} />
            </mesh>
          ))}
        {renderHotspot('evaporator')}
      </group>

      {/* 4. BLOWER TURBINE (Rotating 3D Cylinder Rotor) */}
      <group
        ref={turbineRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredPart('turbine');
        }}
        onPointerOut={() => setHoveredPart(null)}
        onClick={(e) => handlePartClick(e, 'turbine')}
      >
        <group ref={turbineRotorRef} position={[0, -0.14, 0]}>
          {/* Central shaft */}
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.085, 0.085, 2.05, 20]} />
            <meshStandardMaterial
              color={isClean ? '#e2e8f0' : '#475569'}
              roughness={0.4}
              metalness={0.3}
              emissive={highlightEmissive('turbine')}
              emissiveIntensity={highlightIntensity('turbine')}
            />
          </mesh>
          {/* Radial blower blades */}
          {bladeAngles.map((angle, i) => (
            <mesh
              key={i}
              position={[0, Math.sin(angle) * 0.1, Math.cos(angle) * 0.1]}
              rotation={[angle, 0, 0]}
            >
              <boxGeometry args={[2.0, 0.012, 0.05]} />
              <meshStandardMaterial
                color={isClean ? '#f1f5f9' : '#334155'}
                roughness={0.45}
                metalness={0.2}
              />
            </mesh>
          ))}
          {/* Black mold colonies on blades when dirty */}
          {!isClean &&
            moldSpots.map((m, i) => (
              <mesh
                key={i}
                position={[
                  m.x,
                  Math.sin(m.angle) * 0.11,
                  Math.cos(m.angle) * 0.11,
                ]}
              >
                <sphereGeometry args={[0.035, 8, 8]} />
                <meshStandardMaterial color="#1c1917" roughness={1} />
              </mesh>
            ))}
        </group>
        {renderHotspot('turbine')}
      </group>

      {/* 5. BACKPLATE & DRAIN PAN */}
      <group
        ref={drainRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredPart('drain');
        }}
        onPointerOut={() => setHoveredPart(null)}
        onClick={(e) => handlePartClick(e, 'drain')}
      >
        {/* Main rear structural chassis */}
        <RoundedBox
          args={[2.52, 0.72, 0.22]}
          radius={0.04}
          smoothness={3}
          position={[0, 0.02, -0.14]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#e2e8f0"
            roughness={0.45}
            metalness={0.08}
            emissive={highlightEmissive('drain')}
            emissiveIntensity={highlightIntensity('drain')}
          />
        </RoundedBox>
        {/* Drain trough / water channel */}
        <RoundedBox args={[2.36, 0.09, 0.2]} radius={0.02} smoothness={2} position={[0, -0.32, 0.05]}>
          <meshStandardMaterial color="#cbd5e1" roughness={0.35} />
        </RoundedBox>
        {/* Drain outlet pipe stub */}
        <mesh position={[1.18, -0.33, -0.05]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.032, 0.032, 0.24, 12]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.4} />
        </mesh>
        {/* Greenish biofilm / algae in drain pan when dirty */}
        {!isClean && (
          <mesh position={[0, -0.27, 0.06]}>
            <boxGeometry args={[2.22, 0.02, 0.12]} />
            <meshStandardMaterial color="#3f6212" roughness={0.2} transparent opacity={0.85} />
          </mesh>
        )}
        {renderHotspot('drain')}
      </group>
    </group>
  );
}

export function AC3DScene(props: AC3DSceneProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  return (
    <div className="relative h-[380px] sm:h-[460px] lg:h-[520px] w-full rounded-3xl bg-gradient-to-b from-slate-100 via-sky-50/40 to-white border border-slate-200/80 shadow-inner overflow-hidden">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [2.65, 1.25, 3.85], fov: 38 }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
      >
        <ambientLight intensity={0.65} />
        <directionalLight
          position={[4, 6, 5]}
          intensity={1.35}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <directionalLight position={[-4, 2, -3]} intensity={0.45} color="#bae6fd" />

        <Environment preset="studio" />

        <SplitACModel {...props} />
        <AirParticles isClean={props.isClean} explodeProgress={props.explodeProgress} />

        <ContactShadows
          position={[0, -0.95, 0]}
          opacity={0.35}
          scale={7}
          blur={2.4}
          far={2.5}
          color="#0f172a"
        />

        <OrbitControls
          ref={controlsRef}
          enableDamping
          dampingFactor={0.07}
          minDistance={2.0}
          maxDistance={7.0}
          enablePan={false}
        />

        <CameraRig
          selectedPart={props.selectedPart}
          explodeProgress={props.explodeProgress}
          controlsRef={controlsRef}
        />
      </Canvas>
    </div>
  );
}
