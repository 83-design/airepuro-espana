import { motion } from 'framer-motion';
import {
  CalendarCheck,
  Droplets,
  Leaf,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
  Wrench,
  Wind,
} from 'lucide-react';
import {
  Language,
  SERVICE_REGIONS,
  SymptomId,
  TRANSLATIONS,
  UnitType,
} from '../data/content';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface SectionsProps {
  lang: Language;
  selectedSymptoms: SymptomId[];
  units: number;
  unitType: UnitType;
}

const PROCESS_ICONS = [ShieldCheck, Wrench, Droplets, Sparkles];
const GUARANTEE_ICONS = [ShieldCheck, CalendarCheck, Leaf];

export function ProcessCoverageTrust({
  lang,
  selectedSymptoms,
  units,
  unitType,
}: SectionsProps) {
  const tProcess = TRANSLATIONS[lang].process;
  const tCoverage = TRANSLATIONS[lang].coverage;
  const tTrust = TRANSLATIONS[lang].trust;
  const tFooter = TRANSLATIONS[lang].footer;
  const floatLabel = TRANSLATIONS[lang].whatsappFloat;

  const whatsappUrl = buildWhatsAppUrl({
    lang,
    units,
    type: unitType,
    symptoms: selectedSymptoms,
  });

  return (
    <>
      {/* 4-Step Process */}
      <section id="process" className="py-16 sm:py-24 bg-slate-50 border-t border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-bold text-slate-700 border border-slate-200 shadow-sm">
              {tProcess.badge}
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {tProcess.title}
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              {tProcess.subtitle}
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {tProcess.steps.map((step, index) => {
              const Icon = PROCESS_ICONS[index];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: index * 0.08 }}
                  className="relative rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-display text-3xl font-extrabold text-slate-100">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-base font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Coverage Area */}
      <section id="coverage" className="py-16 sm:py-20 bg-white border-t border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3.5 py-1 text-xs font-bold text-sky-700 border border-sky-200">
                <MapPin className="h-3.5 w-3.5 text-sky-500" />
                {tCoverage.badge}
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {tCoverage.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                {tCoverage.subtitle}
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SERVICE_REGIONS.map((region) => (
              <div
                key={region.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition-colors hover:border-sky-300 hover:bg-sky-50/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg font-bold text-slate-900">
                      {region.name}
                    </span>
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">{region.province}</div>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-sky-700">
                  <span>{tCoverage.available}:</span>
                  <span>{region.responseTime[lang]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Reviews */}
      <section className="py-16 sm:py-24 bg-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full bg-sky-500/15 px-3.5 py-1 text-xs font-bold text-sky-300 border border-sky-500/30">
              {tTrust.badge}
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight sm:text-4xl">
              {tTrust.title}
            </h2>
          </div>

          {/* 3 Guarantees */}
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {tTrust.guarantees.map((g, idx) => {
              const Icon = GUARANTEE_ICONS[idx];
              return (
                <div
                  key={idx}
                  className="rounded-3xl border border-slate-800 bg-slate-800/50 p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-white">
                    {g.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                    {g.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* 3 Reviews */}
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {tTrust.reviews.map((review, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-3xl border border-slate-800 bg-slate-950/60 p-6"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="h-4 w-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-slate-200 leading-relaxed">
                    “{review.text}”
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3 text-xs">
                  <span className="font-bold text-white">{review.name}</span>
                  <span className="text-slate-400">{review.city}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-10 text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500 text-white">
              <Wind className="h-4 w-4" />
            </div>
            <div>
              <span className="font-display text-sm font-bold text-white">
                AirePuro España
              </span>
              <p className="text-xs text-slate-400">{tFooter.tagline}</p>
            </div>
          </div>

          <div className="text-center text-xs sm:text-right">
            <div className="font-medium text-slate-300">{tFooter.schedule}</div>
            <div className="mt-1">
              © {new Date().getFullYear()} AirePuro España. {tFooter.rights}
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={floatLabel}
        className="fixed right-4 bottom-4 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-extrabold text-slate-950 shadow-xl shadow-emerald-600/30 transition-transform hover:scale-105 active:scale-95 sm:right-6 sm:bottom-6"
      >
        <MessageCircle className="h-5 w-5 fill-slate-950/10" />
        <span className="hidden sm:inline">{floatLabel}</span>
      </a>
    </>
  );
}
