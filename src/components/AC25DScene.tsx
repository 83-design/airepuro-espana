import React, { useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { MousePointerClick, Sparkles } from 'lucide-react';
import { AC_PARTS, Language, PartId, TRANSLATIONS } from '../data/content';

interface AC25DSceneProps {
  explodeProgress: number; // 0 to 1
  isClean: boolean;
  selectedPart: PartId | null;
  onSelectPart: (part: PartId | null) => void;
  onToggleExplode: () => void;
  lang: Language;
}

interface LayerConfig {
  id: PartId;
  dirtyImg: string;
  cleanImg?: string;
  zIndex: number;
  // Exploded fan-out offsets at 100%
  explodeX: number;
  explodeY: number;
  explodeZ: number;
  hotspotPos: { top: string; left: string };
}

const LAYERS: LayerConfig[] = [
  {
    id: 'drain',
    dirtyImg: 'https://i.postimg.cc/kMZWd1LP/IMG-0994.jpg',
    zIndex: 10,
    explodeX: 110,
    explodeY: 46,
    explodeZ: -160,
    hotspotPos: { top: '76%', left: '66%' },
  },
  {
    id: 'turbine',
    dirtyImg: 'https://i.postimg.cc/tg5hQXGh/IMG-0992.jpg',
    cleanImg: 'https://i.postimg.cc/J0yJkZDB/IMG-0993.jpg',
    zIndex: 20,
    explodeX: 55,
    explodeY: 24,
    explodeZ: -80,
    hotspotPos: { top: '62%', left: '34%' },
  },
  {
    id: 'evaporator',
    dirtyImg: 'https://i.postimg.cc/3rbFxJ4V/IMG-0990.jpg',
    cleanImg: 'https://i.postimg.cc/9F6Py8Bt/IMG-0991.jpg',
    zIndex: 30,
    explodeX: 0,
    explodeY: 0,
    explodeZ: 0,
    hotspotPos: { top: '44%', left: '68%' },
  },
  {
    id: 'filters',
    dirtyImg: 'https://i.postimg.cc/PxSzZd6G/IMG-0988.jpg',
    cleanImg: 'https://i.postimg.cc/3N6XSn5S/IMG-0989.jpg',
    zIndex: 40,
    explodeX: -58,
    explodeY: -22,
    explodeZ: 85,
    hotspotPos: { top: '34%', left: '28%' },
  },
  {
    id: 'casing',
    dirtyImg: 'https://i.postimg.cc/pTRqzGRZ/IMG-0987.jpg',
    zIndex: 50,
    explodeX: -115,
    explodeY: -44,
    explodeZ: 170,
    hotspotPos: { top: '26%', left: '22%' },
  },
];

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
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        left: `${12 + ((i * 37) % 76)}%`,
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
        left: `${18 + ((i * 19) % 64)}%`,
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
        {/* Subtle stale air haze */}
        <motion.div
          animate={{ opacity: [0.18, 0.34, 0.18], y: [0, 8, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-x-12 bottom-6 h-24 rounded-full bg-gradient-to-t from-stone-400/25 via-amber-900/10 to-transparent blur-2xl"
        />

        {/* Floating dust & mold spores */}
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
            {/* Light glint sweep on clean transition */}
            <motion.div
              initial={{ x: '-120%', opacity: 0.8 }}
              animate={{ x: '140%', opacity: 0 }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
              className="absolute inset-y-0 w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-sky-200/50 to-transparent"
            />

            {/* Fresh ice-blue air streams flowing down/out */}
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
      {/* Greenish-brown biofilm & black mold along bottom drain trough */}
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

        {/* Slime channel */}
        <path
          d="M 45 162 Q 200 176 355 162 L 350 184 Q 200 198 50 184 Z"
          fill="url(#slimeTrough)"
        />

        {/* Black mold colonies */}
        <ellipse cx="125" cy="172" rx="34" ry="12" fill="url(#moldSpot1)" />
        <ellipse cx="215" cy="176" rx="46" ry="13" fill="url(#moldSpot1)" />
        <ellipse cx="295" cy="170" rx="28" ry="10" fill="url(#moldSpot1)" />
      </svg>

      {/* Animated condensation water droplets near drain outlet */}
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
  const [draggingId, setDraggingId] = useState<PartId | null>(null);
  const t = TRANSLATIONS[lang].hero;

  // Smooth 3D tilt following cursor / touch
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 160,
    damping: 20,
  });
  const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 160,
    damping: 20,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const isExploded = explodeProgress > 0.2;

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative h-[380px] sm:h-[470px] lg:h-[540px] w-full rounded-3xl border border-slate-200/80 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.12)] overflow-hidden select-none touch-pan-y"
      style={{
        background:
          'radial-gradient(circle at 50% 45%, #ffffff 0%, #f8fafc 72%, #f1f5f9 100%)',
        perspective: '1400px',
      }}
    >
      {/* Procedural Dust / Spores OR Fresh Air Stream */}
      <ProceduralAirEffects isClean={isClean} explodeProgress={explodeProgress} />

      {/* 3D Tilting Stage */}
      <motion.div
        style={{
          rotateX: tiltX,
          rotateY: tiltY,
          transformStyle: 'preserve-3d',
        }}
        className="relative flex h-full w-full items-center justify-center"
      >
        {/* Soft realistic floor shadow */}
        <motion.div
          animate={{
            scaleX: 0.9 + explodeProgress * 0.35,
            opacity: 0.25 - explodeProgress * 0.08,
          }}
          className="pointer-events-none absolute bottom-10 h-10 w-[62%] max-w-md rounded-full bg-slate-900 blur-2xl"
        />

        {/* Stack of 5 2.5D Photo Layers */}
        <div
          className="relative w-[82%] max-w-[460px] sm:max-w-[540px] aspect-[16/10]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {LAYERS.map((layer) => {
            const isCasing = layer.id === 'casing';
            const isDrain = layer.id === 'drain';
            const isSelected = selectedPart === layer.id;

            // At 0% exploded, hide internal layers cleanly behind casing so assembled view is crisp
            const layerOpacity =
              isCasing ? 1 : Math.min(1, Math.max(0, explodeProgress * 2.4));

            // Responsive scaling for mobile screens so fan-out fits nicely
            const xOffset = layer.explodeX * explodeProgress;
            const yOffset = layer.explodeY * explodeProgress;
            const zOffset = layer.explodeZ * explodeProgress;
            const fanRotateY = explodeProgress * -14;

            return (
              <motion.div
                key={layer.id}
                drag={isExploded}
                dragSnapToOrigin
                dragElastic={0.35}
                dragTransition={{ bounceStiffness: 320, bounceDamping: 22 }}
                onDragStart={() => setDraggingId(layer.id)}
                onDragEnd={() => setDraggingId(null)}
                whileHover={
                  isExploded
                    ? { scale: 1.03, transition: { duration: 0.2 } }
                    : { scale: 1.015 }
                }
                animate={{
                  x: xOffset,
                  y: yOffset,
                  z: zOffset + (isSelected ? 35 : 0),
                  rotateY: fanRotateY,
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
                  {/* Clean Photo (Base for layers that have clean/dirty pairs) */}
                  {layer.cleanImg && (
                    <img
                      src={layer.cleanImg}
                      alt={AC_PARTS[layer.id].name[lang]}
                      draggable={false}
                      className="h-full w-full object-contain mix-blend-multiply drop-shadow-md transition-all duration-500"
                    />
                  )}

                  {/* Dirty Photo (Topped over cleanImg, fades to 0 when cleaned) */}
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
                    } h-full w-full object-contain mix-blend-multiply drop-shadow-md`}
                  />

                  {/* Extra Procedural Slime / Mold / Droplets on Drain Pan */}
                  {isDrain && (
                    <DrainContaminationOverlay visible={!isClean && isExploded} />
                  )}

                  {/* Subtle selection ring */}
                  {isSelected && isExploded && (
                    <div className="pointer-events-none absolute inset-2 rounded-2xl ring-2 ring-sky-500/70 bg-sky-500/5" />
                  )}

                  {/* Pulsing Red Contamination Hotspot (or Clean Check) when Exploded */}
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
                      className="group absolute -translate-x-1/2 -translate-y-1/2 z-30 flex items-center gap-1.5"
                    >
                      <span className="relative flex h-6 w-6 items-center justify-center">
                        <span
                          className={`absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping ${
                            isClean ? 'bg-sky-400' : 'bg-red-500'
                          }`}
                        />
                        <span
                          className={`relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-white shadow-md ${
                            isClean ? 'bg-sky-500' : 'bg-red-500'
                          }`}
                        />
                      </span>
                      <span
                        className={`hidden sm:inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-bold shadow-md border transition-transform group-hover:scale-105 whitespace-nowrap ${
                          isSelected
                            ? 'bg-slate-900 text-white border-sky-400'
                            : isClean
                              ? 'bg-white/95 text-sky-700 border-sky-200'
                              : 'bg-white/95 text-slate-900 border-red-200'
                        }`}
                      >
                        {AC_PARTS[layer.id].shortLabel[lang]}
                      </span>
                    </button>
                  )}
                </div>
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
              className="absolute bottom-6 z-50 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/95 px-4 py-2 text-xs font-bold text-slate-800 shadow-lg backdrop-blur-md hover:border-sky-300 hover:text-sky-600 transition-colors"
            >
              <MousePointerClick className="h-4 w-4 text-sky-500 animate-bounce" />
              <span>{t.clickToOpenHint}</span>
            </motion.button>
          )}
        </AnimatePresence>

        {/* Clean Mode Sparkle Badge */}
        <AnimatePresence>
          {isClean && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="pointer-events-none absolute bottom-5 right-5 z-50 hidden sm:inline-flex items-center gap-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 px-3 py-1 text-xs font-bold text-sky-700"
            >
              <Sparkles className="h-3.5 w-3.5 text-sky-500" />
              <span>99.9% Sanitized</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
