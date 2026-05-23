import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getPlacesByCategory } from '@/lib/data';
import { CATEGORIES, getCategoryInfo } from '@/lib/types';
import PlaceCard from '@/components/PlaceCard';
import { ArrowLeft } from 'lucide-react';

export const revalidate = 3600;

interface CategoryPageProps {
  params: { category: string };
}

export async function generateStaticParams() {
  return Object.keys(CATEGORIES).map(category => ({ category }));
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const category = getCategoryInfo(params.category);
  
  if (!CATEGORIES[params.category]) {
    notFound();
  }

  const places = await getPlacesByCategory(params.category);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Back link */}
      <Link 
        href="/explore" 
        className="inline-flex items-center gap-2 text-sm text-ink/60 hover:text-ink transition-colors mb-12"
      >
        <ArrowLeft className="w-4 h-4" />
        All categories
      </Link>

      {/* Header */}
      <div className="mb-12">
        <div 
          className="inline-flex items-center justify-center w-20 h-20 rounded-2xl text-5xl mb-6"
          style={{ background: category.bgColor }}
        >
          {category.icon}
        </div>
        <h1 className="font-display text-5xl md:text-6xl font-medium leading-tight mb-4">
          {category.name}
        </h1>
        <p className="text-lg text-ink/60 max-w-xl">
          {category.description}
        </p>
        <div className="mt-4 text-sm text-ink/50">
          {places.length} {places.length === 1 ? 'place' : 'places'}
        </div>
      </div>

      {/* Places grid */}
      {places.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-ink/60">No places in this category yet.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {places.map(place => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>
      )}
    </div>
  );
}
