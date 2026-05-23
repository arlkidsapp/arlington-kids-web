import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getEventById } from '@/lib/data';
import { formatFullDate, getDateBadge } from '@/lib/dates';
import FavoriteButton from '@/components/FavoriteButton';
import { ArrowLeft, MapPin, Clock, DollarSign, Users, Tag, ExternalLink, Map as MapIcon } from 'lucide-react';

export const revalidate = 3600;

interface EventDetailPageProps {
  params: { id: string };
}

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const event = await getEventById(params.id);

  if (!event) {
    notFound();
  }

  const { day, month } = getDateBadge(event.date);
  const isFree = event.cost?.toLowerCase().includes('free');
  const mapUrl = event.address 
    ? `https://maps.google.com/?q=${encodeURIComponent(event.address)}`
    : null;

  return (
    <article className="max-w-4xl mx-auto px-6 py-12">
      {/* Back link */}
      <Link 
        href="/events" 
        className="inline-flex items-center gap-2 text-sm text-ink/60 hover:text-ink transition-colors mb-12"
      >
        <ArrowLeft className="w-4 h-4" />
        All events
      </Link>

      {/* Header */}
      <header className="mb-12">
        <div className="flex items-start gap-6 mb-8">
          {/* Date badge */}
          <div className="bg-ink text-cream px-5 py-4 rounded-2xl flex-shrink-0">
            <div className="text-xs font-medium tracking-widest mb-1">{month}</div>
            <div className="text-4xl font-display font-medium leading-none">{day}</div>
          </div>
          
          <div className="flex-1">
            <div className="text-xs font-medium tracking-widest text-coral uppercase mb-2">
              Event
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-medium leading-tight mb-3">
              {event.title}
            </h1>
            <p className="text-ink/60">{formatFullDate(event.date)}</p>
          </div>

          <FavoriteButton itemId={event.id} type="event" />
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {isFree && (
            <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-sage/15 text-sage rounded-full text-xs font-medium">
              FREE
            </span>
          )}
          {event.cost && !isFree && (
            <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-marigold/15 text-marigold rounded-full text-xs font-medium">
              {event.cost}
            </span>
          )}
          {event.ageRange && (
            <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-ink/5 text-ink/70 rounded-full text-xs font-medium">
              {event.ageRange}
            </span>
          )}
          {event.category && (
            <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-plum/15 text-plum rounded-full text-xs font-medium">
              {event.category}
            </span>
          )}
        </div>
      </header>

      {/* Info grid */}
      <div className="bg-white rounded-2xl p-8 mb-12 grid sm:grid-cols-2 gap-6 border border-ink/5">
        {event.time && (
          <InfoItem icon={<Clock className="w-4 h-4" />} label="When">
            {event.time}
          </InfoItem>
        )}
        <InfoItem icon={<MapPin className="w-4 h-4" />} label="Where">
          {event.location}
          {event.address && (
            <div className="text-sm text-ink/60 mt-1">{event.address}</div>
          )}
        </InfoItem>
        {event.cost && (
          <InfoItem icon={<DollarSign className="w-4 h-4" />} label="Cost">
            {event.cost}
          </InfoItem>
        )}
        {event.ageRange && (
          <InfoItem icon={<Users className="w-4 h-4" />} label="Ages">
            {event.ageRange}
          </InfoItem>
        )}
      </div>

      {/* Description */}
      {event.description && event.description !== 'No description available' && (
        <div className="mb-12">
          <h2 className="font-display text-2xl font-medium mb-4">About this event</h2>
          <p className="text-ink/80 leading-relaxed text-lg">
            {event.description}
          </p>
        </div>
      )}

      {/* Action buttons */}
      <div className="flex flex-wrap gap-3 pt-8 border-t border-ink/10">
        {mapUrl && (
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-ink text-cream px-6 py-3 rounded-full font-medium hover:bg-ink/80 transition-colors"
          >
            <MapIcon className="w-4 h-4" />
            Get directions
          </a>
        )}
        {event.url && (
          <a
            href={event.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-ink border border-ink/20 px-6 py-3 rounded-full font-medium hover:border-ink transition-colors"
          >
            Visit event page
            <ExternalLink className="w-4 h-4" />
          </a>
        )}
      </div>
    </article>
  );
}

function InfoItem({ 
  icon, 
  label, 
  children 
}: { 
  icon: React.ReactNode; 
  label: string; 
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 text-xs font-medium tracking-widest text-ink/50 uppercase mb-2">
        {icon}
        {label}
      </div>
      <div className="text-ink font-medium">
        {children}
      </div>
    </div>
  );
}
