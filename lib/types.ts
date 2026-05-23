// Event type
export interface Event {
  id: string;
  title: string;
  date: string;
  time?: string | null;
  location: string;
  address?: string | null;
  description: string;
  ageRange?: string | null;
  cost?: string | null;
  url?: string | null;
  category?: string | null;
}

// Place type
export interface Place {
  id: string;
  name: string;
  category: string;
  description: string;
  address: string;
  distance_from_arlington: string;
  admission: string;
  age_range: string;
  indoor: boolean;
  outdoor: boolean;
  website?: string | null;
  phone?: string | null;
  hours?: string | null;
  parking?: string | null;
  notes?: string | null;
}

// Restaurant type
export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  description: string;
  address: string;
  distance_from_arlington: string;
  price_range: string;
  kid_friendly: boolean;
  has_high_chairs: boolean;
  has_kids_menu: boolean;
  website?: string | null;
  phone?: string | null;
  hours?: string | null;
  parking?: string | null;
  notes?: string | null;
}

// Category info
export interface CategoryInfo {
  id: string;
  name: string;
  icon: string;
  tagClass: string;
  description: string;
  bgColor: string;
}

// Category map
export const CATEGORIES: Record<string, CategoryInfo> = {
  museums_learning: {
    id: 'museums_learning',
    name: 'Museums & Learning',
    icon: '🏛️',
    tagClass: 'tag-museums',
    description: 'Museums, libraries, and educational adventures',
    bgColor: '#E8DFF0',
  },
  nature_hiking: {
    id: 'nature_hiking',
    name: 'Nature & Hiking',
    icon: '🌳',
    tagClass: 'tag-nature',
    description: 'Trails, nature centers, and outdoor exploration',
    bgColor: '#E0EFD8',
  },
  playgrounds_parks: {
    id: 'playgrounds_parks',
    name: 'Playgrounds & Parks',
    icon: '🛝',
    tagClass: 'tag-parks',
    description: 'Local parks and creative playgrounds',
    bgColor: '#FFE8C5',
  },
  indoor_play: {
    id: 'indoor_play',
    name: 'Indoor Play & Fun',
    icon: '🎪',
    tagClass: 'tag-indoor',
    description: 'Rainy day havens and indoor entertainment',
    bgColor: '#FCDDE8',
  },
  animals_farms: {
    id: 'animals_farms',
    name: 'Animals & Farms',
    icon: '🐄',
    tagClass: 'tag-animals',
    description: 'Petting zoos, aquariums, and working farms',
    bgColor: '#F0E4D7',
  },
  sports_recreation: {
    id: 'sports_recreation',
    name: 'Sports & Recreation',
    icon: '⛳',
    tagClass: 'tag-sports',
    description: 'Mini golf, ice skating, and active fun',
    bgColor: '#D5E5F5',
  },
  arts_entertainment: {
    id: 'arts_entertainment',
    name: 'Arts & Entertainment',
    icon: '🎨',
    tagClass: 'tag-arts',
    description: 'Theaters, art centers, and live shows',
    bgColor: '#FFD8D8',
  },
  vineyards_breweries: {
    id: 'vineyards_breweries',
    name: 'Vineyards & Breweries',
    icon: '🍷',
    tagClass: 'tag-vineyards',
    description: 'Family-friendly wineries and breweries',
    bgColor: '#E8D5D8',
  },
};

export function getCategoryInfo(categoryId: string): CategoryInfo {
  return CATEGORIES[categoryId] || {
    id: 'other',
    name: 'Other',
    icon: '📍',
    tagClass: '',
    description: '',
    bgColor: '#F0F0F0',
  };
}
