import { getEvents } from '@/lib/data';
import EventsListClient from './EventsListClient';

export const revalidate = 3600;

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-12">
        <div className="text-xs font-medium tracking-widest text-coral uppercase mb-3">
          Events
        </div>
        <h1 className="font-display text-6xl font-medium leading-tight mb-4">
          What's happening
        </h1>
        <p className="text-lg text-ink/60 max-w-xl">
          {events.length} family-friendly events curated from across Arlington and surrounding areas.
        </p>
      </div>

      <EventsListClient events={events} />
    </div>
  );
}
