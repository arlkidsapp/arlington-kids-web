'use client';

import Link from 'next/link';
import { Event } from '@/lib/types';
import { getDateBadge, formatEventDate } from '@/lib/dates';
import FavoriteButton from './FavoriteButton';
import { MapPin, Clock, Tag } from 'lucide-react';

interface EventCardProps {
  event: Event;
  featured?: boolean;
}

export default function EventCard({ event, featured = false }: EventCardProps) {
  const { day, month } = getDateBadge(event.date);
  const dateLabel = formatEventDate(event.date);
  const isFree = event.cost?.toLowerCase().includes('free');

  return (
    <Link href={`/events/${event.id}`}>
      <article className={`
        group relative bg-white rounded-2xl overflow-hidden card-hover
        ${featured ? 'p-8' : 'p-6'}
      `}>
        {/* Decorative corner element */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-marigold/5 rounded-bl-full" />
        
        {/* Header: Date + Favorite */}
        <div className="relative flex items-start justify-between mb-6">
          <div className="flex flex-col items-center">
            <div className="bg-ink text-cream px-4 py-3 rounded-xl">
              <div className="text-[10px] font-medium tracking-widest mb-0.5">{month}</div>
              <div className="text-2xl font-display font-medium leading-none">{day}</div>
            </div>
            <div className="text-xs text-ink/50 mt-2 font-medium">{dateLabel}</div>
          </div>
          
          <FavoriteButton itemId={event.id} type="event" />
        </div>

        {/* Title */}
        <h3 className={`
          font-display font-medium mb-3 leading-tight
          ${featured ? 'text-2xl' : 'text-xl'}
        `}>
          {event.title}
        </h3>

        {/* Description */}
        {event.description && (
          <p className="text-ink/70 text-sm mb-4 leading-relaxed line-clamp-2">
            {event.description}
          </p>
        )}

        {/* Meta info */}
        <div className="space-y-2 text-sm">
          {event.time && (
            <div className="flex items-center gap-2 text-ink/70">
              <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>{event.time}</span>
            </div>
          )}
          
          <div className="flex items-center gap-2 text-ink/70">
            <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span className="line-clamp-1">{event.location}</span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-4">
          {isFree && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-sage/15 text-sage rounded-full text-xs font-medium">
              FREE
            </span>
          )}
          {event.cost && !isFree && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-marigold/15 text-marigold rounded-full text-xs font-medium">
              {event.cost}
            </span>
          )}
          {event.ageRange && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-ink/5 text-ink/70 rounded-full text-xs font-medium">
              {event.ageRange}
            </span>
          )}
        </div>

        {/* Subtle arrow indicator */}
        <div className="absolute bottom-6 right-6 text-ink/30 group-hover:text-ink transition-colors text-xl">
          →
        </div>
      </article>
    </Link>
  );
}
