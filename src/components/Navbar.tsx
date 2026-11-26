import { Wind, PhoneCall } from 'lucide-react';
import { Language, TRANSLATIONS } from '../data/content';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
}

export function Navbar({ lang, onChangeLang }: NavbarProps) {
  const t = TRANSLATIONS[lang].nav;

  return (
    <header className="fixed top-0 inset-x-0 z-50 w-full border-b border-slate-200/85 bg-white/92 backdrop-blur-md shadow-xs">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        {/* Top Row: Brand + Language Switcher + CTA */}
        <div className="flex items-center justify-between py-2.5">
          <a href="#" className="flex items-center gap-2 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-500 text-white shadow-sm shadow-sky-500/30">
              <Wind className="h-4 w-4" />
            </div>
            <div className="leading-tight">
              <span className="font-display text-sm sm:text-base font-extrabold tracking-tight text-slate-900">
                AirePuro
              </span>
              <span className="ml-1 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-sky-600">
                España
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#hero-3d" className="hover:text-sky-600 transition-colors">
              {t.anatomy}
            </a>
            <a href="#calculator" className="hover:text-sky-600 transition-colors">
              {t.calculator}
            </a>
            <a href="#process" className="hover:text-sky-600 transition-colors">
              {t.process}
            </a>
            <a href="#coverage" className="hover:text-sky-600 transition-colors">
              {t.coverage}
            </a>
          </nav>

          {/* Language Switcher + CTA */}
          <div className="flex items-center gap-2">
            <div
              className="flex items-center rounded-full border border-slate-200 bg-slate-100/90 p-0.5 text-[11px] font-bold"
              role="group"
              aria-label="Language selector"
            >
              {(['es', 'en', 'ru'] as Language[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  className={`rounded-full px-2 py-1 uppercase transition-all ${
                    lang === code
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <a
              href="#calculator"
              className="inline-flex items-center gap-1 rounded-full bg-sky-500 px-3 py-1.5 text-[11px] sm:text-xs font-bold text-white shadow-sm shadow-sky-500/25 hover:bg-sky-600 transition-colors"
            >
              <PhoneCall className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              <span className="hidden xs:inline sm:inline">{t.cta}</span>
            </a>
          </div>
        </div>

        {/* Mobile Always-Visible Stages/Sections Bar */}
        <nav className="flex md:hidden items-center justify-between gap-1 border-t border-slate-100 py-1.5 overflow-x-auto no-scrollbar text-[11px] font-semibold text-slate-600">
          <a
            href="#hero-3d"
            className="shrink-0 rounded-full px-2.5 py-1 hover:bg-sky-50 hover:text-sky-600 active:bg-sky-100"
          >
            {t.anatomy}
          </a>
          <a
            href="#calculator"
            className="shrink-0 rounded-full px-2.5 py-1 hover:bg-sky-50 hover:text-sky-600 active:bg-sky-100"
          >
            {t.calculator}
          </a>
          <a
            href="#process"
            className="shrink-0 rounded-full px-2.5 py-1 hover:bg-sky-50 hover:text-sky-600 active:bg-sky-100"
          >
            {t.process}
          </a>
          <a
            href="#coverage"
            className="shrink-0 rounded-full px-2.5 py-1 hover:bg-sky-50 hover:text-sky-600 active:bg-sky-100"
          >
            {t.coverage}
          </a>
        </nav>
      </div>
    </header>
  );
}
