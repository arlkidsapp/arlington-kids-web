import { Event, Place, Restaurant } from './types';

// CHANGE THIS to your GitHub username after setup!
const GITHUB_USERNAME = 'arlkidsapp';
const DATA_REPO = 'arlington-kids-data';
const BRANCH = 'main';

const BASE_URL = `https://raw.githubusercontent.com/${GITHUB_USERNAME}/${DATA_REPO}/${BRANCH}`;

// Revalidate every hour (3600 seconds)
const REVALIDATE_SECONDS = 3600;

/**
 * Fetch events from GitHub data repo
 */
export async function getEvents(): Promise<Event[]> {
  try {
    const res = await fetch(`${BASE_URL}/approved_events.json`, {
      next: { revalidate: REVALIDATE_SECONDS },
    });

    if (!res.ok) {
      console.error('Failed to fetch events:', res.status);
      return getFallbackEvents();
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error('Error fetching events:', error);
    return getFallbackEvents();
  }
}

/**
 * Fetch single event by ID
 */
export async function getEventById(id: string): Promise<Event | null> {
  const events = await getEvents();
  return events.find(e => e.id === id) || null;
}

/**
 * Fetch places from GitHub data repo
 */
export async function getPlaces(): Promise<Place[]> {
  try {
    const res = await fetch(`${BASE_URL}/explore_places_final.json`, {
      next: { revalidate: REVALIDATE_SECONDS },
    });

    if (!res.ok) {
      console.error('Failed to fetch places:', res.status);
      return getFallbackPlaces();
    }

    const data = await res.json();
    // Handle both formats: {places: [...]} or just [...]
    return data.places || data;
  } catch (error) {
    console.error('Error fetching places:', error);
    return getFallbackPlaces();
  }
}

/**
 * Get places by category
 */
export async function getPlacesByCategory(category: string): Promise<Place[]> {
  const places = await getPlaces();
  return places.filter(p => p.category === category);
}

/**
 * Get single place by ID
 */
export async function getPlaceById(id: string): Promise<Place | null> {
  const places = await getPlaces();
  return places.find(p => p.id === id) || null;
}

/**
 * Fetch restaurants from GitHub data repo
 */
export async function getRestaurants(): Promise<Restaurant[]> {
  try {
    const res = await fetch(`${BASE_URL}/restaurants.json`, {
      next: { revalidate: REVALIDATE_SECONDS },
    });

    if (!res.ok) {
      console.error('Failed to fetch restaurants:', res.status);
      return [];
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error('Error fetching restaurants:', error);
    return [];
  }
}

/**
 * Get restaurant by ID
 */
export async function getRestaurantById(id: string): Promise<Restaurant | null> {
  const restaurants = await getRestaurants();
  return restaurants.find(r => r.id === id) || null;
}

/**
 * Get featured events (next 7 days, prioritize free)
 */
export async function getFeaturedEvents(limit = 6): Promise<Event[]> {
  const events = await getEvents();
  
  // Sort by date, then by free status
  const sorted = [...events].sort((a, b) => {
    // Free events first if same date
    const aFree = a.cost?.toLowerCase().includes('free') ? -1 : 0;
    const bFree = b.cost?.toLowerCase().includes('free') ? -1 : 0;
    
    if (a.date === b.date) {
      return aFree - bFree;
    }
    
    return a.date.localeCompare(b.date);
  });
  
  return sorted.slice(0, limit);
}

/**
 * Get categories with counts
 */
export async function getCategoriesWithCounts() {
  const places = await getPlaces();
  
  const counts: Record<string, number> = {};
  places.forEach(place => {
    counts[place.category] = (counts[place.category] || 0) + 1;
  });
  
  return counts;
}

// Fallback data if GitHub fetch fails (for local dev or network issues)
function getFallbackEvents(): Event[] {
  return [];
}

function getFallbackPlaces(): Place[] {
  return [];
}
