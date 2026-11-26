import { Wind, Globe, PhoneCall } from 'lucide-react';
import { Language, TRANSLATIONS } from '../data/content';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
}

export function Navbar({ lang, onChangeLang }: NavbarProps) {
  const t = TRANSLATIONS[lang].nav;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500 text-white shadow-sm shadow-sky-500/30 transition-transform group-hover:scale-105">
            <Wind className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <span className="font-display text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
              AirePuro
            </span>
            <span className="ml-1 text-xs font-semibold uppercase tracking-wider text-sky-600">
              España
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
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

        {/* Right: Lang Switcher + CTA */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className="flex items-center rounded-full border border-slate-200 bg-slate-100/80 p-0.5 text-xs font-semibold"
            role="group"
            aria-label="Language selector"
          >
            <Globe className="ml-1.5 mr-1 hidden h-3.5 w-3.5 text-slate-400 sm:inline" />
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
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-sky-500 px-4 py-2 text-xs font-bold text-white shadow-sm shadow-sky-500/25 hover:bg-sky-600 transition-colors"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            {t.cta}
          </a>
        </div>
      </div>
    </header>
  );
}
