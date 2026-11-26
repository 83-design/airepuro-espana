import { motion } from 'framer-motion';
import {
  Check,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  Wind,
} from 'lucide-react';
import {
  Language,
  SYMPTOMS,
  SymptomId,
  TRANSLATIONS,
  UnitType,
} from '../data/content';
import {
  buildWhatsAppUrl,
  calculateAnnualElectricitySavings,
  calculatePrice,
} from '../utils/whatsapp';

interface CalculatorSectionProps {
  lang: Language;
  selectedSymptoms: SymptomId[];
  onToggleSymptom: (id: SymptomId) => void;
  units: number;
  onChangeUnits: (units: number) => void;
  unitType: UnitType;
  onChangeUnitType: (type: UnitType) => void;
  syncedFrom3D: boolean;
}

export function CalculatorSection({
  lang,
  selectedSymptoms,
  onToggleSymptom,
  units,
  onChangeUnits,
  unitType,
  onChangeUnitType,
  syncedFrom3D,
}: CalculatorSectionProps) {
  const t = TRANSLATIONS[lang].calculator;
  const { unitPrice, total, savingsFromDiscount } = calculatePrice(units, unitType);
  const annualSavings = calculateAnnualElectricitySavings(
    units,
    unitType,
    selectedSymptoms
  );
  const whatsappUrl = buildWhatsAppUrl({
    lang,
    units,
    type: unitType,
    symptoms: selectedSymptoms,
  });

  return (
    <section id="calculator" className="py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3.5 py-1 text-xs font-bold text-sky-700 border border-sky-200">
            <Sparkles className="h-3.5 w-3.5 text-sky-500" />
            {t.badge}
          </span>
          <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">{t.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left Column: Step 1 & Step 2 */}
          <div className="space-y-6 lg:col-span-7">
            {/* Step 1: Symptoms */}
            <div className="rounded-3xl border border-slate-200 bg-slate-50/60 p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {t.step1Title}
                </h3>
                {syncedFrom3D && selectedSymptoms.length > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-semibold text-sky-800">
                    <Check className="h-3 w-3" />
                    {t.step1Synced}
                  </span>
                )}
              </div>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {SYMPTOMS.map((symptom) => {
                  const active = selectedSymptoms.includes(symptom.id);
                  return (
                    <button
                      key={symptom.id}
                      type="button"
                      onClick={() => onToggleSymptom(symptom.id)}
                      className={`flex items-start justify-between gap-3 rounded-2xl border p-3.5 text-left transition-all active:scale-[0.99] ${
                        active
                          ? 'border-sky-500 bg-sky-50/90 shadow-sm ring-1 ring-sky-500/30'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-semibold text-slate-900">
                          {symptom.label[lang]}
                        </div>
                        <div
                          className={`mt-0.5 text-xs ${
                            active ? 'text-sky-700 font-medium' : 'text-slate-500'
                          }`}
                        >
                          {symptom.tag[lang]}
                        </div>
                      </div>
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          active
                            ? 'border-sky-500 bg-sky-500 text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {active && <Check className="h-3 w-3" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Units & Type */}
            <div className="rounded-3xl border border-slate-200 bg-slate-50/60 p-5 sm:p-7">
              <h3 className="font-display text-lg font-bold text-slate-900">
                {t.step2Title}
              </h3>

              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                {/* Unit Counter */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                    {t.unitsLabel}
                  </label>
                  <div className="mt-2 grid grid-cols-4 gap-2">
                    {[1, 2, 3, 4].map((num) => {
                      const active = units === num;
                      return (
                        <button
                          key={num}
                          type="button"
                          onClick={() => onChangeUnits(num)}
                          className={`rounded-xl border py-3 text-sm font-bold transition-all ${
                            active
                              ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-sky-300'
                          }`}
                        >
                          {num === 4 ? '4+' : num}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* System Type */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                    {t.typeLabel}
                  </label>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {(['split', 'conductos'] as UnitType[]).map((type) => {
                      const active = unitType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => onChangeUnitType(type)}
                          className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-3 text-xs sm:text-sm font-bold transition-all ${
                            active
                              ? 'border-sky-500 bg-sky-500 text-white shadow-sm'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-sky-300'
                          }`}
                        >
                          <Wind className="h-3.5 w-3.5" />
                          {type === 'split' ? t.splitLabel : t.conductosLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Step 3 Summary + Savings + WhatsApp CTA */}
          <div className="lg:col-span-5">
            <motion.div
              layout
              className="sticky top-24 rounded-3xl bg-slate-900 p-6 sm:p-8 text-white shadow-2xl"
            >
              <div className="text-xs font-bold uppercase tracking-wider text-sky-400">
                {t.step3Title}
              </div>

              <div className="mt-4 flex items-baseline justify-between border-b border-slate-800 pb-5">
                <div>
                  <div className="text-sm text-slate-300">{t.estimatedTotal}</div>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
                      {total}€
                    </span>
                    <span className="text-xs text-slate-400">
                      ({unitPrice}€ {t.perUnit})
                    </span>
                  </div>
                </div>
                {savingsFromDiscount > 0 && (
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-400 border border-emerald-500/30">
                    -{savingsFromDiscount}€
                  </span>
                )}
              </div>

              {savingsFromDiscount > 0 && (
                <div className="mt-3 text-xs font-medium text-emerald-400">
                  ✓ {t.discountApplied}
                </div>
              )}

              {/* Electricity Bill Savings Block */}
              <div className="mt-5 rounded-2xl bg-slate-800/80 border border-slate-700/80 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-bold text-sky-300">
                    <TrendingDown className="h-4 w-4 text-sky-400" />
                    {t.savingsTitle}
                  </div>
                  <span className="font-display text-lg font-extrabold text-white">
                    ~{annualSavings}€
                    <span className="ml-1 text-xs font-normal text-slate-400">
                      {t.savingsPerYear}
                    </span>
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                  {t.savingsDesc}
                </p>
              </div>

              {/* WhatsApp CTA */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-6 py-4 text-base font-extrabold text-slate-950 shadow-lg shadow-emerald-500/25 transition-transform hover:scale-[1.02] hover:bg-[#22c35e] active:scale-[0.99]"
              >
                <MessageCircle className="h-5 w-5 fill-slate-950/10" />
                {t.whatsappCta}
              </a>

              <p className="mt-3 text-center text-xs text-slate-400">
                {t.whatsappNote}
              </p>

              <div className="mt-5 flex items-center justify-center gap-2 border-t border-slate-800 pt-4 text-xs font-medium text-slate-300">
                <ShieldCheck className="h-4 w-4 text-sky-400 shrink-0" />
                <span>{t.warrantyBadge}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
