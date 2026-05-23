'use client';

import { useState, useEffect } from 'react';
import { Event, Place, Restaurant } from '@/lib/types';
import EventCard from '@/components/EventCard';
import PlaceCard from '@/components/PlaceCard';
import { Heart } from 'lucide-react';

interface FavoritesClientProps {
  events: Event[];
  places: Place[];
  restaurants: Restaurant[];
}

export default function FavoritesClient({ events, places, restaurants }: FavoritesClientProps) {
  const [favoriteEventIds, setFavoriteEventIds] = useState<string[]>([]);
  const [favoritePlaceIds, setFavoritePlaceIds] = useState<string[]>([]);
  const [favoriteRestaurantIds, setFavoriteRestaurantIds] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    loadFavorites();
    setMounted(true);

    const handleChange = () => loadFavorites();
    window.addEventListener('favoritesChanged', handleChange);
    return () => window.removeEventListener('favoritesChanged', handleChange);
  }, []);

  const loadFavorites = () => {
    try {
      const events = JSON.parse(localStorage.getItem('favorites_events') || '[]');
      const places = JSON.parse(localStorage.getItem('favorites_places') || '[]');
      const restaurants = JSON.parse(localStorage.getItem('favorites_restaurants') || '[]');
      setFavoriteEventIds(events);
      setFavoritePlaceIds(places);
      setFavoriteRestaurantIds(restaurants);
    } catch {
      // ignore
    }
  };

  if (!mounted) {
    return <div className="text-center py-20 text-ink/40">Loading...</div>;
  }

  const favoriteEvents = events.filter(e => favoriteEventIds.includes(e.id));
  const favoritePlaces = places.filter(p => favoritePlaceIds.includes(p.id));
  const favoriteRestaurants = restaurants.filter(r => favoriteRestaurantIds.includes(r.id));
  const totalFavorites = favoriteEvents.length + favoritePlaces.length + favoriteRestaurants.length;

  if (totalFavorites === 0) {
    return (
      <div className="bg-white rounded-3xl p-16 text-center border border-ink/5">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-coral/10 rounded-2xl mb-6">
          <Heart className="w-10 h-10 text-coral" strokeWidth={1.5} />
        </div>
        <h2 className="font-display text-3xl font-medium mb-3">No favorites yet</h2>
        <p className="text-ink/60 max-w-md mx-auto">
          Tap the ♡ on any event or place to save it here. Your favorites stay on this device.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-16">
      {favoriteEvents.length > 0 && (
        <section>
          <h2 className="font-display text-3xl font-medium mb-6 pb-3 border-b border-ink/10">
            Events
            <span className="ml-3 text-sm text-ink/50 font-body font-normal">
              {favoriteEvents.length}
            </span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteEvents.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </section>
      )}

      {favoritePlaces.length > 0 && (
        <section>
          <h2 className="font-display text-3xl font-medium mb-6 pb-3 border-b border-ink/10">
            Places
            <span className="ml-3 text-sm text-ink/50 font-body font-normal">
              {favoritePlaces.length}
            </span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoritePlaces.map(place => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        </section>
      )}

      {favoriteRestaurants.length > 0 && (
        <section>
          <h2 className="font-display text-3xl font-medium mb-6 pb-3 border-b border-ink/10">
            Restaurants
            <span className="ml-3 text-sm text-ink/50 font-body font-normal">
              {favoriteRestaurants.length}
            </span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteRestaurants.map(restaurant => (
              <div key={restaurant.id} className="bg-white rounded-2xl p-6">
                <h3 className="font-display text-xl font-medium mb-2">{restaurant.name}</h3>
                <p className="text-sm text-ink/60">{restaurant.cuisine}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
