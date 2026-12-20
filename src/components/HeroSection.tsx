import { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { HERO_PHOTO } from '../data/expeditionsData';
import type { AppLanguage } from '../types/expedition';
import { TRANSLATIONS } from '../i18n/translations';

interface HeroSectionProps {
  language: AppLanguage;
  onChangeLanguage: (lang: AppLanguage) => void;
  onExploreClick: () => void;
  onPlannerClick: () => void;
}

export function HeroSection({
  language,
  onChangeLanguage,
  onExploreClick,
  onPlannerClick,
}: HeroSectionProps) {
  const t = TRANSLATIONS[language];
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 900);
        setParallaxOffset(y * 0.14);
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="hero"
      aria-label="Arunika Explorer Introduction"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#071C2C] flex items-center justify-center"
    >
      <div
        className="absolute inset-0 bg-gradient-to-br from-[#071C2C] via-[#103E57] to-[#071C2C]"
        aria-hidden="true"
      />

      {!imageFailed && (
        <img
          src={HERO_PHOTO.src}
          alt={HERO_PHOTO.alt}
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
          style={{
            transform: `translate3d(0, ${parallaxOffset}px, 0) scale(1.06)`,
          }}
          className="absolute inset-0 w-full h-full object-cover object-center sm:object-[50%_45%] will-change-transform"
        />
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#071C2C]/75 via-[#071C2C]/45 to-[#071C2C]/85"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center pt-24 pb-20">
        <p className="animate-hero-sub text-[11px] sm:text-xs font-medium tracking-[0.22em] sm:tracking-[0.26em] uppercase text-[#D8C5A5] mb-4 sm:mb-5">
          {t.hero.eyebrow}
        </p>

        <h1
          className="animate-hero-title font-display text-white font-normal tracking-[-0.015em] leading-[1.1] text-balance mx-auto"
          style={{ fontSize: 'clamp(2.2rem, 5.2vw, 4.35rem)' }}
        >
          {t.hero.title}
        </h1>

        <p className="animate-hero-sub mt-5 sm:mt-6 text-sm sm:text-base md:text-lg text-[#E8F0F2] max-w-md sm:max-w-xl mx-auto leading-relaxed font-normal">
          {t.hero.subtitle}
        </p>

        <div className="animate-hero-cta mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onExploreClick}
            className="inline-flex items-center justify-center min-h-[48px] bg-white text-[#071C2C] hover:bg-[#D8C5A5] transition-colors duration-200 px-7 sm:px-8 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8C5A5]"
          >
            {t.hero.ctaPrimary}
          </button>

          <button
            type="button"
            onClick={onPlannerClick}
            className="inline-flex items-center justify-center min-h-[48px] border border-white/55 text-white hover:bg-white hover:text-[#071C2C] transition-colors duration-200 px-7 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8C5A5]"
          >
            {t.hero.ctaSecondary}
          </button>
        </div>
      </div>

      <div className="absolute bottom-5 inset-x-6 z-10 flex items-center justify-between text-[11px] text-white/80">
        <span className="hidden md:inline tracking-wide">
          Photo: {HERO_PHOTO.photographer} ({HERO_PHOTO.license})
        </span>

        <a
          href="#expeditions"
          onClick={(e) => {
            e.preventDefault();
            document
              .getElementById('expeditions')
              ?.scrollIntoView({ behavior: 'smooth' });
          }}
          aria-label="Scroll to Featured Expeditions"
          className="mx-auto md:mx-0 inline-flex items-center gap-2 text-white/85 hover:text-[#D8C5A5] transition-colors duration-200 py-2 px-3"
        >
          <span className="tracking-[0.22em] uppercase">{t.hero.scrollLabel}</span>
          <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
        </a>

        <div className="hidden md:inline-flex items-center border border-white/25 bg-[#071C2C]/60 p-0.5">
          <button
            type="button"
            onClick={() => onChangeLanguage('en')}
            className={`px-2 py-1 text-[11px] font-semibold cursor-pointer ${
              language === 'en' ? 'bg-white text-[#071C2C]' : 'text-white/80'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => onChangeLanguage('id')}
            className={`px-2 py-1 text-[11px] font-semibold cursor-pointer ${
              language === 'id' ? 'bg-white text-[#071C2C]' : 'text-white/80'
            }`}
          >
            ID
          </button>
        </div>
      </div>
    </section>
  );
}
