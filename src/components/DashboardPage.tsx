import { useMemo, useRef, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Compass,
  Globe,
  Heart,
  HelpCircle,
  History,
  LayoutDashboard,
  LogOut,
  Map as MapIcon,
  MapPin,
  Plus,
  PlusCircle,
  Search,
  Trash2,
  User,
  X,
} from 'lucide-react';
import type {
  AppLanguage,
  CurrencyCode,
  Destination,
  PlannedTrip,
  SupportTicket,
  UserSessionProfile,
} from '../types/expedition';
import { TRANSLATIONS } from '../i18n/translations';
import { generateId } from '../services/platformStore';
import { isSupabaseConfigured, supabase } from '../services/supabaseClient';
import {
  buildCalendarMonthGrid,
  classifyTripStatus,
  formatDisplayDateRange,
  isValidEmail,
  stepYearMonth,
  validateTripInput,
} from '../utils/expeditionsLogic';
import { LeafletMapView } from './LeafletMapView';

type DashboardTab = 'overview' | 'trips' | 'past' | 'favorites' | 'map' | 'settings';

interface DashboardPageProps {
  destinations: Destination[];
  trips: PlannedTrip[];
  favoriteIds: string[];
  tickets: SupportTicket[];
  sessionProfile: UserSessionProfile;
  language: AppLanguage;
  currency: CurrencyCode;
  onChangeLanguage: (lang: AppLanguage) => void;
  onChangeCurrency: (curr: CurrencyCode) => void;
  onUpdateGuestName: (name: string) => void;
  onToggleFavorite: (destId: string) => void;
  onOpenDestination: (dest: Destination) => void;
  onOpenTripInPlanner: (tripId: string) => void;
  onCreateQuickTrip: (dest: Destination) => void;
  onSaveTrip: (trip: PlannedTrip) => void;
  onDeleteTrip: (tripId: string) => void;
  onNavigateRoute: (hash: string) => void;
}

const WEEKDAY_HEADERS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] as const;

export function DashboardPage({
  destinations,
  trips,
  favoriteIds,
  tickets,
  sessionProfile,
  language,
  currency,
  onChangeLanguage,
  onChangeCurrency,
  onUpdateGuestName,
  onToggleFavorite,
  onOpenDestination,
  onOpenTripInPlanner,
  onCreateQuickTrip,
  onSaveTrip,
  onDeleteTrip,
  onNavigateRoute,
}: DashboardPageProps) {
  const t = TRANSLATIONS[language];
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMapDestId, setSelectedMapDestId] = useState<string | null>(null);
  const [guestNameInput, setGuestNameInput] = useState(sessionProfile.fullName);

  // Create New Trip right-panel state (matches TREKER floating panel + calendar)
  const tripTitleInputRef = useRef<HTMLInputElement | null>(null);
  const now = new Date();
  const [tripTitle, setTripTitle] = useState('');
  const [selectedDestIds, setSelectedDestIds] = useState<string[]>([
    destinations[0]?.id ?? 'raja-ampat',
  ]);
  const [pickerDestId, setPickerDestId] = useState<string>(
    destinations[0]?.id ?? 'raja-ampat'
  );
  const [calYear, setCalYear] = useState(now.getUTCFullYear());
  const [calMonth, setCalMonth] = useState(now.getUTCMonth());
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [travelers, setTravelers] = useState(2);
  const [tripError, setTripError] = useState<string | null>(null);
  const [createdTripBanner, setCreatedTripBanner] = useState<{
    id: string;
    title: string;
  } | null>(null);

  // Supabase Auth form state
  const [authMode, setAuthMode] = useState<'signin' | 'signup' | 'reset'>('signin');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authStatus, setAuthStatus] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const todayIso = new Date().toISOString().split('T')[0];

  const groupedTrips = useMemo(() => {
    const current: PlannedTrip[] = [];
    const upcoming: PlannedTrip[] = [];
    const past: PlannedTrip[] = [];
    for (const trip of trips) {
      const status = classifyTripStatus(trip, todayIso);
      if (status === 'current') current.push(trip);
      else if (status === 'upcoming') upcoming.push(trip);
      else past.push(trip);
    }
    return { current, upcoming, past };
  }, [trips, todayIso]);

  const activeUserTrips = useMemo(
    () => [...groupedTrips.current, ...groupedTrips.upcoming],
    [groupedTrips]
  );

  const filteredDestinations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return destinations;
    return destinations.filter((d) =>
      `${d.name} ${d.province} ${d.country} ${d.category} ${d.shortDescription}`
        .toLowerCase()
        .includes(q)
    );
  }, [destinations, searchQuery]);

  const popularPlaces = useMemo(
    () => filteredDestinations.slice(0, 3),
    [filteredDestinations]
  );

  const favoriteDestinations = useMemo(
    () => destinations.filter((d) => favoriteIds.includes(d.id)),
    [destinations, favoriteIds]
  );

  const highlightedMapIds = useMemo(() => {
    const tripDestIds = activeUserTrips.map((tr) => tr.destinationId);
    return Array.from(new Set([...tripDestIds, ...selectedDestIds]));
  }, [activeUserTrips, selectedDestIds]);

  const calendarCells = useMemo(
    () => buildCalendarMonthGrid(calYear, calMonth),
    [calYear, calMonth]
  );

  const calendarMonthLabel = useMemo(() => {
    const fmt = new Intl.DateTimeFormat(language === 'id' ? 'id-ID' : 'en-US', {
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    });
    return fmt.format(new Date(Date.UTC(calYear, calMonth, 1)));
  }, [calYear, calMonth, language]);

  const primarySelectedDest =
    destinations.find((d) => d.id === selectedDestIds[0]) ?? destinations[0];

  const handleSelectCalendarDay = (isoDate: string) => {
    setTripError(null);
    if (!startDate || (startDate && endDate)) {
      setStartDate(isoDate);
      setEndDate('');
      return;
    }
    if (isoDate < startDate) {
      setEndDate(startDate);
      setStartDate(isoDate);
    } else {
      setEndDate(isoDate);
    }
  };

  const handleAddLocationChip = (destId: string) => {
    setPickerDestId(destId);
    if (!selectedDestIds.includes(destId)) {
      setSelectedDestIds((prev) => [...prev.slice(0, 2), destId]);
    }
  };

  const handleRemoveLocationChip = (destId: string) => {
    setSelectedDestIds((prev) => prev.filter((id) => id !== destId));
  };

  const handleCreateTripSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTripError(null);
    setCreatedTripBanner(null);

    const primaryId = selectedDestIds[0] ?? pickerDestId ?? '';
    const errors = validateTripInput({
      title: tripTitle,
      destinationId: primaryId,
      startDate,
      endDate: endDate || startDate,
      travelers,
    });

    if (Object.keys(errors).length > 0) {
      setTripError(
        errors.title ||
          errors.destinationId ||
          errors.startDate ||
          errors.endDate ||
          errors.travelers ||
          'Complete required trip details.'
      );
      return;
    }

    const dest = destinations.find((d) => d.id === primaryId);
    const secondaryNames = selectedDestIds
      .slice(1)
      .map((id) => destinations.find((d) => d.id === id)?.name)
      .filter(Boolean);

    const effectiveEnd = endDate || startDate;
    const starterStops = (dest?.suggestedItinerary ?? []).slice(0, 2).map((dayPlan, idx) => ({
      id: generateId('stop'),
      dayNumber: dayPlan.day,
      sortOrder: idx + 1,
      title: dayPlan.title,
      timeLabel: 'Flexible',
      notes: dayPlan.activities.join(' · '),
    }));

    const newTrip: PlannedTrip = {
      id: generateId('trip'),
      title: tripTitle.trim(),
      destinationId: primaryId,
      startDate,
      endDate: effectiveEnd,
      travelers,
      notes:
        secondaryNames.length > 0
          ? `Additional waypoints: ${secondaryNames.join(', ')}`
          : '',
      itinerary: starterStops,
      budgetItems: [],
      updatedAt: new Date().toISOString(),
    };

    onSaveTrip(newTrip);
    setCreatedTripBanner({ id: newTrip.id, title: newTrip.title });
    setTripTitle('');
    setStartDate('');
    setEndDate('');
  };

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthStatus(null);
    if (!supabase) return;
    if (!isValidEmail(authEmail)) {
      setAuthError('Enter a valid email address.');
      return;
    }

    setAuthLoading(true);
    try {
      if (authMode === 'reset') {
        const { error } = await supabase.auth.resetPasswordForEmail(authEmail.trim());
        if (error) throw error;
        setAuthStatus('Password reset link sent if an account exists for that email.');
      } else if (authMode === 'signup') {
        if (authPassword.length < 6) {
          setAuthError('Password must be at least 6 characters.');
          setAuthLoading(false);
          return;
        }
        const { error } = await supabase.auth.signUp({
          email: authEmail.trim(),
          password: authPassword,
          options: { data: { full_name: authName.trim() } },
        });
        if (error) throw error;
        setAuthStatus(
          'Account registration initiated. Check your inbox if email confirmation is enabled.'
        );
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: authEmail.trim(),
          password: authPassword,
        });
        if (error) throw error;
        setAuthStatus('Signed in cleanly.');
      }
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    } else {
      setActiveTab('settings');
    }
  };

  const sidebarPrimaryItems = [
    {
      id: 'overview',
      label: language === 'id' ? 'Dasbor' : 'Dashboard',
      icon: LayoutDashboard,
      active: activeTab === 'overview',
      onClick: () => setActiveTab('overview'),
    },
    {
      id: 'create',
      label: language === 'id' ? 'Buat Rencana' : 'Create Trip',
      icon: PlusCircle,
      active: false,
      onClick: () => {
        setActiveTab('overview');
        window.requestAnimationFrame(() => {
          tripTitleInputRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
          });
          tripTitleInputRef.current?.focus();
        });
      },
    },
    {
      id: 'trips',
      label: language === 'id' ? 'Perjalanan Aktif' : 'Current Trips',
      icon: MapPin,
      active: activeTab === 'trips',
      onClick: () => setActiveTab('trips'),
    },
    {
      id: 'past',
      label: language === 'id' ? 'Riwayat Lalu' : 'Past Trips',
      icon: History,
      active: activeTab === 'past',
      onClick: () => setActiveTab('past'),
    },
    {
      id: 'favorites',
      label: language === 'id' ? 'Favorit' : 'Favourites',
      icon: Heart,
      active: activeTab === 'favorites',
      onClick: () => setActiveTab('favorites'),
    },
    {
      id: 'browse',
      label: language === 'id' ? 'Jelajahi' : 'Browse',
      icon: Search,
      active: false,
      onClick: () => onNavigateRoute('#explore'),
    },
  ];

  // Build Current Trips 3-card row (saved active trips first, supplemented transparently by Suggested Route previews)
  const currentTripCards = useMemo(() => {
    const userCards = activeUserTrips.slice(0, 3).map((tr) => {
      const dest = destinations.find((d) => d.id === tr.destinationId) ?? destinations[0];
      return {
        key: tr.id,
        title: tr.title,
        subtitle: formatDisplayDateRange(tr.startDate, tr.endDate, language),
        image: dest.image,
        isSavedTrip: true,
        onClick: () => onOpenTripInPlanner(tr.id),
      };
    });

    if (userCards.length >= 3) return userCards;

    const usedDestIds = new Set(userCards.map((_, i) => activeUserTrips[i]?.destinationId));
    const suggestions = destinations
      .filter((d) => !usedDestIds.has(d.id))
      .slice(0, 3 - userCards.length)
      .map((dest) => ({
        key: `suggested-${dest.id}`,
        title: dest.name,
        subtitle: `${language === 'id' ? 'Rute Saran' : 'Suggested'} · ${dest.bestVisitingPeriod}`,
        image: dest.image,
        isSavedTrip: false,
        onClick: () => onOpenDestination(dest),
      }));

    return [...userCards, ...suggestions];
  }, [activeUserTrips, destinations, language, onOpenDestination, onOpenTripInPlanner]);

  return (
    <div
      data-testid="dashboard-page"
      className="min-h-screen bg-[#F4F7FA] text-[#071C2C] pt-16 md:pt-20"
    >
      <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row min-h-[calc(100vh-5rem)]">
        {/* Clean White Left Navigation Sidebar matching TREKER Reference */}
        <aside
          aria-label="Dashboard Navigation"
          className="lg:w-56 xl:w-60 bg-white text-[#071C2C] shrink-0 border-b lg:border-b-0 lg:border-r border-[#071C2C]/8 flex flex-col justify-between"
        >
          <div>
            {/* Brand & Route Glyph Header */}
            <div className="hidden lg:flex items-center gap-2.5 px-6 py-6 border-b border-[#071C2C]/6">
              <svg
                width="26"
                height="20"
                viewBox="0 0 26 20"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <circle cx="4" cy="14" r="3" fill="#0F766E" />
                <path
                  d="M7 13C10 9 14 7 19 6"
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                  strokeDasharray="2.5 2.5"
                />
                <circle cx="22" cy="5" r="3" fill="#C2410C" />
              </svg>
              <span className="font-display text-lg tracking-[0.14em] uppercase text-[#071C2C]">
                ARUNIKA
              </span>
            </div>

            <nav className="flex lg:flex-col overflow-x-auto lg:overflow-x-visible px-3 py-2.5 lg:py-4 gap-1">
              {sidebarPrimaryItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.onClick}
                    aria-current={item.active ? 'page' : undefined}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs sm:text-[13px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      item.active
                        ? 'text-[#0F766E] bg-[#F0FDF4] font-semibold'
                        : 'text-[#64748B] hover:text-[#071C2C] hover:bg-[#F4F7FA]'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        item.active ? 'text-[#0F766E]' : 'text-[#64748B]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Bottom-pinned Account / Help / Sign Out */}
          <div className="hidden lg:flex flex-col px-3 py-4 border-t border-[#071C2C]/6 gap-1">
            <button
              type="button"
              onClick={() => setActiveTab('settings')}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-[13px] font-medium cursor-pointer transition-colors ${
                activeTab === 'settings'
                  ? 'text-[#0F766E] bg-[#F0FDF4] font-semibold'
                  : 'text-[#64748B] hover:text-[#071C2C] hover:bg-[#F4F7FA]'
              }`}
            >
              <User className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{language === 'id' ? 'Akun' : 'Account'}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateRoute('#help')}
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-[13px] font-medium text-[#64748B] hover:text-[#071C2C] hover:bg-[#F4F7FA] cursor-pointer transition-colors"
            >
              <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{language === 'id' ? 'Bantuan' : 'Help'}</span>
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-[13px] font-medium text-[#64748B] hover:text-[#071C2C] hover:bg-[#F4F7FA] cursor-pointer transition-colors"
            >
              <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {sessionProfile.mode === 'supabase'
                  ? t.dashboard.signOut
                  : language === 'id'
                    ? 'Mode Tamu'
                    : 'Guest Settings'}
              </span>
            </button>
          </div>
        </aside>

        {/* Main Workspace Canvas */}
        <div className="flex-1 p-4 sm:p-6 lg:p-8">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
              {/* Left & Center Workspace Column (8 cols) */}
              <div className="xl:col-span-8 space-y-6">
                {/* 1. Welcome & Search Floating Card */}
                <section className="bg-white rounded-xl border border-[#071C2C]/8 shadow-sm p-5 sm:p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-full bg-[#E8F0F2] text-[#071C2C] flex items-center justify-center font-display text-lg font-semibold shrink-0 border border-[#071C2C]/10">
                        {sessionProfile.fullName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h1 className="font-display text-xl sm:text-2xl text-[#071C2C]">
                          {sessionProfile.mode === 'supabase'
                            ? `${t.dashboard.welcomeUser}, ${sessionProfile.fullName}!`
                            : `${t.dashboard.welcomeUser}, ${sessionProfile.fullName}!`}
                        </h1>
                        <button
                          type="button"
                          onClick={() => setActiveTab('settings')}
                          className="text-left text-xs font-medium text-[#103E57] hover:underline cursor-pointer"
                        >
                          {sessionProfile.mode === 'supabase'
                            ? `Supabase Synced · ${sessionProfile.email}`
                            : language === 'id'
                              ? 'Pelancong Tamu (Penyimpanan Browser) · Edit Profil'
                              : 'Guest Explorer (Browser Storage) · Edit Profile'}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 self-start sm:self-auto text-right">
                      <div className="text-left sm:text-right">
                        <p className="text-sm font-semibold text-[#071C2C] tabular-nums">
                          {trips.length}{' '}
                          {language === 'id' ? 'Rencana' : trips.length === 1 ? 'Trip' : 'Trips'}
                        </p>
                        <p className="text-[11px] text-[#64748B] tabular-nums">
                          {todayIso} · {favoriteDestinations.length}{' '}
                          {language === 'id' ? 'Favorit' : 'Saved'}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveTab('map')}
                        aria-label="Open Dashboard Map Tab"
                        className="w-9 h-9 rounded-lg bg-[#F4F7FA] text-[#103E57] hover:bg-[#E8F0F2] inline-flex items-center justify-center cursor-pointer"
                      >
                        <Compass className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Pill-style Search Bar inside Welcome Card */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                    }}
                    className="flex items-center gap-2 bg-[#F4F7FA] rounded-full p-1.5 pl-4 border border-[#071C2C]/8"
                  >
                    <Search
                      className="w-4 h-4 text-[#64748B] shrink-0"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={
                        language === 'id'
                          ? 'Cari destinasi, pulau, atau aktivitas...'
                          : 'Search destinations, islands, or things to see...'
                      }
                      aria-label="Search destinations on dashboard"
                      className="flex-1 bg-transparent text-xs sm:text-sm text-[#071C2C] placeholder:text-[#64748B] focus:outline-none py-1.5"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-full bg-[#103E57] hover:bg-[#071C2C] text-white text-xs font-semibold cursor-pointer transition-colors shrink-0"
                    >
                      {language === 'id' ? 'Cari' : 'Search'}
                    </button>
                  </form>
                </section>

                {/* 2. Current Trips — 3-Column Photo Grid */}
                <section aria-labelledby="dashboard-current-trips">
                  <div className="flex items-center justify-between mb-3.5">
                    <h2
                      id="dashboard-current-trips"
                      className="text-base sm:text-lg font-semibold text-[#071C2C]"
                    >
                      {t.dashboard.currentTrips}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('trips')}
                      className="text-xs font-semibold text-[#103E57] hover:underline cursor-pointer"
                    >
                      {language === 'id' ? 'Lihat Semua' : 'See All'}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {currentTripCards.map((card) => (
                      <button
                        key={card.key}
                        type="button"
                        onClick={card.onClick}
                        className="group bg-white rounded-xl border border-[#071C2C]/8 shadow-sm overflow-hidden text-left hover:border-[#103E57]/35 transition-colors cursor-pointer flex flex-col"
                      >
                        <div className="p-2.5 pb-0">
                          <img
                            src={card.image.src}
                            alt={card.image.alt}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="aspect-[16/11] w-full rounded-lg object-cover bg-[#103E57] group-hover:scale-[1.02] transition-transform duration-300"
                          />
                        </div>
                        <div className="p-3 pt-2.5">
                          <h3 className="text-sm font-semibold text-[#071C2C] truncate">
                            {card.title}
                          </h3>
                          <p className="text-[11px] text-[#64748B] mt-0.5 tabular-nums truncate">
                            {card.subtitle}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </section>

                {/* 3. Popular Places + Embedded Positron Map Side-by-Side Row */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                  {/* Left: Popular Places List Card */}
                  <section
                    aria-labelledby="dashboard-popular-places"
                    className="md:col-span-6 bg-white rounded-xl border border-[#071C2C]/8 shadow-sm p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h2
                          id="dashboard-popular-places"
                          className="text-base sm:text-lg font-semibold text-[#071C2C]"
                        >
                          {language === 'id' ? 'Destinasi Populer' : 'Popular Places'}
                        </h2>
                        <button
                          type="button"
                          onClick={() => onNavigateRoute('#explore')}
                          className="text-xs font-semibold text-[#103E57] hover:underline cursor-pointer"
                        >
                          {language === 'id' ? 'Lihat Semua' : 'See All'}
                        </button>
                      </div>

                      {popularPlaces.length === 0 ? (
                        <p className="text-xs text-[#64748B] py-8 text-center">
                          No destinations match "{searchQuery}".
                        </p>
                      ) : (
                        <div className="space-y-4">
                          {popularPlaces.map((dest) => {
                            const isFav = favoriteIds.includes(dest.id);
                            return (
                              <div
                                key={dest.id}
                                className="flex items-start gap-3 pb-3.5 border-b border-[#071C2C]/6 last:border-b-0 last:pb-0"
                              >
                                <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-[#103E57]">
                                  <img
                                    src={dest.image.src}
                                    alt={dest.image.alt}
                                    loading="lazy"
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => onToggleFavorite(dest.id)}
                                    aria-label={
                                      isFav
                                        ? `Remove ${dest.name} from favorites`
                                        : `Save ${dest.name} to favorites`
                                    }
                                    className="absolute top-1 left-1 w-5 h-5 rounded-full bg-white/90 text-[#071C2C] flex items-center justify-center cursor-pointer shadow-sm"
                                  >
                                    <Heart
                                      className={`w-3 h-3 ${
                                        isFav ? 'fill-red-600 text-red-600' : 'text-[#071C2C]'
                                      }`}
                                    />
                                  </button>
                                </div>

                                <div className="flex-1 min-w-0">
                                  <div className="flex items-start justify-between gap-2">
                                    <button
                                      type="button"
                                      onClick={() => onOpenDestination(dest)}
                                      className="text-left cursor-pointer group min-w-0"
                                    >
                                      <h3 className="text-sm font-semibold text-[#071C2C] group-hover:underline truncate">
                                        {dest.name}
                                      </h3>
                                      <p className="text-[11px] text-[#64748B] truncate">
                                        {dest.province}, {dest.country}
                                      </p>
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => onCreateQuickTrip(dest)}
                                      className="px-2.5 py-1 rounded-full bg-[#103E57] hover:bg-[#071C2C] text-white text-[10px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                                    >
                                      {t.common.addToTrip}
                                    </button>
                                  </div>
                                  <p className="text-[11px] text-[#071C2C]/75 line-clamp-1 mt-1.5">
                                    {dest.shortDescription}
                                  </p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </section>

                  {/* Right: Embedded TREKER Positron Map Card */}
                  <section
                    aria-label="Embedded Interactive Destinations Map"
                    className="md:col-span-6 relative rounded-xl overflow-hidden bg-white border border-[#071C2C]/8 shadow-sm min-h-[320px]"
                  >
                    <LeafletMapView
                      destinations={filteredDestinations}
                      selectedDestinationId={selectedMapDestId}
                      highlightedDestinationIds={highlightedMapIds}
                      heightClassName="h-[320px] md:h-full min-h-[320px]"
                      containerClassName="rounded-xl border-0"
                      center={[-2.5, 118.0]}
                      zoom={4}
                      onSelectDestination={(dest) => setSelectedMapDestId(dest.id)}
                      onOpenDestinationGuide={onOpenDestination}
                      onAddToTrip={onCreateQuickTrip}
                    />
                    <button
                      type="button"
                      onClick={() => onNavigateRoute('#map')}
                      className="absolute top-2.5 right-2.5 z-20 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/95 border border-[#071C2C]/15 text-[11px] font-semibold text-[#071C2C] hover:bg-[#E8F0F2] shadow-sm cursor-pointer"
                    >
                      <span>{language === 'id' ? 'Peta Penuh' : 'Full Map'}</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </button>
                  </section>
                </div>
              </div>

              {/* Right Column: Floating "Create New Trip" Panel + Inline Calendar (4 cols) */}
              <aside className="xl:col-span-4 mt-3 xl:mt-0">
                <div className="relative bg-white rounded-xl border border-[#071C2C]/10 shadow-sm pt-7 pb-6 px-5">
                  <div
                    aria-hidden="true"
                    className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#15803D] text-white flex items-center justify-center shadow-md"
                  >
                    <Plus className="w-4 h-4" />
                  </div>

                  <h2 className="text-center font-semibold text-base sm:text-lg text-[#071C2C] mb-4">
                    {t.planner.newTripHeading}
                  </h2>

                  <form onSubmit={handleCreateTripSubmit} className="space-y-3" noValidate>
                    <div>
                      <label htmlFor="dashboard-trip-title" className="sr-only">
                        {t.planner.tripTitleLabel}
                      </label>
                      <input
                        id="dashboard-trip-title"
                        ref={tripTitleInputRef}
                        type="text"
                        value={tripTitle}
                        onChange={(e) => {
                          setTripTitle(e.target.value);
                          setTripError(null);
                        }}
                        placeholder={
                          language === 'id' ? 'Masukkan nama perjalanan' : 'Enter trip name'
                        }
                        className="w-full min-h-[40px] px-3.5 py-2 text-xs sm:text-sm rounded-full border border-[#071C2C]/15 bg-[#F8FAFC] text-[#071C2C] focus:outline-none focus:border-[#071C2C]"
                      />
                    </div>

                    {/* Destination selector row (replaces ungrounded Browse cover widget cleanly) */}
                    <div className="flex items-center gap-2 rounded-full border border-[#071C2C]/15 bg-[#F8FAFC] p-1 pl-3">
                      <img
                        src={primarySelectedDest.image.src}
                        alt={primarySelectedDest.image.alt}
                        referrerPolicy="no-referrer"
                        className="w-6 h-6 rounded-full object-cover shrink-0"
                      />
                      <select
                        aria-label={t.planner.destinationLabel}
                        value={pickerDestId}
                        onChange={(e) => handleAddLocationChip(e.target.value)}
                        className="flex-1 bg-transparent text-xs text-[#071C2C] py-1 focus:outline-none"
                      >
                        {destinations.map((dest) => (
                          <option key={dest.id} value={dest.id}>
                            {dest.name} ({dest.country})
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => handleAddLocationChip(pickerDestId)}
                        className="px-3 py-1 rounded-full bg-[#334155] text-white text-[10px] font-semibold cursor-pointer shrink-0"
                      >
                        {language === 'id' ? 'Pilih' : 'Add'}
                      </button>
                    </div>

                    {/* Selected Destination Chips matching TREKER Thailand × Vietnam × */}
                    <div className="flex flex-wrap gap-1.5 min-h-[26px]">
                      {selectedDestIds.map((id) => {
                        const dest = destinations.find((d) => d.id === id);
                        if (!dest) return null;
                        return (
                          <span
                            key={id}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#E8F0F2] text-[#071C2C] text-[11px] font-medium"
                          >
                            <span>{dest.name}</span>
                            {selectedDestIds.length > 1 && (
                              <button
                                type="button"
                                onClick={() => handleRemoveLocationChip(id)}
                                aria-label={`Remove ${dest.name}`}
                                className="text-[#103E57] hover:text-red-700 cursor-pointer"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            )}
                          </span>
                        );
                      })}
                    </div>

                    {/* Interactive Inline Monthly Calendar matching TREKER */}
                    <div className="pt-2 border-t border-[#071C2C]/8">
                      <div className="flex items-center justify-between mb-2">
                        <button
                          type="button"
                          onClick={() => {
                            const next = stepYearMonth(calYear, calMonth, -1);
                            setCalYear(next.year);
                            setCalMonth(next.monthIndex);
                          }}
                          aria-label="Previous calendar month"
                          className="w-7 h-7 rounded-md hover:bg-[#F4F7FA] inline-flex items-center justify-center text-[#071C2C] cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <span className="text-xs font-semibold text-[#071C2C] tabular-nums">
                          {calendarMonthLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const next = stepYearMonth(calYear, calMonth, 1);
                            setCalYear(next.year);
                            setCalMonth(next.monthIndex);
                          }}
                          aria-label="Next calendar month"
                          className="w-7 h-7 rounded-md hover:bg-[#F4F7FA] inline-flex items-center justify-center text-[#071C2C] cursor-pointer"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-7 gap-y-1 text-center mb-1">
                        {WEEKDAY_HEADERS.map((wd) => (
                          <span
                            key={wd}
                            className="text-[10px] font-semibold text-[#64748B]"
                          >
                            {wd}
                          </span>
                        ))}
                      </div>

                      <div
                        data-testid="dashboard-calendar-grid"
                        className="grid grid-cols-7 gap-y-1 text-center"
                      >
                        {calendarCells.map((cell) => {
                          const isStart = startDate === cell.isoDate;
                          const isEnd = endDate === cell.isoDate;
                          const inRange =
                            Boolean(startDate && endDate) &&
                            cell.isoDate > startDate &&
                            cell.isoDate < endDate;

                          return (
                            <button
                              key={cell.isoDate}
                              type="button"
                              onClick={() => handleSelectCalendarDay(cell.isoDate)}
                              aria-label={cell.isoDate}
                              aria-pressed={isStart || isEnd}
                              className={`h-8 text-[11px] font-medium tabular-nums cursor-pointer transition-colors ${
                                isStart || isEnd
                                  ? 'bg-[#15803D] text-white rounded-full font-semibold'
                                  : inRange
                                    ? 'bg-[#DCFCE7] text-[#14532D]'
                                    : cell.inCurrentMonth
                                      ? 'text-[#071C2C] hover:bg-[#E8F0F2] rounded-full'
                                      : 'text-[#94A3B8] hover:bg-[#F4F7FA] rounded-full'
                              }`}
                            >
                              {cell.dayOfMonth}
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-2 flex items-center justify-between text-[11px] text-[#103E57] bg-[#F4F7FA] px-3 py-1.5 rounded-lg">
                        <span className="inline-flex items-center gap-1.5 tabular-nums">
                          <CalendarIcon className="w-3.5 h-3.5" aria-hidden="true" />
                          {startDate
                            ? endDate
                              ? `${startDate} → ${endDate}`
                              : `${startDate} (pick end)`
                            : language === 'id'
                              ? 'Klik tanggal mulai & selesai'
                              : 'Click start & end dates'}
                        </span>
                        <label className="inline-flex items-center gap-1">
                          <span>Pax:</span>
                          <input
                            type="number"
                            min={1}
                            max={16}
                            value={travelers}
                            onChange={(e) =>
                              setTravelers(Math.max(1, Math.min(16, Number(e.target.value) || 1)))
                            }
                            aria-label="Travelers count"
                            className="w-10 bg-white border border-[#071C2C]/15 rounded px-1 py-0.5 text-center tabular-nums"
                          />
                        </label>
                      </div>
                    </div>

                    {tripError && (
                      <p role="alert" className="text-xs text-red-700 font-medium">
                        {tripError}
                      </p>
                    )}

                    {createdTripBanner && (
                      <div
                        role="status"
                        className="rounded-lg bg-[#DCFCE7] border border-[#15803D]/25 p-2.5 text-xs text-[#14532D] flex items-center justify-between gap-2"
                      >
                        <span className="truncate font-medium">
                          Created: {createdTripBanner.title}
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenTripInPlanner(createdTripBanner.id)}
                          className="underline font-semibold shrink-0 cursor-pointer"
                        >
                          Planner →
                        </button>
                      </div>
                    )}

                    <button
                      type="submit"
                      data-testid="dashboard-create-trip-submit"
                      className="w-full min-h-[42px] rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-xs font-semibold tracking-wide cursor-pointer transition-colors"
                    >
                      {language === 'id' ? 'Buat Perjalanan' : 'Get Started'}
                    </button>
                  </form>
                </div>
              </aside>
            </div>
          )}

          {(activeTab === 'trips' || activeTab === 'past') && (
            <div className="space-y-6">
              {[
                ...(activeTab === 'trips'
                  ? [
                      { label: t.dashboard.currentTrips, list: groupedTrips.current },
                      { label: t.dashboard.upcomingTrips, list: groupedTrips.upcoming },
                    ]
                  : [{ label: t.dashboard.pastTrips, list: groupedTrips.past }]),
              ].map((group) => (
                <section
                  key={group.label}
                  className="bg-white rounded-xl border border-[#071C2C]/10 shadow-sm p-6 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-2xl text-[#071C2C]">
                      {group.label} ({group.list.length})
                    </h2>
                    <button
                      type="button"
                      onClick={() => onNavigateRoute('#planner')}
                      className="px-4 py-2 rounded-lg bg-[#071C2C] text-white text-xs font-semibold uppercase cursor-pointer"
                    >
                      {t.dashboard.quickCreate}
                    </button>
                  </div>
                  {group.list.length === 0 ? (
                    <p className="text-sm text-[#103E57]/75">
                      {language === 'id'
                        ? 'Belum ada perjalanan pada kategori ini.'
                        : 'No trips recorded in this timeframe.'}
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {group.list.map((tr) => {
                        const dest = destinations.find((d) => d.id === tr.destinationId);
                        return (
                          <div
                            key={tr.id}
                            className="rounded-xl border border-[#071C2C]/12 p-4 flex items-center justify-between gap-4"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              {dest && (
                                <img
                                  src={dest.image.src}
                                  alt={dest.image.alt}
                                  referrerPolicy="no-referrer"
                                  className="w-16 h-14 rounded-lg object-cover shrink-0"
                                />
                              )}
                              <div className="min-w-0">
                                <h3 className="font-display text-lg text-[#071C2C] truncate">
                                  {tr.title}
                                </h3>
                                <p className="text-xs text-[#103E57] tabular-nums mt-0.5 truncate">
                                  {dest?.name} · {tr.startDate} → {tr.endDate} · {tr.itinerary.length} stops
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => onOpenTripInPlanner(tr.id)}
                                className="px-3 py-2 rounded-lg bg-[#071C2C] text-white text-xs font-semibold uppercase cursor-pointer"
                              >
                                Planner
                              </button>
                              <button
                                type="button"
                                aria-label={`Delete ${tr.title}`}
                                onClick={() => onDeleteTrip(tr.id)}
                                className="w-9 h-9 rounded-lg inline-flex items-center justify-center border border-[#071C2C]/20 text-red-700 cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>
              ))}
            </div>
          )}

          {activeTab === 'favorites' && (
            <section className="bg-white rounded-xl border border-[#071C2C]/10 shadow-sm p-6 space-y-5">
              <h2 className="font-display text-2xl text-[#071C2C]">
                {t.dashboard.favoritesTab} ({favoriteDestinations.length})
              </h2>
              {favoriteDestinations.length === 0 ? (
                <div className="py-10 text-center space-y-4">
                  <Compass className="w-8 h-8 text-[#103E57] mx-auto" aria-hidden="true" />
                  <p className="text-sm text-[#103E57]">
                    No saved favorites yet. Bookmark destinations while browsing Explore.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigateRoute('#explore')}
                    className="min-h-[42px] px-5 py-2 rounded-lg bg-[#071C2C] text-white text-xs font-semibold tracking-[0.14em] uppercase cursor-pointer"
                  >
                    Browse Explore Directory
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {favoriteDestinations.map((dest) => (
                    <div
                      key={dest.id}
                      className="rounded-xl border border-[#071C2C]/12 overflow-hidden flex flex-col justify-between"
                    >
                      <img
                        src={dest.image.src}
                        alt={dest.image.alt}
                        referrerPolicy="no-referrer"
                        className="aspect-[4/3] w-full object-cover bg-[#103E57]"
                      />
                      <div className="p-5 space-y-3">
                        <div>
                          <p className="text-xs text-[#103E57]">
                            {dest.province} · {dest.country}
                          </p>
                          <h3 className="font-display text-xl text-[#071C2C]">
                            {dest.name}
                          </h3>
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#071C2C]/10">
                          <button
                            type="button"
                            onClick={() => onToggleFavorite(dest.id)}
                            className="text-xs font-medium text-red-700 hover:underline cursor-pointer"
                          >
                            Remove
                          </button>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => onCreateQuickTrip(dest)}
                              className="px-3 py-1.5 rounded-lg border border-[#071C2C]/20 text-xs font-semibold uppercase cursor-pointer"
                            >
                              Plan
                            </button>
                            <button
                              type="button"
                              onClick={() => onOpenDestination(dest)}
                              className="px-3 py-1.5 rounded-lg bg-[#071C2C] text-white text-xs font-semibold uppercase cursor-pointer"
                            >
                              Open
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {activeTab === 'map' && (
            <section className="bg-white rounded-xl border border-[#071C2C]/10 shadow-sm p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl text-[#071C2C]">
                  {t.dashboard.mapTab}
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigateRoute('#map')}
                  className="text-xs font-semibold text-[#103E57] hover:underline cursor-pointer inline-flex items-center gap-1"
                >
                  <MapIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Full Map View</span>
                </button>
              </div>
              <LeafletMapView
                destinations={destinations}
                highlightedDestinationIds={highlightedMapIds}
                showAttractions={true}
                heightClassName="h-[520px]"
                center={[15.0, 45.0]}
                zoom={2}
                onSelectDestination={onOpenDestination}
                onAddToTrip={onCreateQuickTrip}
              />
            </section>
          )}

          {activeTab === 'settings' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <section className="bg-white rounded-xl border border-[#071C2C]/10 shadow-sm p-6 space-y-5">
                <div className="flex items-center gap-2.5">
                  <Globe className="w-5 h-5 text-[#103E57]" aria-hidden="true" />
                  <h2 className="font-display text-2xl text-[#071C2C]">
                    Regional & Display Preferences
                  </h2>
                </div>

                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="guest-display-name"
                      className="block text-xs font-semibold uppercase text-[#103E57] mb-1.5"
                    >
                      Explorer Display Name
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="guest-display-name"
                        type="text"
                        value={guestNameInput}
                        onChange={(e) => setGuestNameInput(e.target.value)}
                        className="flex-1 min-h-[42px] px-3.5 py-2 text-sm rounded-lg border border-[#071C2C]/20"
                      />
                      <button
                        type="button"
                        onClick={() => onUpdateGuestName(guestNameInput)}
                        className="px-4 py-2 rounded-lg bg-[#071C2C] text-white text-xs font-semibold uppercase cursor-pointer"
                      >
                        Save
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-3 border-t border-[#071C2C]/10">
                    <span className="text-sm font-medium">Interface Language</span>
                    <div className="inline-flex rounded-lg border border-[#071C2C]/20 p-0.5">
                      <button
                        type="button"
                        onClick={() => onChangeLanguage('en')}
                        className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                          language === 'en' ? 'bg-[#071C2C] text-white' : 'text-[#103E57]'
                        }`}
                      >
                        English (EN)
                      </button>
                      <button
                        type="button"
                        onClick={() => onChangeLanguage('id')}
                        className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                          language === 'id' ? 'bg-[#071C2C] text-white' : 'text-[#103E57]'
                        }`}
                      >
                        Bahasa Indonesia (ID)
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-3 border-t border-[#071C2C]/10">
                    <span className="text-sm font-medium">Cost Estimator Currency</span>
                    <div className="inline-flex rounded-lg border border-[#071C2C]/20 p-0.5">
                      <button
                        type="button"
                        onClick={() => onChangeCurrency('USD')}
                        className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                          currency === 'USD' ? 'bg-[#071C2C] text-white' : 'text-[#103E57]'
                        }`}
                      >
                        USD
                      </button>
                      <button
                        type="button"
                        onClick={() => onChangeCurrency('IDR')}
                        className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                          currency === 'IDR' ? 'bg-[#071C2C] text-white' : 'text-[#103E57]'
                        }`}
                      >
                        IDR
                      </button>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#071C2C]/10 text-xs text-[#103E57]">
                    Active Support Tickets: <strong className="tabular-nums">{tickets.length}</strong>{' '}
                    ·{' '}
                    <button
                      type="button"
                      onClick={() => onNavigateRoute('#help')}
                      className="underline cursor-pointer"
                    >
                      Open Help Center
                    </button>
                  </div>
                </div>
              </section>

              <section className="bg-white rounded-xl border border-[#071C2C]/10 shadow-sm p-6 space-y-5">
                <div className="flex items-center gap-2.5">
                  <User className="w-5 h-5 text-[#103E57]" aria-hidden="true" />
                  <h2 className="font-display text-2xl text-[#071C2C]">
                    {t.dashboard.authHeading}
                  </h2>
                </div>

                {!isSupabaseConfigured ? (
                  <div className="space-y-3 text-sm text-[#071C2C]/85 bg-[#E8F0F2]/55 rounded-xl p-5 border border-[#071C2C]/12">
                    <p className="font-semibold text-[#071C2C]">
                      Guest Mode Active (Supabase Not Configured)
                    </p>
                    <p className="leading-relaxed">
                      Because <code>VITE_SUPABASE_URL</code> and{' '}
                      <code>VITE_SUPABASE_ANON_KEY</code> are not set, Arunika Explorer never simulates fake logins or remote sessions. All trips, favorites, and support tickets persist locally in your browser.
                    </p>
                    <p className="text-xs text-[#103E57]">
                      To enable multi-device authentication & PostgreSQL sync, apply{' '}
                      <code>/supabase/schema.sql</code> to your Supabase project and configure the environment variables.
                    </p>
                  </div>
                ) : sessionProfile.mode === 'supabase' ? (
                  <div className="space-y-4">
                    <p className="text-sm text-[#071C2C]">
                      Authenticated via Supabase as <strong>{sessionProfile.email}</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="min-h-[42px] px-5 py-2 rounded-lg border border-[#071C2C] text-[#071C2C] hover:bg-[#071C2C] hover:text-white inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" aria-hidden="true" />
                      <span>{t.dashboard.signOut}</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex gap-1 rounded-lg border border-[#071C2C]/15 p-1 bg-[#E8F0F2]/40">
                      <button
                        type="button"
                        onClick={() => setAuthMode('signin')}
                        className={`flex-1 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                          authMode === 'signin' ? 'bg-[#071C2C] text-white' : 'text-[#103E57]'
                        }`}
                      >
                        {t.dashboard.signIn}
                      </button>
                      <button
                        type="button"
                        onClick={() => setAuthMode('signup')}
                        className={`flex-1 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                          authMode === 'signup' ? 'bg-[#071C2C] text-white' : 'text-[#103E57]'
                        }`}
                      >
                        {t.dashboard.signUp}
                      </button>
                      <button
                        type="button"
                        onClick={() => setAuthMode('reset')}
                        className={`flex-1 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                          authMode === 'reset' ? 'bg-[#071C2C] text-white' : 'text-[#103E57]'
                        }`}
                      >
                        Reset
                      </button>
                    </div>

                    <form onSubmit={handleAuthSubmit} className="space-y-3">
                      {authMode === 'signup' && (
                        <input
                          type="text"
                          value={authName}
                          onChange={(e) => setAuthName(e.target.value)}
                          placeholder="Full Name"
                          className="w-full min-h-[42px] px-3.5 py-2 text-sm rounded-lg border border-[#071C2C]/20"
                        />
                      )}
                      <input
                        type="email"
                        value={authEmail}
                        onChange={(e) => setAuthEmail(e.target.value)}
                        placeholder="Email Address"
                        required
                        className="w-full min-h-[42px] px-3.5 py-2 text-sm rounded-lg border border-[#071C2C]/20"
                      />
                      {authMode !== 'reset' && (
                        <input
                          type="password"
                          value={authPassword}
                          onChange={(e) => setAuthPassword(e.target.value)}
                          placeholder="Password"
                          required
                          className="w-full min-h-[42px] px-3.5 py-2 text-sm rounded-lg border border-[#071C2C]/20"
                        />
                      )}
                      {authError && (
                        <p role="alert" className="text-xs text-red-700 font-medium">
                          {authError}
                        </p>
                      )}
                      {authStatus && (
                        <p role="status" className="text-xs text-[#103E57] font-medium">
                          {authStatus}
                        </p>
                      )}
                      <button
                        type="submit"
                        disabled={authLoading}
                        className="w-full min-h-[42px] rounded-lg bg-[#071C2C] text-white text-xs font-semibold uppercase tracking-wider cursor-pointer"
                      >
                        {authLoading
                          ? 'Please wait...'
                          : authMode === 'signin'
                            ? t.dashboard.signIn
                            : authMode === 'signup'
                              ? t.dashboard.signUp
                              : t.dashboard.resetPassword}
                      </button>
                    </form>
                  </div>
                )}
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
