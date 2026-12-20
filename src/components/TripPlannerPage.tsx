import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Calendar,
  Compass,
  Plus,
  Trash2,
  Wallet,
} from 'lucide-react';
import type {
  AppLanguage,
  BudgetCategory,
  BudgetEstimateItem,
  CurrencyCode,
  Destination,
  ItineraryItem,
  PlannedTrip,
} from '../types/expedition';
import { TRANSLATIONS } from '../i18n/translations';
import { generateId } from '../services/platformStore';
import {
  BUDGET_CATEGORIES,
  formatEstimateCurrency,
  reorderItineraryItem,
  sortItineraryItems,
  summarizeBudget,
  validateTripInput,
  type TripFormErrors,
} from '../utils/expeditionsLogic';

interface TripPlannerPageProps {
  destinations: Destination[];
  trips: PlannedTrip[];
  selectedTripId: string | null;
  preselectedDestinationId?: string | null;
  language: AppLanguage;
  currency: CurrencyCode;
  onChangeCurrency: (currency: CurrencyCode) => void;
  onSelectTrip: (tripId: string) => void;
  onSaveTrip: (trip: PlannedTrip) => void;
  onDeleteTrip: (tripId: string) => void;
  onOpenDestination: (dest: Destination) => void;
}

export function TripPlannerPage({
  destinations,
  trips,
  selectedTripId,
  preselectedDestinationId,
  language,
  currency,
  onChangeCurrency,
  onSelectTrip,
  onSaveTrip,
  onDeleteTrip,
  onOpenDestination,
}: TripPlannerPageProps) {
  const t = TRANSLATIONS[language];
  const todayIso = new Date().toISOString().split('T')[0];

  const [title, setTitle] = useState('');
  const [destinationId, setDestinationId] = useState(
    preselectedDestinationId || destinations[0]?.id || 'raja-ampat'
  );
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [travelers, setTravelers] = useState(2);
  const [notes, setNotes] = useState('');
  const [formErrors, setFormErrors] = useState<TripFormErrors>({});

  // Itinerary builder inputs
  const [activityDay, setActivityDay] = useState(1);
  const [activityTitle, setActivityTitle] = useState('');
  const [activityTime, setActivityTime] = useState('');
  const [activityNotes, setActivityNotes] = useState('');

  // Budget item inputs
  const [expenseCategory, setExpenseCategory] =
    useState<BudgetCategory>('Transportation');
  const [expenseLabel, setExpenseLabel] = useState('');
  const [expenseAmountUsd, setExpenseAmountUsd] = useState('');
  const [expenseError, setExpenseError] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedDestinationId) {
      setDestinationId(preselectedDestinationId);
      const dest = destinations.find((d) => d.id === preselectedDestinationId);
      if (dest && !title) {
        setTitle(`${dest.name} Expedition Plan`);
      }
    }
  }, [preselectedDestinationId, destinations]);

  const activeTrip = useMemo(
    () => trips.find((tr) => tr.id === selectedTripId) ?? trips[0] ?? null,
    [trips, selectedTripId]
  );

  const activeDestination = useMemo(
    () =>
      destinations.find((d) => d.id === activeTrip?.destinationId) ??
      destinations[0],
    [destinations, activeTrip]
  );

  const budgetSummary = useMemo(
    () => summarizeBudget(activeTrip?.budgetItems ?? []),
    [activeTrip]
  );

  const groupedDays = useMemo(() => {
    if (!activeTrip) return [];
    const sorted = sortItineraryItems(activeTrip.itinerary);
    const map = new Map<number, ItineraryItem[]>();
    for (const item of sorted) {
      const existing = map.get(item.dayNumber) ?? [];
      existing.push(item);
      map.set(item.dayNumber, existing);
    }
    return Array.from(map.entries()).sort((a, b) => a[0] - b[0]);
  }, [activeTrip]);

  const handleCreateTrip = (e: FormEvent) => {
    e.preventDefault();
    const errors = validateTripInput({
      title,
      destinationId,
      startDate,
      endDate,
      travelers,
    });
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    const newTrip: PlannedTrip = {
      id: generateId('trip'),
      title: title.trim(),
      destinationId,
      startDate,
      endDate,
      travelers,
      notes: notes.trim(),
      itinerary: [],
      budgetItems: [],
      updatedAt: new Date().toISOString(),
    };
    onSaveTrip(newTrip);
    onSelectTrip(newTrip.id);
    setTitle('');
    setNotes('');
  };

  const handleAddActivity = (e: FormEvent) => {
    e.preventDefault();
    if (!activeTrip || activityTitle.trim().length < 2) return;

    const currentDayItems = activeTrip.itinerary.filter(
      (i) => i.dayNumber === activityDay
    );
    const nextItem: ItineraryItem = {
      id: generateId('act'),
      dayNumber: Math.max(1, activityDay),
      sortOrder: currentDayItems.length + 1,
      title: activityTitle.trim(),
      timeLabel: activityTime.trim(),
      notes: activityNotes.trim(),
    };
    onSaveTrip({
      ...activeTrip,
      itinerary: [...activeTrip.itinerary, nextItem],
      updatedAt: new Date().toISOString(),
    });
    setActivityTitle('');
    setActivityTime('');
    setActivityNotes('');
  };

  const handleLoadSuggestedFramework = () => {
    if (!activeTrip || !activeDestination) return;
    const generated: ItineraryItem[] = [];
    activeDestination.suggestedItinerary.forEach((dayPlan) => {
      dayPlan.activities.forEach((act, idx) => {
        generated.push({
          id: generateId('act'),
          dayNumber: dayPlan.day,
          sortOrder: idx + 1,
          title: act,
          timeLabel: '',
          notes: dayPlan.title,
        });
      });
    });
    onSaveTrip({
      ...activeTrip,
      itinerary: [...activeTrip.itinerary, ...generated],
      updatedAt: new Date().toISOString(),
    });
  };

  const handleMoveItem = (itemId: string, dir: 'up' | 'down') => {
    if (!activeTrip) return;
    onSaveTrip({
      ...activeTrip,
      itinerary: reorderItineraryItem(activeTrip.itinerary, itemId, dir),
      updatedAt: new Date().toISOString(),
    });
  };

  const handleRemoveItem = (itemId: string) => {
    if (!activeTrip) return;
    onSaveTrip({
      ...activeTrip,
      itinerary: activeTrip.itinerary.filter((i) => i.id !== itemId),
      updatedAt: new Date().toISOString(),
    });
  };

  const handleAddExpense = (e: FormEvent) => {
    e.preventDefault();
    if (!activeTrip) return;
    const parsed = Number(expenseAmountUsd);
    if (expenseLabel.trim().length < 2 || !Number.isFinite(parsed) || parsed < 0) {
      setExpenseError('Enter a description and non-negative USD amount.');
      return;
    }
    setExpenseError(null);
    const newItem: BudgetEstimateItem = {
      id: generateId('exp'),
      category: expenseCategory,
      label: expenseLabel.trim(),
      amountUsd: Math.round(parsed * 100) / 100,
    };
    onSaveTrip({
      ...activeTrip,
      budgetItems: [...activeTrip.budgetItems, newItem],
      updatedAt: new Date().toISOString(),
    });
    setExpenseLabel('');
    setExpenseAmountUsd('');
  };

  const handleRemoveExpense = (expenseId: string) => {
    if (!activeTrip) return;
    onSaveTrip({
      ...activeTrip,
      budgetItems: activeTrip.budgetItems.filter((b) => b.id !== expenseId),
      updatedAt: new Date().toISOString(),
    });
  };

  return (
    <div
      data-testid="trip-planner-page"
      className="min-h-screen bg-[#F2F6F8] text-[#071C2C] pt-16 md:pt-20 pb-20"
    >
      <div className="bg-[#071C2C] text-white py-12 px-5 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#D8C5A5] mb-2">
              {t.planner.eyebrow}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl text-white">
              {t.planner.title}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#E8F0F2]/80">
              {t.planner.subtitle}
            </p>
          </div>
          <p className="text-xs text-[#D8C5A5] border border-[#D8C5A5]/40 px-3.5 py-2 self-start md:self-auto">
            {t.common.planningOnlyBadge}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Sidebar: New Trip Form & Saved Trips List */}
        <div className="lg:col-span-4 space-y-6">
          <section className="bg-white border border-[#071C2C]/12 p-6">
            <h2 className="font-display text-2xl text-[#071C2C] mb-4">
              {t.planner.newTripHeading}
            </h2>
            <form onSubmit={handleCreateTrip} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="planner-trip-title"
                  className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#103E57] mb-1.5"
                >
                  {t.planner.tripTitleLabel}
                </label>
                <input
                  id="planner-trip-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Raja Ampat Reef Crossing"
                  className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-[#E8F0F2]/40 border border-[#071C2C]/20 text-[#071C2C] focus:outline-none focus:border-[#071C2C]"
                />
                {formErrors.title && (
                  <p role="alert" className="mt-1 text-xs text-red-700 font-medium">
                    {formErrors.title}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="planner-destination"
                  className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#103E57] mb-1.5"
                >
                  {t.planner.destinationLabel}
                </label>
                <select
                  id="planner-destination"
                  value={destinationId}
                  onChange={(e) => setDestinationId(e.target.value)}
                  className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-[#E8F0F2]/40 border border-[#071C2C]/20 text-[#071C2C] focus:outline-none focus:border-[#071C2C]"
                >
                  {destinations.map((dest) => (
                    <option key={dest.id} value={dest.id}>
                      {dest.name} ({dest.country})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="planner-start-date"
                    className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#103E57] mb-1.5"
                  >
                    {t.planner.startDateLabel}
                  </label>
                  <input
                    id="planner-start-date"
                    type="date"
                    min={todayIso}
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#E8F0F2]/40 border border-[#071C2C]/20 text-[#071C2C] tabular-nums"
                  />
                  {formErrors.startDate && (
                    <p role="alert" className="mt-1 text-xs text-red-700 font-medium">
                      {formErrors.startDate}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="planner-end-date"
                    className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#103E57] mb-1.5"
                  >
                    {t.planner.endDateLabel}
                  </label>
                  <input
                    id="planner-end-date"
                    type="date"
                    min={startDate || todayIso}
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#E8F0F2]/40 border border-[#071C2C]/20 text-[#071C2C] tabular-nums"
                  />
                  {formErrors.endDate && (
                    <p role="alert" className="mt-1 text-xs text-red-700 font-medium">
                      {formErrors.endDate}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="planner-travelers"
                  className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#103E57] mb-1.5"
                >
                  {t.planner.travelersLabel}
                </label>
                <input
                  id="planner-travelers"
                  type="number"
                  min={1}
                  max={24}
                  value={travelers}
                  onChange={(e) => setTravelers(Number(e.target.value) || 1)}
                  className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-[#E8F0F2]/40 border border-[#071C2C]/20 text-[#071C2C] tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="planner-notes"
                  className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#103E57] mb-1.5"
                >
                  {t.planner.notesLabel}
                </label>
                <textarea
                  id="planner-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Preferred ferry window, gear checklist..."
                  className="w-full px-3.5 py-2 text-sm bg-[#E8F0F2]/40 border border-[#071C2C]/20 text-[#071C2C]"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[46px] bg-[#071C2C] text-white hover:bg-[#103E57] transition-colors text-xs font-semibold tracking-[0.15em] uppercase cursor-pointer"
              >
                {t.planner.createTripBtn}
              </button>
            </form>
          </section>

          <section className="bg-white border border-[#071C2C]/12 p-6">
            <h2 className="font-display text-xl text-[#071C2C] mb-4">
              {t.planner.myTripsHeading} ({trips.length})
            </h2>
            {trips.length === 0 ? (
              <p className="text-xs text-[#103E57]/80 leading-relaxed">
                {t.planner.noTripsDesc}
              </p>
            ) : (
              <div className="space-y-2.5">
                {trips.map((tr) => {
                  const dest = destinations.find((d) => d.id === tr.destinationId);
                  const active = tr.id === activeTrip?.id;
                  return (
                    <div
                      key={tr.id}
                      className={`border p-3.5 flex items-center justify-between gap-2 transition-colors ${
                        active
                          ? 'bg-[#071C2C] text-white border-[#071C2C]'
                          : 'bg-[#E8F0F2]/30 text-[#071C2C] border-[#071C2C]/12'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectTrip(tr.id)}
                        className="text-left flex-1 cursor-pointer"
                      >
                        <p className="font-medium text-sm">{tr.title}</p>
                        <p
                          className={`text-xs mt-0.5 tabular-nums ${
                            active ? 'text-[#D8C5A5]' : 'text-[#103E57]'
                          }`}
                        >
                          {dest?.name ?? tr.destinationId} · {tr.startDate} → {tr.endDate}
                        </p>
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete trip ${tr.title}`}
                        onClick={() => onDeleteTrip(tr.id)}
                        className={`w-9 h-9 inline-flex items-center justify-center cursor-pointer ${
                          active
                            ? 'text-white/75 hover:text-white'
                            : 'text-[#103E57] hover:text-red-700'
                        }`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>

        {/* Right Workspace: Itinerary Builder + Cost Estimator */}
        <div className="lg:col-span-8 space-y-8">
          {!activeTrip ? (
            <div
              data-testid="planner-empty-state"
              className="bg-white border border-[#071C2C]/12 p-12 text-center space-y-4"
            >
              <Compass className="w-10 h-10 text-[#103E57] mx-auto" aria-hidden="true" />
              <h2 className="font-display text-3xl text-[#071C2C]">
                {t.planner.noTripsTitle}
              </h2>
              <p className="text-sm text-[#103E57]/85 max-w-md mx-auto">
                {t.planner.noTripsDesc}
              </p>
            </div>
          ) : (
            <>
              {/* Active Trip Header */}
              <div className="bg-white border border-[#071C2C]/12 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#103E57] font-medium">
                    <span>{activeDestination?.name}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {activeTrip.startDate} to {activeTrip.endDate}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{activeTrip.travelers} Travelers</span>
                  </div>
                  <h2 className="font-display text-3xl text-[#071C2C] mt-1">
                    {activeTrip.title}
                  </h2>
                </div>
                {activeDestination && (
                  <button
                    type="button"
                    onClick={() => onOpenDestination(activeDestination)}
                    className="min-h-[40px] px-4 py-2 border border-[#071C2C]/25 text-xs font-semibold tracking-[0.14em] uppercase text-[#071C2C] hover:bg-[#E8F0F2] cursor-pointer shrink-0"
                  >
                    Destination Guide
                  </button>
                )}
              </div>

              {/* Day-by-Day Itinerary Builder */}
              <section className="bg-white border border-[#071C2C]/12 p-6 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#071C2C]/10">
                  <div className="flex items-center gap-2.5">
                    <Calendar className="w-5 h-5 text-[#103E57]" aria-hidden="true" />
                    <h3 className="font-display text-2xl text-[#071C2C]">
                      {t.planner.itineraryHeading}
                    </h3>
                  </div>

                  {activeDestination && activeDestination.suggestedItinerary.length > 0 && (
                    <button
                      type="button"
                      onClick={handleLoadSuggestedFramework}
                      className="min-h-[38px] px-3.5 py-1.5 border border-[#071C2C]/25 text-xs font-medium text-[#103E57] hover:bg-[#E8F0F2] cursor-pointer"
                    >
                      + Load {activeDestination.name} Template
                    </button>
                  )}
                </div>

                <form
                  onSubmit={handleAddActivity}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-3 bg-[#E8F0F2]/35 p-4 border border-[#071C2C]/10"
                >
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="itinerary-day-input"
                      className="block text-[11px] font-semibold uppercase text-[#103E57] mb-1"
                    >
                      Day #
                    </label>
                    <input
                      id="itinerary-day-input"
                      type="number"
                      min={1}
                      max={60}
                      value={activityDay}
                      onChange={(e) => setActivityDay(Math.max(1, Number(e.target.value) || 1))}
                      className="w-full min-h-[40px] px-3 py-1.5 text-sm bg-white border border-[#071C2C]/20 tabular-nums"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label
                      htmlFor="itinerary-title-input"
                      className="block text-[11px] font-semibold uppercase text-[#103E57] mb-1"
                    >
                      Activity / Stop
                    </label>
                    <input
                      id="itinerary-title-input"
                      type="text"
                      value={activityTitle}
                      onChange={(e) => setActivityTitle(e.target.value)}
                      placeholder="Morning snorkel or trailhead"
                      className="w-full min-h-[40px] px-3 py-1.5 text-sm bg-white border border-[#071C2C]/20"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="itinerary-time-input"
                      className="block text-[11px] font-semibold uppercase text-[#103E57] mb-1"
                    >
                      Time (Opt.)
                    </label>
                    <input
                      id="itinerary-time-input"
                      type="text"
                      value={activityTime}
                      onChange={(e) => setActivityTime(e.target.value)}
                      placeholder="07:30"
                      className="w-full min-h-[40px] px-3 py-1.5 text-sm bg-white border border-[#071C2C]/20 tabular-nums"
                    />
                  </div>
                  <div className="sm:col-span-4 flex items-end">
                    <button
                      type="submit"
                      className="w-full min-h-[40px] bg-[#071C2C] text-white hover:bg-[#103E57] inline-flex items-center justify-center gap-1.5 text-xs font-semibold tracking-[0.14em] uppercase cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.planner.addActivityBtn}</span>
                    </button>
                  </div>
                </form>

                {groupedDays.length === 0 ? (
                  <p className="text-sm text-[#103E57]/80 py-4 text-center">
                    No itinerary stops added yet. Add custom activities above or load the destination’s route framework.
                  </p>
                ) : (
                  <div className="space-y-5">
                    {groupedDays.map(([dayNum, items]) => (
                      <div key={dayNum} className="border border-[#071C2C]/12">
                        <div className="bg-[#E8F0F2]/55 px-4 py-2.5 border-b border-[#071C2C]/10 flex items-center justify-between">
                          <h4 className="font-display text-lg text-[#071C2C] tabular-nums">
                            Day {dayNum}
                          </h4>
                          <span className="text-xs text-[#103E57] tabular-nums">
                            {items.length} stops
                          </span>
                        </div>
                        <ul className="divide-y divide-[#071C2C]/10">
                          {items.map((item, idx) => (
                            <li
                              key={item.id}
                              className="p-4 flex items-center justify-between gap-4"
                            >
                              <div>
                                <p className="text-sm font-medium text-[#071C2C]">
                                  {item.timeLabel && (
                                    <span className="tabular-nums text-[#103E57] mr-2">
                                      {item.timeLabel}
                                    </span>
                                  )}
                                  {item.title}
                                </p>
                                {item.notes && (
                                  <p className="text-xs text-[#103E57]/80 mt-0.5">
                                    {item.notes}
                                  </p>
                                )}
                              </div>

                              <div className="flex items-center gap-1 shrink-0">
                                <button
                                  type="button"
                                  disabled={idx === 0}
                                  aria-label={`Move ${item.title} up`}
                                  onClick={() => handleMoveItem(item.id, 'up')}
                                  className="w-8 h-8 inline-flex items-center justify-center border border-[#071C2C]/15 text-[#071C2C] disabled:opacity-30 cursor-pointer"
                                >
                                  <ArrowUp className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  disabled={idx === items.length - 1}
                                  aria-label={`Move ${item.title} down`}
                                  onClick={() => handleMoveItem(item.id, 'down')}
                                  className="w-8 h-8 inline-flex items-center justify-center border border-[#071C2C]/15 text-[#071C2C] disabled:opacity-30 cursor-pointer"
                                >
                                  <ArrowDown className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  aria-label={`Remove ${item.title}`}
                                  onClick={() => handleRemoveItem(item.id)}
                                  className="w-8 h-8 inline-flex items-center justify-center border border-[#071C2C]/15 text-red-700 hover:bg-red-50 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Trip Cost Estimator (Strictly User-Entered) */}
              <section className="bg-white border border-[#071C2C]/12 p-6 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#071C2C]/10">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <Wallet className="w-5 h-5 text-[#103E57]" aria-hidden="true" />
                      <h3 className="font-display text-2xl text-[#071C2C]">
                        {t.planner.budgetHeading}
                      </h3>
                    </div>
                    <p className="text-xs text-[#103E57] mt-1 leading-relaxed">
                      {t.planner.budgetDisclaimer}
                    </p>
                  </div>

                  <div className="inline-flex border border-[#071C2C]/20 p-0.5 self-start">
                    <button
                      type="button"
                      onClick={() => onChangeCurrency('USD')}
                      className={`px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                        currency === 'USD'
                          ? 'bg-[#071C2C] text-white'
                          : 'text-[#103E57]'
                      }`}
                    >
                      USD
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeCurrency('IDR')}
                      className={`px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                        currency === 'IDR'
                          ? 'bg-[#071C2C] text-white'
                          : 'text-[#103E57]'
                      }`}
                    >
                      IDR (~16k)
                    </button>
                  </div>
                </div>

                <form
                  onSubmit={handleAddExpense}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-3 bg-[#E8F0F2]/35 p-4 border border-[#071C2C]/10"
                >
                  <div className="sm:col-span-3">
                    <label
                      htmlFor="expense-category"
                      className="block text-[11px] font-semibold uppercase text-[#103E57] mb-1"
                    >
                      Category
                    </label>
                    <select
                      id="expense-category"
                      value={expenseCategory}
                      onChange={(e) =>
                        setExpenseCategory(e.target.value as BudgetCategory)
                      }
                      className="w-full min-h-[40px] px-2.5 py-1.5 text-sm bg-white border border-[#071C2C]/20"
                    >
                      {BUDGET_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-4">
                    <label
                      htmlFor="expense-label"
                      className="block text-[11px] font-semibold uppercase text-[#103E57] mb-1"
                    >
                      Item Description
                    </label>
                    <input
                      id="expense-label"
                      type="text"
                      value={expenseLabel}
                      onChange={(e) => setExpenseLabel(e.target.value)}
                      placeholder="Researched ferry ticket"
                      className="w-full min-h-[40px] px-3 py-1.5 text-sm bg-white border border-[#071C2C]/20"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="expense-amount"
                      className="block text-[11px] font-semibold uppercase text-[#103E57] mb-1"
                    >
                      Amount (USD)
                    </label>
                    <input
                      id="expense-amount"
                      type="number"
                      min={0}
                      step="0.01"
                      value={expenseAmountUsd}
                      onChange={(e) => setExpenseAmountUsd(e.target.value)}
                      placeholder="0.00"
                      className="w-full min-h-[40px] px-3 py-1.5 text-sm bg-white border border-[#071C2C]/20 tabular-nums"
                    />
                  </div>

                  <div className="sm:col-span-3 flex items-end">
                    <button
                      type="submit"
                      className="w-full min-h-[40px] bg-[#071C2C] text-white hover:bg-[#103E57] inline-flex items-center justify-center gap-1.5 text-xs font-semibold tracking-[0.14em] uppercase cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.planner.addExpenseBtn}</span>
                    </button>
                  </div>
                </form>

                {expenseError && (
                  <p role="alert" className="text-xs text-red-700 font-medium">
                    {expenseError}
                  </p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  <div className="md:col-span-7">
                    {activeTrip.budgetItems.length === 0 ? (
                      <p className="text-sm text-[#103E57]/80 py-4">
                        No cost estimates entered yet. All totals are strictly $0.00 until you log items.
                      </p>
                    ) : (
                      <ul className="divide-y divide-[#071C2C]/10 border border-[#071C2C]/12">
                        {activeTrip.budgetItems.map((item) => (
                          <li
                            key={item.id}
                            className="p-3.5 flex items-center justify-between gap-3 text-sm"
                          >
                            <div>
                              <p className="font-medium text-[#071C2C]">{item.label}</p>
                              <p className="text-xs text-[#103E57]">{item.category}</p>
                            </div>
                            <div className="flex items-center gap-3 shrink-0">
                              <span className="font-medium tabular-nums text-[#071C2C]">
                                {formatEstimateCurrency(item.amountUsd, currency)}
                              </span>
                              <button
                                type="button"
                                aria-label={`Delete expense ${item.label}`}
                                onClick={() => handleRemoveExpense(item.id)}
                                className="text-[#103E57] hover:text-red-700 cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="md:col-span-5 bg-[#071C2C] text-white p-5 space-y-3">
                    <p className="text-xs tracking-[0.16em] uppercase text-[#D8C5A5]">
                      {t.planner.totalEstimated}
                    </p>
                    <p
                      data-testid="budget-total-display"
                      className="font-display text-3xl text-white tabular-nums"
                    >
                      {formatEstimateCurrency(budgetSummary.totalUsd, currency)}
                    </p>
                    <div className="pt-3 border-t border-white/15 space-y-1.5 text-xs text-[#E8F0F2]/80">
                      {BUDGET_CATEGORIES.map((cat) => (
                        <div key={cat} className="flex items-center justify-between">
                          <span>{cat}</span>
                          <span className="tabular-nums">
                            {formatEstimateCurrency(budgetSummary.byCategory[cat], currency)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
