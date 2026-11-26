import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { MousePointerClick, Rotate3D, Sparkles } from 'lucide-react';
import { AC_PARTS, Language, PartId, TRANSLATIONS } from '../data/content';

interface AC25DSceneProps {
  explodeProgress: number; // 0 to 1
  isClean: boolean;
  selectedPart: PartId | null;
  onSelectPart: (part: PartId | null) => void;
  onToggleExplode: () => void;
  lang: Language;
}

type AnglePreset = 'front' | 'left' | 'right' | 'top' | 'auto';

interface LayerConfig {
  id: PartId;
  rowIndex: number; // 0..4 left-to-right in row
  dirtyImg: string;
  cleanImg?: string;
  zIndex: number;
  baseZ: number; // subtle depth stagger
  hotspotPos: { top: string; left: string };
}

const IMG_BASE = `${import.meta.env.BASE_URL}images/`;

// Ordered left-to-right when exploded in a row: Casing -> Filters -> Evaporator -> Turbine -> Drain
const LAYERS: LayerConfig[] = [
  {
    id: 'drain',
    rowIndex: 4,
    dirtyImg: `${IMG_BASE}drain.png`,
    zIndex: 10,
    baseZ: -40,
    hotspotPos: { top: '76%', left: '50%' },
  },
  {
    id: 'turbine',
    rowIndex: 3,
    dirtyImg: `${IMG_BASE}turbine-dirty.png`,
    cleanImg: `${IMG_BASE}turbine-clean.png`,
    zIndex: 20,
    baseZ: -20,
    hotspotPos: { top: '55%', left: '50%' },
  },
  {
    id: 'evaporator',
    rowIndex: 2,
    dirtyImg: `${IMG_BASE}evaporator-dirty.png`,
    cleanImg: `${IMG_BASE}evaporator-clean.png`,
    zIndex: 30,
    baseZ: 0,
    hotspotPos: { top: '45%', left: '50%' },
  },
  {
    id: 'filters',
    rowIndex: 1,
    dirtyImg: `${IMG_BASE}filter-dirty.png`,
    cleanImg: `${IMG_BASE}filter-clean.png`,
    zIndex: 40,
    baseZ: 20,
    hotspotPos: { top: '42%', left: '50%' },
  },
  {
    id: 'casing',
    rowIndex: 0,
    dirtyImg: `${IMG_BASE}casing.png`,
    zIndex: 50,
    baseZ: 40,
    hotspotPos: { top: '36%', left: '50%' },
  },
];

const ANGLE_VALUES: Record<Exclude<AnglePreset, 'auto'>, { rx: number; ry: number }> = {
  front: { rx: 0, ry: 0 },
  left: { rx: 6, ry: -38 },
  right: { rx: 6, ry: 38 },
  top: { rx: -28, ry: 0 },
};

/**
 * Floating procedural dust/mold spores (dirty) & fresh ice-blue air stream (clean).
 */
function ProceduralAirEffects({
  isClean,
  explodeProgress,
}: {
  isClean: boolean;
  explodeProgress: number;
}) {
  const spores = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: `${8 + ((i * 37) % 84)}%`,
        top: `${18 + ((i * 29) % 64)}%`,
        size: 3 + (i % 4) * 1.5,
        duration: 3.2 + (i % 5) * 0.7,
        delay: (i % 6) * 0.35,
      })),
    []
  );

  const freshStreams = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: `${12 + ((i * 19) % 76)}%`,
        delay: i * 0.16,
        duration: 1.8 + (i % 3) * 0.35,
      })),
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 z-50 overflow-hidden">
      {/* Dirty mode: stale haze + floating spores */}
      <motion.div
        animate={{ opacity: isClean ? 0 : 0.75 + explodeProgress * 0.25 }}
        transition={{ duration: 0.7 }}
        className="absolute inset-0"
      >
        <motion.div
          animate={{ opacity: [0.16, 0.3, 0.16], y: [0, 8, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-x-12 bottom-10 h-20 rounded-full bg-gradient-to-t from-stone-400/20 via-amber-900/10 to-transparent blur-2xl"
        />

        {spores.map((s) => (
          <motion.span
            key={s.id}
            style={{
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
            }}
            animate={{
              y: [0, -16, 4, -10, 0],
              x: [0, 10, -8, 6, 0],
              opacity: [0.25, 0.75, 0.4, 0.8, 0.25],
            }}
            transition={{
              duration: s.duration,
              delay: s.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full bg-stone-600/70 shadow-sm"
          />
        ))}
      </motion.div>

      {/* Clean mode: wave of freshness + fresh ice-blue airflow */}
      <AnimatePresence>
        {isClean && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0"
          >
            <motion.div
              initial={{ x: '-120%', opacity: 0.8 }}
              animate={{ x: '140%', opacity: 0 }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
              className="absolute inset-y-0 w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-sky-200/50 to-transparent"
            />

            {freshStreams.map((stream) => (
              <motion.div
                key={stream.id}
                style={{ left: stream.left, top: '52%' }}
                initial={{ y: -10, opacity: 0, scaleY: 0.6 }}
                animate={{
                  y: [0, 140],
                  opacity: [0, 0.75, 0],
                  scaleY: [0.7, 1.3, 0.8],
                }}
                transition={{
                  duration: stream.duration,
                  delay: stream.delay,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
                className="absolute h-14 w-1 rounded-full bg-gradient-to-b from-sky-400/80 via-cyan-300/60 to-transparent blur-[1px]"
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Realistic SVG/CSS slime, black mold, and animated condensation droplets for the Drain Pan layer.
 */
function DrainContaminationOverlay({ visible }: { visible: boolean }) {
  return (
    <motion.div
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.75 }}
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <svg
        viewBox="0 0 400 220"
        className="h-full w-full opacity-80 mix-blend-multiply"
        preserveAspectRatio="none"
      >
        <defs>
          <radialGradient id="moldSpot1" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1c1917" stopOpacity="0.85" />
            <stop offset="60%" stopColor="#3f6212" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#3f6212" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="slimeTrough" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#365314" stopOpacity="0.1" />
            <stop offset="28%" stopColor="#3f6212" stopOpacity="0.72" />
            <stop offset="55%" stopColor="#1a2e05" stopOpacity="0.82" />
            <stop offset="82%" stopColor="#4d7c0f" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#365314" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        <path
          d="M 45 162 Q 200 176 355 162 L 350 184 Q 200 198 50 184 Z"
          fill="url(#slimeTrough)"
        />
        <ellipse cx="125" cy="172" rx="34" ry="12" fill="url(#moldSpot1)" />
        <ellipse cx="215" cy="176" rx="46" ry="13" fill="url(#moldSpot1)" />
        <ellipse cx="295" cy="170" rx="28" ry="10" fill="url(#moldSpot1)" />
      </svg>

      {[0, 1].map((drop) => (
        <motion.span
          key={drop}
          style={{ left: drop === 0 ? '72%' : '76%', top: '76%' }}
          animate={{
            y: [0, 22],
            opacity: [0, 0.9, 0],
            scale: [0.7, 1, 0.8],
          }}
          transition={{
            duration: 1.9,
            delay: drop * 0.95,
            repeat: Infinity,
            ease: 'easeIn',
          }}
          className="absolute h-2.5 w-1.5 rounded-full bg-gradient-to-b from-lime-700/80 to-sky-500/90 shadow-sm"
        />
      ))}
    </motion.div>
  );
}

export function AC25DScene({
  explodeProgress,
  isClean,
  selectedPart,
  onSelectPart,
  onToggleExplode,
  lang,
}: AC25DSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(960);
  const [draggingId, setDraggingId] = useState<PartId | null>(null);
  const [activeAngle, setActiveAngle] = useState<AnglePreset>('front');
  const [isOrbitingBg, setIsOrbitingBg] = useState(false);
  const lastPointerRef = useRef<{ x: number; y: number } | null>(null);

  const t = TRANSLATIONS[lang].hero;
  const isExploded = explodeProgress > 0.2;

  // Measure container width so all 5 layers fit cleanly in a single horizontal row
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateSize = () => setContainerWidth(el.clientWidth || 960);
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // 3D Stage Orbit Angles (supports drag-to-orbit from all angles + presets + auto-orbit)
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const stageRx = useSpring(rawRx, { stiffness: 120, damping: 20 });
  const stageRy = useSpring(rawRy, { stiffness: 120, damping: 20 });

  // Apply angle preset
  useEffect(() => {
    if (activeAngle === 'auto') return;
    const target = ANGLE_VALUES[activeAngle];
    rawRx.set(target.rx);
    rawRy.set(target.ry);
  }, [activeAngle, rawRx, rawRy]);

  // Smooth auto-orbit animation across all angles when 'auto' is active
  useEffect(() => {
    if (activeAngle !== 'auto') return;
    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = (now - start) / 1000;
      rawRy.set(Math.sin(elapsed * 0.9) * 42);
      rawRx.set(Math.cos(elapsed * 0.6) * 14);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [activeAngle, rawRx, rawRy]);

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Only start background orbit if not dragging an individual layer or clicking a button
    if ((e.target as HTMLElement).closest('button')) return;
    setIsOrbitingBg(true);
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isOrbitingBg && lastPointerRef.current) {
      const dx = e.clientX - lastPointerRef.current.x;
      const dy = e.clientY - lastPointerRef.current.y;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };
      setActiveAngle('front'); // exit auto if user grabs
      const nextRy = Math.max(-70, Math.min(70, rawRy.get() + dx * 0.35));
      const nextRx = Math.max(-32, Math.min(32, rawRx.get() - dy * 0.25));
      rawRy.set(nextRy);
      rawRx.set(nextRx);
    }
  };

  const handleStagePointerUp = () => {
    setIsOrbitingBg(false);
    lastPointerRef.current = null;
  };

  // Compute responsive horizontal row layout geometry
  const baseWidth = Math.min(containerWidth * 0.78, 480);
  const rowItemWidth = (containerWidth * 0.92) / 5.3;
  const explodedScale = Math.min(0.46, rowItemWidth / baseWidth);
  const currentScale = 1 - (1 - explodedScale) * explodeProgress;
  const stepX = (containerWidth * 0.92) / 5;

  return (
    <div
      ref={containerRef}
      onPointerDown={handleStagePointerDown}
      onPointerMove={handleStagePointerMove}
      onPointerUp={handleStagePointerUp}
      onPointerLeave={handleStagePointerUp}
      className={`relative h-[390px] sm:h-[470px] lg:h-[540px] w-full rounded-3xl border border-slate-200/80 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.12)] overflow-hidden select-none touch-pan-y ${
        isOrbitingBg ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      style={{
        background:
          'radial-gradient(circle at 50% 45%, #ffffff 0%, #f8fafc 72%, #f1f5f9 100%)',
        perspective: '1500px',
      }}
    >
      {/* Procedural Dust / Spores OR Fresh Air Stream */}
      <ProceduralAirEffects isClean={isClean} explodeProgress={explodeProgress} />

      {/* 3D Orbiting Stage */}
      <motion.div
        style={{
          rotateX: stageRx,
          rotateY: stageRy,
          transformStyle: 'preserve-3d',
        }}
        className="relative flex h-full w-full items-center justify-center pb-8"
      >
        {/* Soft realistic floor shadow */}
        <motion.div
          animate={{
            scaleX: 0.9 + explodeProgress * 0.9,
            opacity: 0.22 - explodeProgress * 0.08,
          }}
          className="pointer-events-none absolute bottom-14 h-9 w-[55%] max-w-md rounded-full bg-slate-900 blur-2xl"
        />

        {/* 5 Layers: Stacked when 0%, cleanly lined up IN A ROW when 100% */}
        <div
          className="relative flex items-center justify-center"
          style={{
            width: `${baseWidth}px`,
            aspectRatio: '16 / 10',
            transformStyle: 'preserve-3d',
          }}
        >
          {LAYERS.map((layer) => {
            const isCasing = layer.id === 'casing';
            const isDrain = layer.id === 'drain';
            const isSelected = selectedPart === layer.id;

            const layerOpacity = isCasing
              ? 1
              : Math.min(1, Math.max(0, explodeProgress * 2.4));

            // Horizontal row offset: index 0..4 centered at index 2
            const targetX = (layer.rowIndex - 2) * stepX * explodeProgress;
            const targetZ =
              layer.baseZ * (1 - explodeProgress * 0.5) +
              (isSelected ? 45 : 0);

            return (
              <motion.div
                key={layer.id}
                drag={isExploded}
                dragSnapToOrigin
                dragElastic={0.35}
                dragTransition={{ bounceStiffness: 320, bounceDamping: 22 }}
                onDragStart={(e) => {
                  e.stopPropagation();
                  setDraggingId(layer.id);
                }}
                onDragEnd={() => setDraggingId(null)}
                whileHover={
                  isExploded
                    ? { scale: currentScale * 1.08, transition: { duration: 0.18 } }
                    : { scale: 1.015 }
                }
                animate={{
                  x: targetX,
                  y: isSelected && isExploded ? -14 : 0,
                  z: targetZ,
                  scale: currentScale,
                  opacity: layerOpacity,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 170,
                  damping: 22,
                  mass: 0.9,
                }}
                onClick={(e) => {
                  if (draggingId === layer.id) return;
                  e.stopPropagation();
                  if (!isExploded) {
                    onToggleExplode();
                  } else {
                    onSelectPart(isSelected ? null : layer.id);
                  }
                }}
                style={{
                  zIndex: isSelected ? 60 : layer.zIndex,
                  transformStyle: 'preserve-3d',
                  cursor: isExploded ? 'grab' : 'pointer',
                }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="relative h-full w-full">
                  {layer.cleanImg && (
                    <img
                      src={layer.cleanImg}
                      alt={AC_PARTS[layer.id].name[lang]}
                      draggable={false}
                      className="h-full w-full object-contain drop-shadow-[0_14px_24px_rgba(15,23,42,0.14)] transition-all duration-500"
                    />
                  )}

                  <motion.img
                    src={layer.dirtyImg}
                    alt={AC_PARTS[layer.id].name[lang]}
                    draggable={false}
                    animate={{
                      opacity: layer.cleanImg && isClean ? 0 : 1,
                    }}
                    transition={{ duration: 0.75, ease: 'easeInOut' }}
                    className={`${
                      layer.cleanImg ? 'absolute inset-0' : ''
                    } h-full w-full object-contain drop-shadow-[0_14px_24px_rgba(15,23,42,0.14)]`}
                  />

                  {isDrain && (
                    <DrainContaminationOverlay visible={!isClean && isExploded} />
                  )}

                  {isSelected && isExploded && (
                    <div className="pointer-events-none absolute -inset-2 rounded-2xl ring-4 ring-sky-500/80 bg-sky-500/5" />
                  )}

                  {/* Pulsing Hotspot */}
                  {isExploded && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectPart(isSelected ? null : layer.id);
                      }}
                      style={{
                        top: layer.hotspotPos.top,
                        left: layer.hotspotPos.left,
                      }}
                      aria-label={AC_PARTS[layer.id].name[lang]}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-1"
                    >
                      <span className="relative flex h-8 w-8 items-center justify-center">
                        <span
                          className={`absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping ${
                            isClean ? 'bg-sky-400' : 'bg-red-500'
                          }`}
                        />
                        <span
                          className={`relative inline-flex h-4 w-4 rounded-full border-2 border-white shadow-md ${
                            isClean ? 'bg-sky-500' : 'bg-red-500'
                          }`}
                        />
                      </span>
                    </button>
                  )}
                </div>

                {/* Part label underneath each item in the row */}
                {isExploded && (
                  <div
                    style={{ transform: `scale(${1 / Math.max(currentScale, 0.2)})` }}
                    className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap"
                  >
                    <span
                      className={`inline-block rounded-full px-2 py-0.5 text-[10px] sm:text-[11px] font-bold shadow-sm border ${
                        isSelected
                          ? 'bg-slate-900 text-white border-sky-400'
                          : 'bg-white/95 text-slate-700 border-slate-200'
                      }`}
                    >
                      {AC_PARTS[layer.id].shortLabel[lang]}
                    </span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Assembled Hint Badge */}
        <AnimatePresence>
          {!isExploded && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              onClick={onToggleExplode}
              className="absolute bottom-14 z-50 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/95 px-4 py-2 text-xs font-bold text-slate-800 shadow-lg backdrop-blur-md hover:border-sky-300 hover:text-sky-600 transition-colors"
            >
              <MousePointerClick className="h-4 w-4 text-sky-500 animate-bounce" />
              <span>{t.clickToOpenHint}</span>
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Bottom Camera Angle Controls Bar (Обзор со всех ракурсов) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 rounded-full border border-slate-200/90 bg-white/90 p-1 shadow-md backdrop-blur-md max-w-[95%] overflow-x-auto">
        <Rotate3D className="ml-2 mr-1 h-3.5 w-3.5 shrink-0 text-sky-500" />
        {(
          [
            ['front', t.angles.front],
            ['left', t.angles.left],
            ['right', t.angles.right],
            ['top', t.angles.top],
            ['auto', t.angles.auto],
          ] as [AnglePreset, string][]
        ).map(([key, label]) => {
          const active = activeAngle === key;
          return (
            <button
              key={key}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveAngle(key);
              }}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap transition-all ${
                active
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {key === 'auto' && (
                <Sparkles className="mr-1 inline h-3 w-3 text-sky-400" />
              )}
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
