import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  HeartPulse,
  Layers,
  Rotate3D,
  Sparkles,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import { useState } from 'react';
import {
  AC_PARTS,
  Language,
  PART_TO_SYMPTOM,
  PartId,
  SymptomId,
  TRANSLATIONS,
} from '../data/content';
import { AC3DScene } from './AC3DScene';

interface HeroSectionProps {
  lang: Language;
  selectedSymptoms: SymptomId[];
  onAddSymptoms: (symptoms: SymptomId[]) => void;
}

const PART_ORDER: PartId[] = ['casing', 'filters', 'evaporator', 'turbine', 'drain'];

export function HeroSection({
  lang,
  selectedSymptoms,
  onAddSymptoms,
}: HeroSectionProps) {
  const t = TRANSLATIONS[lang].hero;
  const [explodeProgress, setExplodeProgress] = useState(0);
  const [isClean, setIsClean] = useState(false);
  const [selectedPart, setSelectedPart] = useState<PartId | null>(null);

  const isExploded = explodeProgress >= 0.5;

  const handleToggleExplode = () => {
    if (isExploded) {
      setExplodeProgress(0);
      setSelectedPart(null);
    } else {
      setExplodeProgress(1);
    }
  };

  const handleSelectPartFromUI = (part: PartId) => {
    if (explodeProgress < 0.5) {
      setExplodeProgress(1);
    }
    setSelectedPart((prev) => (prev === part ? null : part));
  };

  const activePartInfo = selectedPart ? AC_PARTS[selectedPart] : null;
  const activePartSymptoms = selectedPart ? PART_TO_SYMPTOM[selectedPart] : [];
  const isPartAlreadyAdded =
    activePartSymptoms.length > 0 &&
    activePartSymptoms.every((s) => selectedSymptoms.includes(s));

  return (
    <section
      id="hero-3d"
      className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-slate-100/70 pt-8 pb-14 sm:pt-12 sm:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Copy */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1 text-xs font-semibold text-sky-700"
          >
            <Sparkles className="h-3.5 w-3.5 text-sky-500" />
            <span>{t.badge}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
          >
            {t.title}{' '}
            <span className="bg-gradient-to-r from-sky-500 to-cyan-600 bg-clip-text text-transparent">
              {t.titleAccent}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-sm text-slate-600 sm:text-base lg:text-lg"
          >
            {t.subtitle}
          </motion.p>

          {/* Primary Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-3"
          >
            <button
              type="button"
              onClick={handleToggleExplode}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold shadow-md transition-all active:scale-95 ${
                isExploded
                  ? 'bg-slate-900 text-white hover:bg-slate-800'
                  : 'bg-sky-500 text-white shadow-sky-500/25 hover:bg-sky-600'
              }`}
            >
              <Layers className="h-4 w-4" />
              {isExploded ? t.ctaAssemble : t.ctaInspect}
            </button>

            <button
              type="button"
              onClick={() => setIsClean((prev) => !prev)}
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-bold transition-all active:scale-95 ${
                isClean
                  ? 'border-orange-300 bg-orange-50 text-orange-700 hover:bg-orange-100'
                  : 'border-sky-300 bg-white text-sky-700 shadow-sm hover:bg-sky-50'
              }`}
            >
              <Sparkles className="h-4 w-4" />
              {isClean ? t.ctaDirty : t.ctaClean}
            </button>
          </motion.div>
        </div>

        {/* 3D Interactive Viewport + Detail Card */}
        <div className="relative mt-8 sm:mt-10">
          {/* Status Pill Overlay */}
          <div className="pointer-events-none absolute top-3 left-3 z-20 flex flex-wrap items-center gap-2 sm:top-4 sm:left-4">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold shadow-sm backdrop-blur-md ${
                isClean
                  ? 'bg-sky-500/90 text-white'
                  : 'bg-slate-900/85 text-orange-300'
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  isClean ? 'bg-white animate-ping' : 'bg-orange-500 animate-pulse'
                }`}
              />
              {isClean ? t.statusClean : t.statusDirty}
            </span>
          </div>

          {/* 360° Orbit Hint */}
          <div className="pointer-events-none absolute top-3 right-3 z-20 hidden items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-[11px] font-medium text-slate-600 shadow-sm backdrop-blur-md sm:inline-flex sm:top-4 sm:right-4">
            <Rotate3D className="h-3.5 w-3.5 text-sky-500" />
            <span>{t.orbitHint}</span>
          </div>

          <AC3DScene
            explodeProgress={explodeProgress}
            isClean={isClean}
            selectedPart={selectedPart}
            onSelectPart={setSelectedPart}
            onToggleExplode={handleToggleExplode}
            lang={lang}
          />

          {/* Part Diagnostic Overlay Card */}
          <AnimatePresence>
            {activePartInfo && (
              <motion.div
                key={activePartInfo.id}
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className="mt-4 lg:mt-0 lg:absolute lg:right-4 lg:bottom-4 lg:z-30 lg:w-96 rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-2xl backdrop-blur-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-xl ${
                        isClean
                          ? 'bg-sky-100 text-sky-600'
                          : 'bg-orange-100 text-orange-600'
                      }`}
                    >
                      <AlertTriangle className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-base font-bold text-slate-900">
                      {activePartInfo.name[lang]}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedPart(null)}
                    aria-label={t.closeCard}
                    className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-3.5 space-y-2.5 text-xs sm:text-sm">
                  <div className="rounded-xl bg-slate-50 p-2.5">
                    <div className="flex items-center gap-1.5 font-semibold text-slate-800">
                      <Wrench className="h-3.5 w-3.5 text-slate-500" />
                      {t.cardAccumulates}
                    </div>
                    <p className="mt-0.5 text-slate-600 leading-relaxed">
                      {activePartInfo.accumulates[lang]}
                    </p>
                  </div>

                  <div className="rounded-xl bg-red-50/70 p-2.5">
                    <div className="flex items-center gap-1.5 font-semibold text-red-800">
                      <HeartPulse className="h-3.5 w-3.5 text-red-500" />
                      {t.cardHealth}
                    </div>
                    <p className="mt-0.5 text-red-900/80 leading-relaxed">
                      {activePartInfo.healthImpact[lang]}
                    </p>
                  </div>

                  <div className="rounded-xl bg-amber-50/80 p-2.5">
                    <div className="flex items-center gap-1.5 font-semibold text-amber-900">
                      <Zap className="h-3.5 w-3.5 text-amber-600" />
                      {t.cardAcImpact}
                    </div>
                    <p className="mt-0.5 text-amber-900/80 leading-relaxed">
                      {activePartInfo.acImpact[lang]}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onAddSymptoms(activePartSymptoms)}
                  className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all ${
                    isPartAlreadyAdded
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-slate-900 text-white hover:bg-sky-600'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {isPartAlreadyAdded ? t.cardSelectedBtn : t.cardSelectBtn}
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Controls Bar: Explode Slider + Quick Part Pills */}
          <div className="mt-4 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3 sm:w-72">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 whitespace-nowrap">
                  {t.sliderLabel}
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(explodeProgress * 100)}
                  onChange={(e) => setExplodeProgress(Number(e.target.value) / 100)}
                  aria-label={t.sliderLabel}
                  className="explode-slider w-full"
                />
                <span className="w-10 text-right text-xs font-bold tabular-nums text-sky-600">
                  {Math.round(explodeProgress * 100)}%
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {PART_ORDER.map((partId) => {
                  const active = selectedPart === partId;
                  return (
                    <button
                      key={partId}
                      type="button"
                      onClick={() => handleSelectPartFromUI(partId)}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                        active
                          ? 'bg-slate-900 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-700 hover:bg-sky-50 hover:text-sky-700'
                      }`}
                    >
                      {AC_PARTS[partId].shortLabel[lang]}
                    </button>
                  );
                })}
              </div>
            </div>
            <p className="mt-2.5 text-[11px] text-slate-400 sm:hidden text-center">
              {t.orbitHint}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
