import { useCallback, useEffect, useMemo, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExpeditionsSection } from './components/ExpeditionsSection';
import { ExperiencesSection } from './components/ExperiencesSection';
import { PhilosophySection } from './components/PhilosophySection';
import { JournalSection } from './components/JournalSection';
import { ScheduleSection } from './components/ScheduleSection';
import { InquirySection } from './components/InquirySection';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { ExplorePage } from './components/ExplorePage';
import { DestinationDetailPage } from './components/DestinationDetailPage';
import { InteractiveMapPage } from './components/InteractiveMapPage';
import { TripPlannerPage } from './components/TripPlannerPage';
import { JournalPage } from './components/JournalPage';
import { JournalArticlePage } from './components/JournalArticlePage';
import { DashboardPage } from './components/DashboardPage';
import { HelpCenterPage } from './components/HelpCenterPage';
import { NotFoundPage } from './components/NotFoundPage';
import { LeafletMapView } from './components/LeafletMapView';
import { DESTINATIONS, JOURNAL_ARTICLES } from './data/expeditionsData';
import type {
  AppLanguage,
  AppRouteView,
  CurrencyCode,
  Destination,
  ExpeditionCategory,
  JournalArticle,
  PlannedTrip,
  SupportTicket,
  UserSessionProfile,
} from './types/expedition';
import { isSupabaseConfigured, supabase } from './services/supabaseClient';
import {
  appendTicketMessageInSupabase,
  createTicketInSupabase,
  deleteTripInSupabase,
  fetchSupabaseUserData,
  generateId,
  loadCurrencyPreference,
  loadFaqVotes,
  loadGuestDisplayName,
  loadLanguagePreference,
  loadLocalFavorites,
  loadLocalTickets,
  loadLocalTrips,
  saveCurrencyPreference,
  saveFaqVotes,
  saveGuestDisplayName,
  saveLanguagePreference,
  saveLocalFavorites,
  saveLocalTickets,
  saveLocalTrips,
  toggleFavoriteInSupabase,
  upsertTripInSupabase,
  type FaqVoteRecord,
} from './services/platformStore';
import { TRANSLATIONS } from './i18n/translations';

const HOMEPAGE_ANCHORS = new Set([
  '',
  '#home',
  '#hero',
  '#expeditions',
  '#experiences',
  '#our-story',
  '#schedule',
  '#inquiry',
]);

interface ParsedRoute {
  view: AppRouteView;
  slug?: string;
  anchorId?: string;
}

function parseHashRoute(hash: string): ParsedRoute {
  const clean = hash.trim();
  if (!clean || clean === '#' || clean === '#home' || clean === '#hero') {
    return { view: 'home' };
  }
  if (HOMEPAGE_ANCHORS.has(clean)) {
    return { view: 'home', anchorId: clean.slice(1) };
  }
  if (clean === '#explore') return { view: 'explore' };
  if (clean.startsWith('#destination/')) {
    const slug = clean.replace('#destination/', '').trim();
    const exists = DESTINATIONS.some((d) => d.slug === slug);
    return exists ? { view: 'destination', slug } : { view: 'not_found' };
  }
  if (clean === '#map') return { view: 'map' };
  if (clean === '#planner') return { view: 'planner' };
  if (clean === '#journal') return { view: 'journal' };
  if (clean.startsWith('#journal/')) {
    const slug = clean.replace('#journal/', '').trim();
    const exists = JOURNAL_ARTICLES.some((a) => a.slug === slug);
    return exists ? { view: 'article', slug } : { view: 'not_found' };
  }
  if (clean === '#dashboard') return { view: 'dashboard' };
  if (clean === '#help') return { view: 'help' };
  return { view: 'not_found' };
}

export default function App() {
  const [route, setRoute] = useState<ParsedRoute>(() =>
    typeof window !== 'undefined'
      ? parseHashRoute(window.location.hash)
      : { view: 'home' }
  );

  // Localization & currency preferences
  const [language, setLanguage] = useState<AppLanguage>(() =>
    loadLanguagePreference()
  );
  const [currency, setCurrency] = useState<CurrencyCode>(() =>
    loadCurrencyPreference()
  );

  // User workspace & persistence state
  const [sessionProfile, setSessionProfile] = useState<UserSessionProfile>(() => ({
    mode: 'guest',
    userId: 'guest-local',
    email: '',
    fullName: loadGuestDisplayName(),
  }));
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    loadLocalFavorites()
  );
  const [trips, setTrips] = useState<PlannedTrip[]>(() => loadLocalTrips());
  const [tickets, setTickets] = useState<SupportTicket[]>(() =>
    loadLocalTickets()
  );
  const [faqVotes, setFaqVotes] = useState<Record<string, FaqVoteRecord>>(() =>
    loadFaqVotes()
  );

  // Contextual UI state
  const [selectedCategory, setSelectedCategory] =
    useState<ExpeditionCategory>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTripId, setSelectedTripId] = useState<string | null>(null);
  const [plannerPreselectDestId, setPlannerPreselectDestId] = useState<
    string | null
  >(null);
  const [inquiryDestinationId, setInquiryDestinationId] = useState<string>(
    DESTINATIONS[0].id
  );
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);

  const navigateRoute = useCallback((hash: string) => {
    const targetHash = hash.startsWith('#') ? hash : `#${hash}`;
    window.history.pushState(null, '', targetHash);
    const parsed = parseHashRoute(targetHash);
    setRoute(parsed);

    if (!parsed.anchorId) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    window.requestAnimationFrame(() => {
      if (parsed.anchorId) {
        document
          .getElementById(parsed.anchorId)
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute(window.location.hash);
      setRoute(parsed);
      if (!parsed.anchorId) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Optional Supabase Auth session listener
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    const loadCloud = async (userId: string, email: string, fullName: string) => {
      setSessionProfile({
        mode: 'supabase',
        userId,
        email,
        fullName: fullName || email.split('@')[0] || 'Explorer',
      });
      try {
        const cloud = await fetchSupabaseUserData(userId);
        if (cloud) {
          setFavoriteIds(cloud.favorites);
          setTrips(cloud.trips);
          setTickets(cloud.tickets);
        }
      } catch {
        // Keep local data if table hasn't been initialized yet
      }
    };

    supabase.auth.getSession().then(({ data }) => {
      const user = data.session?.user;
      if (user) {
        loadCloud(
          user.id,
          user.email ?? '',
          String(user.user_metadata?.full_name ?? '')
        );
      }
    });

    const { data: subscription } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        const user = session?.user;
        if (user) {
          loadCloud(
            user.id,
            user.email ?? '',
            String(user.user_metadata?.full_name ?? '')
          );
        } else {
          setSessionProfile({
            mode: 'guest',
            userId: 'guest-local',
            email: '',
            fullName: loadGuestDisplayName(),
          });
          setFavoriteIds(loadLocalFavorites());
          setTrips(loadLocalTrips());
          setTickets(loadLocalTickets());
        }
      }
    );

    return () => {
      subscription.subscription.unsubscribe();
    };
  }, []);

  // Scroll state & reveal observer on Homepage
  useEffect(() => {
    const updateScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 40);
      setShowBackToTop(y > 560);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  useEffect(() => {
    if (route.view !== 'home') return;
    const revealEls = document.querySelectorAll('.reveal-section');
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.05 }
    );
    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [route.view]);

  const handleChangeLanguage = (lang: AppLanguage) => {
    setLanguage(lang);
    saveLanguagePreference(lang);
  };

  const handleChangeCurrency = (curr: CurrencyCode) => {
    setCurrency(curr);
    saveCurrencyPreference(curr);
  };

  const handleUpdateGuestName = (name: string) => {
    saveGuestDisplayName(name);
    if (sessionProfile.mode === 'guest') {
      setSessionProfile((prev) => ({
        ...prev,
        fullName: name.trim() || 'Guest Explorer',
      }));
    }
  };

  const handleToggleFavorite = (destId: string) => {
    setFavoriteIds((prev) => {
      const exists = prev.includes(destId);
      const next = exists ? prev.filter((id) => id !== destId) : [...prev, destId];
      if (sessionProfile.mode === 'supabase') {
        toggleFavoriteInSupabase(sessionProfile.userId, destId, !exists).catch(
          () => {}
        );
      } else {
        saveLocalFavorites(next);
      }
      return next;
    });
  };

  const handleSaveTrip = (trip: PlannedTrip) => {
    setTrips((prev) => {
      const exists = prev.some((tr) => tr.id === trip.id);
      const next = exists
        ? prev.map((tr) => (tr.id === trip.id ? trip : tr))
        : [trip, ...prev];
      if (sessionProfile.mode === 'supabase') {
        upsertTripInSupabase(sessionProfile.userId, trip).catch(() => {});
      } else {
        saveLocalTrips(next);
      }
      return next;
    });
  };

  const handleDeleteTrip = (tripId: string) => {
    setTrips((prev) => {
      const next = prev.filter((tr) => tr.id !== tripId);
      if (sessionProfile.mode === 'supabase') {
        deleteTripInSupabase(sessionProfile.userId, tripId).catch(() => {});
      } else {
        saveLocalTrips(next);
      }
      return next;
    });
    if (selectedTripId === tripId) {
      setSelectedTripId(null);
    }
  };

  const handleAddToTrip = (dest: Destination) => {
    setPlannerPreselectDestId(dest.id);
    navigateRoute('#planner');
  };

  const handleOpenDestination = (dest: Destination) => {
    navigateRoute(`#destination/${dest.slug}`);
  };

  const handleOpenArticle = (article: JournalArticle) => {
    navigateRoute(`#journal/${article.slug}`);
  };

  const handleVoteFaq = (faqId: string, vote: 'helpful' | 'not_helpful') => {
    setFaqVotes((prev) => {
      const existing = prev[faqId] ?? { helpful: 0, notHelpful: 0 };
      if (existing.userVote === vote) return prev;
      const nextRecord: FaqVoteRecord = {
        helpful:
          existing.helpful +
          (vote === 'helpful' ? 1 : existing.userVote === 'helpful' ? -1 : 0),
        notHelpful:
          existing.notHelpful +
          (vote === 'not_helpful'
            ? 1
            : existing.userVote === 'not_helpful'
              ? -1
              : 0),
        userVote: vote,
      };
      const next = { ...prev, [faqId]: nextRecord };
      saveFaqVotes(next);
      return next;
    });
  };

  const handleSubmitTicket = (ticket: SupportTicket) => {
    setTickets((prev) => {
      const next = [ticket, ...prev];
      if (sessionProfile.mode === 'supabase') {
        createTicketInSupabase(sessionProfile.userId, ticket).catch(() => {});
      } else {
        saveLocalTickets(next);
      }
      return next;
    });
  };

  const handleReplyTicket = (ticketId: string, body: string) => {
    const newMsg = {
      id: generateId('msg'),
      sender: 'traveler' as const,
      body,
      createdAt: new Date().toISOString(),
    };
    setTickets((prev) => {
      const next = prev.map((tk) =>
        tk.id === ticketId
          ? {
              ...tk,
              updatedAt: newMsg.createdAt,
              messages: [...tk.messages, newMsg],
            }
          : tk
      );
      if (sessionProfile.mode === 'supabase') {
        appendTicketMessageInSupabase(
          sessionProfile.userId,
          ticketId,
          newMsg
        ).catch(() => {});
      } else {
        saveLocalTickets(next);
      }
      return next;
    });
  };

  const activeDestination = useMemo(
    () =>
      route.view === 'destination'
        ? DESTINATIONS.find((d) => d.slug === route.slug) ?? null
        : null,
    [route]
  );

  const activeArticle = useMemo(
    () =>
      route.view === 'article'
        ? JOURNAL_ARTICLES.find((a) => a.slug === route.slug) ?? null
        : null,
    [route]
  );

  const t = TRANSLATIONS[language];

  return (
    <div className="min-h-screen bg-[#071C2C] text-[#071C2C]">
      <Navbar
        currentView={route.view}
        isScrolled={isScrolled}
        language={language}
        onChangeLanguage={handleChangeLanguage}
        onNavigateRoute={navigateRoute}
      />

      <main>
        {route.view === 'home' && (
          <>
            <HeroSection
              language={language}
              onChangeLanguage={handleChangeLanguage}
              onExploreClick={() => navigateRoute('#explore')}
              onPlannerClick={() => navigateRoute('#planner')}
            />

            <div className="reveal-section">
              <ExpeditionsSection
                destinations={DESTINATIONS.slice(0, 6)}
                selectedCategory={selectedCategory}
                searchQuery={searchQuery}
                onSelectCategory={setSelectedCategory}
                onSearchChange={setSearchQuery}
                onExploreDestination={handleOpenDestination}
              />
            </div>

            <div className="reveal-section">
              <ExperiencesSection
                onSelectExperienceCategory={(category) => {
                  setSearchQuery('');
                  setSelectedCategory(category);
                  navigateRoute('#expeditions');
                }}
              />
            </div>

            {/* Interactive Map Preview Band connecting Homepage to OpenStreetMap Explorer */}
            <section
              aria-labelledby="home-map-preview-heading"
              className="reveal-section bg-white text-[#071C2C] py-16 sm:py-20 px-5 sm:px-6 lg:px-8 border-t border-[#071C2C]/10"
            >
              <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 space-y-4">
                  <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#103E57]">
                    {t.map.eyebrow}
                  </p>
                  <h2
                    id="home-map-preview-heading"
                    className="font-display text-3xl sm:text-4xl text-[#071C2C] leading-[1.15]"
                  >
                    {t.map.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#071C2C]/80 leading-relaxed">
                    {t.map.subtitle}
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => navigateRoute('#map')}
                      className="min-h-[44px] px-6 py-3 bg-[#071C2C] text-white hover:bg-[#103E57] text-xs font-semibold tracking-[0.15em] uppercase cursor-pointer"
                    >
                      Open Interactive Map
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateRoute('#explore')}
                      className="min-h-[44px] px-6 py-3 border border-[#071C2C]/25 text-[#071C2C] hover:bg-[#E8F0F2] text-xs font-semibold tracking-[0.15em] uppercase cursor-pointer"
                    >
                      All 9 Destinations
                    </button>
                  </div>
                </div>
                <div className="lg:col-span-7">
                  <LeafletMapView
                    destinations={DESTINATIONS}
                    heightClassName="h-[340px]"
                    center={[-2.0, 118.0]}
                    zoom={3}
                    onSelectDestination={handleOpenDestination}
                  />
                </div>
              </div>
            </section>

            <div className="reveal-section">
              <PhilosophySection />
            </div>

            <div className="reveal-section">
              <JournalSection onOpenArticle={handleOpenArticle} />
            </div>

            <div className="reveal-section">
              <ScheduleSection
                destinations={DESTINATIONS.slice(0, 6)}
                onSelectForInquiry={(destId) => {
                  setInquiryDestinationId(destId);
                  navigateRoute('#inquiry');
                }}
                onViewDestination={handleOpenDestination}
              />
            </div>

            <div className="reveal-section">
              <InquirySection
                destinations={DESTINATIONS}
                preselectedDestinationId={inquiryDestinationId}
              />
            </div>
          </>
        )}

        {route.view === 'explore' && (
          <ExplorePage
            destinations={DESTINATIONS}
            favoriteIds={favoriteIds}
            language={language}
            onToggleFavorite={handleToggleFavorite}
            onOpenDestination={handleOpenDestination}
            onAddToTrip={handleAddToTrip}
          />
        )}

        {route.view === 'destination' && activeDestination && (
          <DestinationDetailPage
            destination={activeDestination}
            allDestinations={DESTINATIONS}
            favoriteIds={favoriteIds}
            language={language}
            onBackToExplore={() => navigateRoute('#explore')}
            onToggleFavorite={handleToggleFavorite}
            onAddToTrip={handleAddToTrip}
            onOpenDestination={handleOpenDestination}
            onInquire={(destId) => {
              setInquiryDestinationId(destId);
              navigateRoute('#inquiry');
            }}
          />
        )}

        {route.view === 'map' && (
          <InteractiveMapPage
            destinations={DESTINATIONS}
            language={language}
            onOpenDestination={handleOpenDestination}
            onAddToTrip={handleAddToTrip}
          />
        )}

        {route.view === 'planner' && (
          <TripPlannerPage
            destinations={DESTINATIONS}
            trips={trips}
            selectedTripId={selectedTripId}
            preselectedDestinationId={plannerPreselectDestId}
            language={language}
            currency={currency}
            onChangeCurrency={handleChangeCurrency}
            onSelectTrip={setSelectedTripId}
            onSaveTrip={handleSaveTrip}
            onDeleteTrip={handleDeleteTrip}
            onOpenDestination={handleOpenDestination}
          />
        )}

        {route.view === 'journal' && (
          <JournalPage language={language} onOpenArticle={handleOpenArticle} />
        )}

        {route.view === 'article' && activeArticle && (
          <JournalArticlePage
            article={activeArticle}
            allDestinations={DESTINATIONS}
            onBackToJournal={() => navigateRoute('#journal')}
            onSelectDestination={handleOpenDestination}
            onInquireDestination={(destId) => {
              setInquiryDestinationId(destId);
              navigateRoute('#inquiry');
            }}
          />
        )}

        {route.view === 'dashboard' && (
          <DashboardPage
            destinations={DESTINATIONS}
            trips={trips}
            favoriteIds={favoriteIds}
            tickets={tickets}
            sessionProfile={sessionProfile}
            language={language}
            currency={currency}
            onChangeLanguage={handleChangeLanguage}
            onChangeCurrency={handleChangeCurrency}
            onUpdateGuestName={handleUpdateGuestName}
            onToggleFavorite={handleToggleFavorite}
            onOpenDestination={handleOpenDestination}
            onOpenTripInPlanner={(tripId) => {
              setSelectedTripId(tripId);
              navigateRoute('#planner');
            }}
            onCreateQuickTrip={(dest) => {
              setPlannerPreselectDestId(dest.id);
              navigateRoute('#planner');
            }}
            onSaveTrip={handleSaveTrip}
            onDeleteTrip={handleDeleteTrip}
            onNavigateRoute={navigateRoute}
          />
        )}

        {route.view === 'help' && (
          <HelpCenterPage
            language={language}
            tickets={tickets}
            faqVotes={faqVotes}
            onVoteFaq={handleVoteFaq}
            onSubmitTicket={handleSubmitTicket}
            onReplyTicket={handleReplyTicket}
          />
        )}

        {route.view === 'not_found' && (
          <NotFoundPage language={language} onNavigateRoute={navigateRoute} />
        )}
      </main>

      <Footer
        language={language}
        onChangeLanguage={handleChangeLanguage}
        onNavigateRoute={navigateRoute}
      />

      <BackToTop
        visible={showBackToTop && route.view !== 'dashboard'}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      />
    </div>
  );
}
