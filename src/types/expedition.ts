export type AppLanguage = 'en' | 'id';
export type CurrencyCode = 'USD' | 'IDR';

export type AppRouteView =
  | 'home'
  | 'explore'
  | 'destination'
  | 'map'
  | 'planner'
  | 'journal'
  | 'article'
  | 'dashboard'
  | 'help'
  | 'not_found';

export type ExpeditionCategory =
  | 'All'
  | 'Marine & Reef'
  | 'Volcanic & Highland'
  | 'Island & Wildlife'
  | 'Cultural & Heritage';

export type DestinationRegion =
  | 'All'
  | 'Indonesia Archipelago'
  | 'East Asia'
  | 'Northern Europe'
  | 'South America';

export type DestinationSortOption =
  | 'featured'
  | 'name_asc'
  | 'name_desc'
  | 'season';

export interface PhotoAsset {
  src: string;
  alt: string;
  caption: string;
  photographer: string;
  license: string;
  sourceUrl: string;
}

export interface ReferenceLink {
  label: string;
  url: string;
}

export interface NearbyAttraction {
  id: string;
  name: string;
  kind: string;
  coordinates: [number, number];
  summary: string;
}

export interface SuggestedDayPlan {
  day: number;
  title: string;
  activities: string[];
}

export interface Destination {
  id: string;
  slug: string;
  name: string;
  province: string;
  country: string;
  region: Exclude<DestinationRegion, 'All'>;
  actualLocation: string;
  coordinates: string;
  numericCoords: [number, number];
  category: Exclude<ExpeditionCategory, 'All'>;
  bestVisitingPeriod: string;
  seasonNotes: string;
  shortDescription: string;
  fullOverview: string;
  activities: string[];
  nearbyAttractions: NearbyAttraction[];
  suggestedItinerary: SuggestedDayPlan[];
  travelInfo: {
    accessHub: string;
    localTransit: string;
    conservationStatus: string;
    terrainNotes: string;
    entryFeeNote: string;
  };
  sourceVerification: {
    sourceName: string;
    lastVerified: string;
  };
  referenceLinks: ReferenceLink[];
  relatedIds: string[];
  image: PhotoAsset;
  gallery: PhotoAsset[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  linkedCategory: Exclude<ExpeditionCategory, 'All'>;
  image: PhotoAsset;
}

export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  publisher?: string;
  externalUrl?: string;
  isExternalDispatch?: boolean;
  featured?: boolean;
  excerpt: string;
  paragraphs: string[];
  image: PhotoAsset;
  relatedDestinationIds: string[];
}

export interface InquiryFormData {
  fullName: string;
  email: string;
  destinationId: string;
  departureDate: string;
  returnDate: string;
  travelers: number;
  preferences: string[];
  message: string;
}

export type InquiryErrors = Partial<Record<keyof InquiryFormData, string>>;

export type InquiryMode = 'submitted_backend' | 'preview_only';

export interface InquirySubmission {
  mode: InquiryMode;
  referenceId: string;
  submittedAt: string;
  data: InquiryFormData;
  destinationLabel: string;
}

export type BudgetCategory =
  | 'Transportation'
  | 'Accommodation'
  | 'Food'
  | 'Activities'
  | 'Other expenses';

export interface ItineraryItem {
  id: string;
  dayNumber: number;
  sortOrder: number;
  title: string;
  timeLabel: string;
  notes: string;
}

export interface BudgetEstimateItem {
  id: string;
  category: BudgetCategory;
  label: string;
  amountUsd: number;
}

export interface PlannedTrip {
  id: string;
  title: string;
  destinationId: string;
  startDate: string;
  endDate: string;
  travelers: number;
  notes: string;
  itinerary: ItineraryItem[];
  budgetItems: BudgetEstimateItem[];
  updatedAt: string;
}

export type TripStatus = 'current' | 'upcoming' | 'past';

export type SupportCategoryId =
  | 'trip-planning-help'
  | 'destination-information'
  | 'account-and-profile'
  | 'saved-destinations-and-favorites'
  | 'itinerary-and-schedule'
  | 'maps-and-navigation'
  | 'technical-issues'
  | 'travel-guidelines-and-safety'
  | 'contact-support';

export interface HelpCategory {
  id: SupportCategoryId;
  title: string;
  titleId: string;
  description: string;
  descriptionId: string;
}

export interface FaqItem {
  id: string;
  categoryId: SupportCategoryId;
  popular?: boolean;
  question: string;
  questionId: string;
  answer: string;
  answerId: string;
  relatedIds: string[];
}

export interface HelpGuide {
  id: string;
  categoryId: SupportCategoryId;
  title: string;
  titleId: string;
  summary: string;
  summaryId: string;
  steps: string[];
  stepsId: string[];
}

export interface TicketMessage {
  id: string;
  sender: 'traveler' | 'system_note';
  body: string;
  createdAt: string;
}

export interface SupportTicket {
  id: string;
  referenceCode: string;
  fullName: string;
  email: string;
  categoryId: SupportCategoryId;
  subject: string;
  description: string;
  attachmentName?: string;
  status: 'open' | 'pending_user' | 'resolved';
  createdAt: string;
  updatedAt: string;
  messages: TicketMessage[];
}

export interface UserSessionProfile {
  mode: 'guest' | 'supabase';
  userId: string;
  email: string;
  fullName: string;
}
