import { getPlaces, getCategoriesWithCounts } from '@/lib/data';
import { CATEGORIES } from '@/lib/types';
import ExploreClient from './ExploreClient';

export const revalidate = 3600;

export default async function ExplorePage() {
  const [places, categoryCounts] = await Promise.all([
    getPlaces(),
    getCategoriesWithCounts(),
  ]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-12">
        <div className="text-xs font-medium tracking-widest text-marigold uppercase mb-3">
          Explore
        </div>
        <h1 className="font-display text-6xl font-medium leading-tight mb-4">
          Places to <em className="italic">discover</em>
        </h1>
        <p className="text-lg text-ink/60 max-w-xl">
          {places.length} hand-picked spots, organized by category. Browse by theme or see them all.
        </p>
      </div>

      <ExploreClient places={places} categoryCounts={categoryCounts} />
    </div>
  );
}
