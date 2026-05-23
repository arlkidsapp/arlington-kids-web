'use client';

import Link from 'next/link';
import { Place, getCategoryInfo } from '@/lib/types';
import FavoriteButton from './FavoriteButton';
import { MapPin, DollarSign, Home, Sun } from 'lucide-react';

interface PlaceCardProps {
  place: Place;
}

export default function PlaceCard({ place }: PlaceCardProps) {
  const category = getCategoryInfo(place.category);
  const isFree = place.admission?.toLowerCase().includes('free');

  return (
    <Link href={`/explore/${place.category}/${place.id}`}>
      <article className="group bg-white rounded-2xl overflow-hidden card-hover">
        {/* Category-colored header */}
        <div 
          className="h-32 relative flex items-center justify-center overflow-hidden"
          style={{ background: category.bgColor }}
        >
          {/* Large category icon as background decoration */}
          <div className="absolute inset-0 flex items-center justify-center opacity-30 text-9xl">
            {category.icon}
          </div>
          {/* Main icon */}
          <div className="relative text-6xl drop-shadow-sm">
            {category.icon}
          </div>
          {/* Favorite button */}
          <div className="absolute top-3 right-3">
            <FavoriteButton itemId={place.id} type="place" white />
          </div>
        </div>

        <div className="p-5">
          {/* Category tag */}
          <span className={`inline-block ${category.tagClass} px-3 py-1 rounded-full text-[10px] font-medium tracking-wider uppercase mb-3`}>
            {category.name}
          </span>

          {/* Name */}
          <h3 className="font-display text-xl font-medium mb-2 leading-tight">
            {place.name}
          </h3>

          {/* Description */}
          <p className="text-ink/70 text-sm leading-relaxed line-clamp-2 mb-4">
            {place.description}
          </p>

          {/* Meta info */}
          <div className="space-y-2 text-xs text-ink/60">
            <div className="flex items-center gap-2">
              <MapPin className="w-3 h-3" strokeWidth={1.5} />
              <span>{place.distance_from_arlington} from Arlington</span>
            </div>
            <div className="flex items-center gap-2">
              <DollarSign className="w-3 h-3" strokeWidth={1.5} />
              <span className={isFree ? 'text-sage font-medium' : ''}>
                {place.admission}
              </span>
            </div>
          </div>

          {/* Indoor/Outdoor pills */}
          <div className="flex gap-1.5 mt-4">
            {place.indoor && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-sky/10 text-sky rounded-full text-[10px] font-medium">
                <Home className="w-2.5 h-2.5" strokeWidth={2} />
                Indoor
              </span>
            )}
            {place.outdoor && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-sage/15 text-sage rounded-full text-[10px] font-medium">
                <Sun className="w-2.5 h-2.5" strokeWidth={2} />
                Outdoor
              </span>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}
