import { getEvents, getPlaces, getRestaurants } from '@/lib/data';
import FavoritesClient from './FavoritesClient';

export const revalidate = 3600;

export default async function FavoritesPage() {
  const [events, places, restaurants] = await Promise.all([
    getEvents(),
    getPlaces(),
    getRestaurants(),
  ]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-12">
        <div className="text-xs font-medium tracking-widest text-coral uppercase mb-3">
          Saved
        </div>
        <h1 className="font-display text-6xl font-medium leading-tight mb-4">
          Your <em className="italic">favorites</em>
        </h1>
        <p className="text-lg text-ink/60 max-w-xl">
          Everything you've saved, all in one place.
        </p>
      </div>

      <FavoritesClient events={events} places={places} restaurants={restaurants} />
    </div>
  );
}
