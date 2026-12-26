export type PlaceCategory = 'all' | 'nature' | 'heritage' | 'hills';

export type NavTab = 'explore' | 'guide' | 'map' | 'saved' | 'profile';

export type CrowdLevel = 'Low' | 'Moderate' | 'High';

export interface Place {
  id: string;
  name: string;
  tamilName: string;
  subtitle: string;
  category: Exclude<PlaceCategory, 'all'>;
  categoryLabel: string;
  distanceKm: string;
  driveMinutesFromTown: number;
  visitDuration: string;
  visitHoursNumeric: number;
  crowdLevel: CrowdLevel;
  bestTime: string;
  timing: string;
  entryFee: string;
  coordinates: [number, number];
  images: string[];
  fallbackImage: string;
  shortDescription: string;
  description: string;
  historicalSignificance: string;
  audioScript: string;
  highlights: string[];
  activities: string[];
  travelTips: string[];
  rating: string;
  accentColor: 'kaveri' | 'saffron' | 'emerald';
}

export interface CultureStory {
  id: string;
  title: string;
  tamilSubtitle: string;
  tag: string;
  description: string;
  detail: string;
  image: string;
  fallback: string;
  accent: 'saffron' | 'emerald' | 'kaveri';
}

export interface EconomyStat {
  label: string;
  tamil: string;
  description: string;
  icon: 'mango' | 'tamarind' | 'millet' | 'granite';
}

export interface Festival {
  name: string;
  month: string;
  description: string;
}

export interface FoodItem {
  id: string;
  name: string;
  spot: string;
  description: string;
  image: string;
  fallback: string;
  tag: string;
}

export interface ReachOption {
  mode: 'Road' | 'Rail' | 'Air';
  title: string;
  subtitle: string;
  details: string[];
  badge: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  isGuest: boolean;
  createdAt: string;
}

export interface UserTripData {
  favorites: string[];
  visited: string[];
  notes: Record<string, string>;
  generalNote: string;
  itinerary: string[];
}
