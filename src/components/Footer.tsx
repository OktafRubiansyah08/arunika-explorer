import { useState, type FormEvent } from 'react';
import { ExternalLink, Globe, X } from 'lucide-react';
import { PHOTO_ASSETS } from '../data/expeditionsData';
import type { AppLanguage } from '../types/expedition';
import { TRANSLATIONS } from '../i18n/translations';
import { isValidEmail } from '../utils/expeditionsLogic';

interface FooterProps {
  language: AppLanguage;
  onChangeLanguage: (lang: AppLanguage) => void;
  onNavigateRoute: (hash: string) => void;
}

const FORMSPREE_ENDPOINT = (
  import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined
)?.trim();

export function Footer({
  language,
  onChangeLanguage,
  onNavigateRoute,
}: FooterProps) {
  const [creditsOpen, setCreditsOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<{
    type: 'error' | 'configured_sent' | 'unconfigured';
    message: string;
  } | null>(null);
  const [isSending, setIsSending] = useState(false);

  const uniquePhotos = Object.values(PHOTO_ASSETS);
  const t = TRANSLATIONS[language];

  const handleNewsletterSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(newsletterEmail)) {
      setNewsletterStatus({
        type: 'error',
        message:
          language === 'id'
            ? 'Masukkan alamat email yang valid.'
            : 'Please enter a valid email address.',
      });
      return;
    }

    if (FORMSPREE_ENDPOINT) {
      setIsSending(true);
      try {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            type: 'newsletter_subscription',
            email: newsletterEmail.trim(),
          }),
        });
        if (!res.ok) throw new Error('Request failed');
        setNewsletterStatus({
          type: 'configured_sent',
          message:
            language === 'id'
              ? 'Email langganan Anda berhasil dikirim melalui layanan Formspree.'
              : 'Your newsletter subscription request was transmitted via Formspree.',
        });
        setNewsletterEmail('');
      } catch {
        setNewsletterStatus({
          type: 'error',
          message:
            language === 'id'
              ? 'Gagal menghubungi Formspree. Periksa konfigurasi endpoint.'
              : 'Unable to reach Formspree endpoint right now.',
        });
      } finally {
        setIsSending(false);
      }
      return;
    }

    setNewsletterStatus({
      type: 'unconfigured',
      message:
        language === 'id'
          ? 'Layanan email tidak terhubung (VITE_FORMSPREE_ENDPOINT belum diatur). Tidak ada email yang dikirim secara otomatis.'
          : 'No email mailing service connected (VITE_FORMSPREE_ENDPOINT not configured). No subscription email was sent.',
    });
  };

  return (
    <>
      <footer className="bg-[#071C2C] text-white border-t border-white/10 py-16 px-5 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="md:col-span-4 space-y-4">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateRoute('#home');
                }}
                className="font-display text-lg tracking-[0.2em] uppercase text-white inline-block"
              >
                ARUNIKA EXPLORER
              </a>
              <p className="text-sm text-[#E8F0F2]/75 max-w-sm leading-relaxed">
                {language === 'id'
                  ? 'Platform penemuan destinasi dan perencanaan perjalanan berbasis data nyata untuk kepulauan Indonesia dan dunia.'
                  : 'Authentic destination discovery, OpenStreetMap cartography, and custom itinerary planning across Indonesia and select global destinations.'}
              </p>

              <div className="pt-2 flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#D8C5A5]">
                  <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.nav.languageLabel}:</span>
                </span>
                <div className="inline-flex border border-white/20 p-0.5">
                  <button
                    type="button"
                    onClick={() => onChangeLanguage('en')}
                    className={`px-2.5 py-1 text-xs font-semibold uppercase cursor-pointer ${
                      language === 'en' ? 'bg-white text-[#071C2C]' : 'text-white/75 hover:text-white'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeLanguage('id')}
                    className={`px-2.5 py-1 text-xs font-semibold uppercase cursor-pointer ${
                      language === 'id' ? 'bg-white text-[#071C2C]' : 'text-white/75 hover:text-white'
                    }`}
                  >
                    ID
                  </button>
                </div>
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D8C5A5]">
                Platform
              </h3>
              <ul className="space-y-2 text-sm text-[#E8F0F2]/80">
                <li>
                  <a
                    href="#explore"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateRoute('#explore');
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {t.nav.explore}
                  </a>
                </li>
                <li>
                  <a
                    href="#map"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateRoute('#map');
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {t.nav.map}
                  </a>
                </li>
                <li>
                  <a
                    href="#planner"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateRoute('#planner');
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {t.nav.planner}
                  </a>
                </li>
                <li>
                  <a
                    href="#journal"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateRoute('#journal');
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {t.nav.journal}
                  </a>
                </li>
                <li>
                  <a
                    href="#dashboard"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateRoute('#dashboard');
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {t.nav.dashboard}
                  </a>
                </li>
                <li>
                  <a
                    href="#help"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateRoute('#help');
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {t.nav.help}
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-5 space-y-4">
              <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D8C5A5]">
                {language === 'id' ? 'Pembaruan & Atribusi Media' : 'Field Notes & Attribution'}
              </h3>
              <form onSubmit={handleNewsletterSubmit} noValidate className="flex flex-col sm:flex-row gap-2">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email for field dispatches
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    setNewsletterStatus(null);
                  }}
                  placeholder={language === 'id' ? 'Email Anda...' : 'Enter email for updates...'}
                  className="flex-1 min-h-[44px] px-3.5 py-2 text-sm bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-[#D8C5A5]"
                />
                <button
                  type="submit"
                  disabled={isSending}
                  className="min-h-[44px] px-5 py-2 bg-[#D8C5A5] text-[#071C2C] hover:bg-white transition-colors text-xs font-semibold tracking-[0.14em] uppercase whitespace-nowrap cursor-pointer"
                >
                  {language === 'id' ? 'Daftar' : 'Subscribe'}
                </button>
              </form>
              {newsletterStatus && (
                <p
                  role="status"
                  className={`text-xs leading-relaxed ${
                    newsletterStatus.type === 'error'
                      ? 'text-red-300'
                      : 'text-[#D8C5A5]'
                  }`}
                >
                  {newsletterStatus.message}
                </p>
              )}

              <div className="pt-2 space-y-1.5 text-sm text-[#E8F0F2]/75">
                <p>concierge@arunikaexplorer.com</p>
                <button
                  type="button"
                  onClick={() => setCreditsOpen(true)}
                  className="text-xs font-medium tracking-[0.14em] uppercase text-[#D8C5A5] hover:text-white underline underline-offset-4 cursor-pointer py-1"
                >
                  {language === 'id'
                    ? `Sumber Foto & Lisensi (${uniquePhotos.length})`
                    : `Photography Sources & Licenses (${uniquePhotos.length})`}
                </button>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#E8F0F2]/60">
            <p>© 2026 Arunika Explorer. Authentic Wikimedia Commons & OpenStreetMap Data.</p>
            <p>All verified geographical sources attributed per entry.</p>
          </div>
        </div>
      </footer>

      {creditsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="credits-modal-title"
          className="fixed inset-0 z-50 bg-[#071C2C]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => setCreditsOpen(false)}
        >
          <div
            className="bg-white text-[#071C2C] w-full max-w-3xl max-h-[85vh] overflow-y-auto p-6 sm:p-8 border border-[#071C2C]/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#071C2C]/10">
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#103E57]">
                  Authentic Media Attribution
                </p>
                <h2
                  id="credits-modal-title"
                  className="font-display text-2xl text-[#071C2C] mt-1"
                >
                  Photography Sources & Licenses ({uniquePhotos.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCreditsOpen(false)}
                aria-label="Close photography credits"
                className="w-11 h-11 inline-flex items-center justify-center text-[#071C2C] hover:bg-[#E8F0F2] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ul className="divide-y divide-[#071C2C]/10 mt-4">
              {uniquePhotos.map((photo) => (
                <li
                  key={photo.sourceUrl}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm"
                >
                  <div>
                    <p className="font-medium text-[#071C2C]">{photo.caption}</p>
                    <p className="text-xs text-[#103E57]">
                      Photographer: {photo.photographer} · License: {photo.license}
                    </p>
                  </div>
                  <a
                    href={photo.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#103E57] hover:text-[#071C2C] underline shrink-0"
                  >
                    <span>Source</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
