'use client';

import { useState, useMemo } from 'react';
import { Place, CATEGORIES } from '@/lib/types';
import CategoryCard from '@/components/CategoryCard';
import PlaceCard from '@/components/PlaceCard';
import { Search, Grid3x3, List } from 'lucide-react';

type ViewMode = 'categories' | 'list';

interface ExploreClientProps {
  places: Place[];
  categoryCounts: Record<string, number>;
}

export default function ExploreClient({ places, categoryCounts }: ExploreClientProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('categories');
  const [search, setSearch] = useState('');

  const filteredPlaces = useMemo(() => {
    if (!search.trim()) return places;
    
    const term = search.toLowerCase();
    return places.filter(p =>
      p.name.toLowerCase().includes(term) ||
      p.description.toLowerCase().includes(term) ||
      p.address.toLowerCase().includes(term)
    );
  }, [places, search]);

  return (
    <div>
      {/* View toggle and search */}
      <div className="flex flex-col sm:flex-row gap-4 mb-12">
        {/* Toggle */}
        <div className="inline-flex bg-white rounded-full p-1 border border-ink/10 self-start">
          <button
            onClick={() => setViewMode('categories')}
            className={`
              inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-all
              ${viewMode === 'categories' 
                ? 'bg-ink text-cream' 
                : 'text-ink/70 hover:text-ink'
              }
            `}
          >
            <Grid3x3 className="w-3.5 h-3.5" strokeWidth={1.5} />
            Categories
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`
              inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-all
              ${viewMode === 'list' 
                ? 'bg-ink text-cream' 
                : 'text-ink/70 hover:text-ink'
              }
            `}
          >
            <List className="w-3.5 h-3.5" strokeWidth={1.5} />
            All places
          </button>
        </div>

        {/* Search */}
        {viewMode === 'list' && (
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/40" strokeWidth={1.5} />
            <input
              type="text"
              placeholder="Search places..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white rounded-full border border-ink/10 focus:border-ink/30 focus:outline-none transition-colors"
            />
          </div>
        )}
      </div>

      {/* Content */}
      {viewMode === 'categories' ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.values(CATEGORIES).map(category => (
            <CategoryCard 
              key={category.id} 
              category={category} 
              count={categoryCounts[category.id] || 0}
            />
          ))}
        </div>
      ) : (
        <>
          {filteredPlaces.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="font-display text-2xl font-medium mb-2">No places found</h3>
              <p className="text-ink/60">Try a different search term</p>
            </div>
          ) : (
            <>
              <div className="mb-6 text-sm text-ink/60">
                Showing {filteredPlaces.length} of {places.length} places
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPlaces.map(place => (
                  <PlaceCard key={place.id} place={place} />
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
