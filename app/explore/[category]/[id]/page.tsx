import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getPlaceById } from '@/lib/data';
import { getCategoryInfo } from '@/lib/types';
import FavoriteButton from '@/components/FavoriteButton';
import { ArrowLeft, MapPin, DollarSign, Users, Clock, Phone, ExternalLink, Map as MapIcon, Home, Sun, Car, Sparkles } from 'lucide-react';

export const revalidate = 3600;

interface PlaceDetailPageProps {
  params: { category: string; id: string };
}

export default async function PlaceDetailPage({ params }: PlaceDetailPageProps) {
  const place = await getPlaceById(params.id);

  if (!place) {
    notFound();
  }

  const category = getCategoryInfo(place.category);
  const isFree = place.admission?.toLowerCase().includes('free');
  const mapUrl = `https://maps.google.com/?q=${encodeURIComponent(place.address)}`;

  return (
    <article className="max-w-4xl mx-auto px-6 py-12">
      {/* Back link */}
      <Link 
        href={`/explore/${place.category}`}
        className="inline-flex items-center gap-2 text-sm text-ink/60 hover:text-ink transition-colors mb-12"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to {category.name}
      </Link>

      {/* Hero */}
      <header className="mb-12">
        <div 
          className="rounded-3xl p-12 mb-8 relative overflow-hidden"
          style={{ background: category.bgColor }}
        >
          {/* Background icon */}
          <div className="absolute -right-8 -bottom-8 text-[280px] opacity-15 leading-none">
            {category.icon}
          </div>
          
          <div className="relative flex items-start justify-between">
            <div>
              <span className={`inline-block ${category.tagClass} px-3 py-1 rounded-full text-[10px] font-medium tracking-wider uppercase mb-4`}>
                {category.name}
              </span>
              <h1 className="font-display text-4xl md:text-5xl font-medium leading-tight mb-3 max-w-2xl">
                {place.name}
              </h1>
              <p className="text-ink/70 max-w-xl">
                {place.description}
              </p>
            </div>
            <FavoriteButton itemId={place.id} type="place" white />
          </div>
        </div>

        {/* Pills */}
        <div className="flex flex-wrap gap-2">
          {place.indoor && (
            <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-sky/10 text-sky rounded-full text-xs font-medium">
              <Home className="w-3 h-3" strokeWidth={2} />
              Indoor
            </span>
          )}
          {place.outdoor && (
            <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-sage/15 text-sage rounded-full text-xs font-medium">
              <Sun className="w-3 h-3" strokeWidth={2} />
              Outdoor
            </span>
          )}
          {isFree && (
            <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-sage/15 text-sage rounded-full text-xs font-medium">
              FREE
            </span>
          )}
          <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-ink/5 text-ink/70 rounded-full text-xs font-medium">
            {place.age_range}
          </span>
        </div>
      </header>

      {/* Info grid */}
      <div className="bg-white rounded-2xl p-8 mb-12 grid sm:grid-cols-2 gap-6 border border-ink/5">
        <InfoItem icon={<MapPin className="w-4 h-4" />} label="Address">
          {place.address}
          <div className="text-sm text-ink/60 mt-1">{place.distance_from_arlington} from Arlington</div>
        </InfoItem>
        <InfoItem icon={<DollarSign className="w-4 h-4" />} label="Admission">
          <span className={isFree ? 'text-sage' : ''}>{place.admission}</span>
        </InfoItem>
        <InfoItem icon={<Users className="w-4 h-4" />} label="Ages">
          {place.age_range}
        </InfoItem>
        {place.hours && (
          <InfoItem icon={<Clock className="w-4 h-4" />} label="Hours">
            {place.hours}
          </InfoItem>
        )}
        {place.parking && (
          <InfoItem icon={<Car className="w-4 h-4" />} label="Parking">
            {place.parking}
          </InfoItem>
        )}
        {place.phone && (
          <InfoItem icon={<Phone className="w-4 h-4" />} label="Phone">
            <a href={`tel:${place.phone}`} className="hover:text-coral">
              {place.phone}
            </a>
          </InfoItem>
        )}
      </div>

      {/* Notes / Tips */}
      {place.notes && (
        <div className="bg-marigold/10 rounded-2xl p-6 mb-12 border border-marigold/20">
          <div className="flex items-center gap-2 text-xs font-medium tracking-widest text-marigold uppercase mb-3">
            <Sparkles className="w-4 h-4" />
            Local tips
          </div>
          <p className="text-ink/80 leading-relaxed">
            {place.notes}
          </p>
        </div>
      )}

      {/* Action buttons */}
      <div className="flex flex-wrap gap-3 pt-8 border-t border-ink/10">
        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-ink text-cream px-6 py-3 rounded-full font-medium hover:bg-ink/80 transition-colors"
        >
          <MapIcon className="w-4 h-4" />
          Get directions
        </a>
        {place.phone && (
          <a
            href={`tel:${place.phone}`}
            className="inline-flex items-center gap-2 bg-white text-ink border border-ink/20 px-6 py-3 rounded-full font-medium hover:border-ink transition-colors"
          >
            <Phone className="w-4 h-4" />
            Call
          </a>
        )}
        {place.website && (
          <a
            href={place.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-ink border border-ink/20 px-6 py-3 rounded-full font-medium hover:border-ink transition-colors"
          >
            Visit website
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
