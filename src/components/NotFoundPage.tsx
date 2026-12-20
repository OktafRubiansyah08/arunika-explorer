import { Compass } from 'lucide-react';
import type { AppLanguage } from '../types/expedition';
import { TRANSLATIONS } from '../i18n/translations';

interface NotFoundPageProps {
  language: AppLanguage;
  onNavigateRoute: (hash: string) => void;
}

export function NotFoundPage({ language, onNavigateRoute }: NotFoundPageProps) {
  const t = TRANSLATIONS[language];
  return (
    <div
      data-testid="not-found-page"
      className="min-h-screen bg-[#071C2C] text-white flex items-center justify-center px-6 py-24"
    >
      <div className="max-w-lg text-center space-y-5">
        <Compass className="w-10 h-10 text-[#D8C5A5] mx-auto" aria-hidden="true" />
        <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#D8C5A5]">
          {t.notFound.eyebrow}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl text-white">
          {t.notFound.title}
        </h1>
        <p className="text-sm sm:text-base text-[#E8F0F2]/80 leading-relaxed">
          {t.notFound.subtitle}
        </p>
        <div className="pt-4 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigateRoute('#home')}
            className="min-h-[44px] px-6 py-2.5 bg-white text-[#071C2C] hover:bg-[#D8C5A5] text-xs font-semibold tracking-[0.15em] uppercase cursor-pointer"
          >
            {t.notFound.backHome}
          </button>
          <button
            type="button"
            onClick={() => onNavigateRoute('#explore')}
            className="min-h-[44px] px-6 py-2.5 border border-white/30 text-white hover:bg-white/10 text-xs font-semibold tracking-[0.15em] uppercase cursor-pointer"
          >
            {t.notFound.backExplore}
          </button>
        </div>
      </div>
    </div>
  );
}
