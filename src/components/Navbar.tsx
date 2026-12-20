import { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import type { AppLanguage, AppRouteView } from '../types/expedition';
import { TRANSLATIONS } from '../i18n/translations';

export interface TopNavItem {
  id: string;
  route: AppRouteView;
  labelKey: 'explore' | 'map' | 'planner' | 'journal' | 'help';
  href: string;
}

export const TOP_NAV_ITEMS: TopNavItem[] = [
  { id: 'explore', route: 'explore', labelKey: 'explore', href: '#explore' },
  { id: 'map', route: 'map', labelKey: 'map', href: '#map' },
  { id: 'planner', route: 'planner', labelKey: 'planner', href: '#planner' },
  { id: 'journal', route: 'journal', labelKey: 'journal', href: '#journal' },
  { id: 'help', route: 'help', labelKey: 'help', href: '#help' },
];

interface NavbarProps {
  currentView: AppRouteView;
  isScrolled: boolean;
  language: AppLanguage;
  onChangeLanguage: (lang: AppLanguage) => void;
  onNavigateRoute: (hash: string) => void;
}

export function Navbar({
  currentView,
  isScrolled,
  language,
  onChangeLanguage,
  onNavigateRoute,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[language];

  const solidHeader = currentView !== 'home' || isScrolled || mobileOpen;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleSelect = (hash: string) => {
    setMobileOpen(false);
    onNavigateRoute(hash);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          solidHeader
            ? 'bg-[#071C2C]/95 backdrop-blur-md border-b border-white/10 shadow-sm'
            : 'bg-gradient-to-b from-[#071C2C]/75 via-[#071C2C]/30 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-6 xl:gap-8">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleSelect('#home');
            }}
            className="font-display text-sm sm:text-base lg:text-lg tracking-[0.2em] uppercase text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8C5A5]"
          >
            ARUNIKA EXPLORER
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-8"
          >
            {TOP_NAV_ITEMS.map((item) => {
              const isActive =
                currentView === item.route ||
                (item.route === 'journal' && currentView === 'article') ||
                (item.route === 'explore' && currentView === 'destination');

              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect(item.href);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1.5 text-[11px] xl:text-xs font-medium tracking-[0.16em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8C5A5] ${
                    isActive ? 'text-[#D8C5A5]' : 'text-white/90 hover:text-white'
                  }`}
                >
                  {t.nav[item.labelKey]}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-px bg-[#D8C5A5] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#dashboard"
              onClick={(e) => {
                e.preventDefault();
                handleSelect('#dashboard');
              }}
              className={`hidden lg:inline-flex items-center justify-center transition-colors duration-200 px-4 xl:px-5 py-2.5 text-[11px] font-semibold tracking-[0.15em] uppercase whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8C5A5] ${
                currentView === 'dashboard'
                  ? 'bg-[#D8C5A5] text-[#071C2C]'
                  : 'bg-white text-[#071C2C] hover:bg-[#D8C5A5]'
              }`}
            >
              {t.nav.dashboard}
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-white hover:text-[#D8C5A5] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D8C5A5]"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile and Tablet Navigation"
          className="lg:hidden fixed inset-0 bg-[#071C2C] z-50 flex flex-col justify-between overflow-y-auto"
        >
          <div className="flex items-center justify-between h-16 md:h-20 px-5 sm:px-6 border-b border-white/10 shrink-0">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleSelect('#home');
              }}
              className="font-display text-sm sm:text-base tracking-[0.2em] uppercase text-white whitespace-nowrap"
            >
              ARUNIKA EXPLORER
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label={t.nav.closeMenu}
              className="inline-flex items-center justify-center w-11 h-11 text-white hover:text-[#D8C5A5] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D8C5A5]"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 flex flex-col justify-between px-6 sm:px-10 py-6">
            <nav
              aria-label="Mobile Navigation Links"
              className="flex flex-col gap-2 my-auto py-4"
            >
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect('#home');
                }}
                className={`font-display text-2xl sm:text-3xl tracking-wide py-2.5 min-h-[48px] flex items-center border-b border-white/10 transition-colors ${
                  currentView === 'home' ? 'text-[#D8C5A5]' : 'text-white hover:text-[#D8C5A5]'
                }`}
              >
                {t.nav.home}
              </a>

              {TOP_NAV_ITEMS.map((item) => {
                const isActive = currentView === item.route;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleSelect(item.href);
                    }}
                    className={`font-display text-2xl sm:text-3xl tracking-wide py-2.5 min-h-[48px] flex items-center border-b border-white/10 transition-colors ${
                      isActive ? 'text-[#D8C5A5]' : 'text-white hover:text-[#D8C5A5]'
                    }`}
                  >
                    {t.nav[item.labelKey]}
                  </a>
                );
              })}
            </nav>

            <div className="pt-6 border-t border-white/15 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 text-xs tracking-wider uppercase text-[#E8F0F2]/80">
                  <Globe className="w-4 h-4 text-[#D8C5A5]" aria-hidden="true" />
                  <span>{t.nav.languageLabel}</span>
                </span>
                <div className="inline-flex border border-white/25 bg-[#103E57]/40 p-1">
                  <button
                    type="button"
                    onClick={() => onChangeLanguage('en')}
                    className={`px-3 py-1.5 text-xs font-semibold tracking-wider uppercase cursor-pointer ${
                      language === 'en' ? 'bg-white text-[#071C2C]' : 'text-white/80'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeLanguage('id')}
                    className={`px-3 py-1.5 text-xs font-semibold tracking-wider uppercase cursor-pointer ${
                      language === 'id' ? 'bg-white text-[#071C2C]' : 'text-white/80'
                    }`}
                  >
                    ID
                  </button>
                </div>
              </div>

              <a
                href="#dashboard"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect('#dashboard');
                }}
                className="w-full min-h-[48px] inline-flex items-center justify-center bg-white text-[#071C2C] hover:bg-[#D8C5A5] transition-colors px-6 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase"
              >
                {t.nav.dashboard}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
