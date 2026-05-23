'use client';

import { useState, useMemo } from 'react';
import { Event } from '@/lib/types';
import { isEventThisWeek, isWeekend, sortEventsByDate, groupEventsByDate } from '@/lib/dates';
import { formatFullDate } from '@/lib/dates';
import EventCard from '@/components/EventCard';
import { Search, Calendar, DollarSign, Sparkles } from 'lucide-react';

type Filter = 'all' | 'this-week' | 'weekend' | 'free';

interface EventsListClientProps {
  events: Event[];
}

export default function EventsListClient({ events }: EventsListClientProps) {
  const [filter, setFilter] = useState<Filter>('all');
  const [search, setSearch] = useState('');

  const filteredEvents = useMemo(() => {
    let filtered = events;

    // Apply search
    if (search.trim()) {
      const term = search.toLowerCase();
      filtered = filtered.filter(e => 
        e.title.toLowerCase().includes(term) ||
        e.description.toLowerCase().includes(term) ||
        e.location.toLowerCase().includes(term)
      );
    }

    // Apply filter
    switch (filter) {
      case 'this-week':
        filtered = filtered.filter(e => isEventThisWeek(e.date));
        break;
      case 'weekend':
        filtered = filtered.filter(e => isWeekend(e.date));
        break;
      case 'free':
        filtered = filtered.filter(e => e.cost?.toLowerCase().includes('free'));
        break;
    }

    return sortEventsByDate(filtered);
  }, [events, filter, search]);

  const grouped = useMemo(() => groupEventsByDate(filteredEvents), [filteredEvents]);
  const sortedDates = Object.keys(grouped).sort();

  return (
    <div>
      {/* Search & Filters */}
      <div className="bg-white rounded-2xl p-6 mb-12 border border-ink/5">
        {/* Search */}
        <div className="relative mb-5">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/40" strokeWidth={1.5} />
          <input
            type="text"
            placeholder="Search events by title, location, or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-cream rounded-xl border border-transparent focus:border-ink/20 focus:outline-none transition-colors"
          />
        </div>

        {/* Filter chips */}
        <div className="flex flex-wrap gap-2">
          <FilterChip 
            active={filter === 'all'} 
            onClick={() => setFilter('all')}
            icon={<Sparkles className="w-3.5 h-3.5" strokeWidth={1.5} />}
          >
            All events
          </FilterChip>
          <FilterChip 
            active={filter === 'this-week'} 
            onClick={() => setFilter('this-week')}
            icon={<Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />}
          >
            This week
          </FilterChip>
          <FilterChip 
            active={filter === 'weekend'} 
            onClick={() => setFilter('weekend')}
          >
            Weekend
          </FilterChip>
          <FilterChip 
            active={filter === 'free'} 
            onClick={() => setFilter('free')}
            icon={<DollarSign className="w-3.5 h-3.5" strokeWidth={1.5} />}
          >
            Free
          </FilterChip>
        </div>
      </div>

      {/* Results */}
      {filteredEvents.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="font-display text-2xl font-medium mb-2">No events found</h3>
          <p className="text-ink/60">
            {search ? `No events match "${search}"` : 'Try a different filter'}
          </p>
        </div>
      ) : (
        <div className="space-y-12">
          {sortedDates.map(date => (
            <div key={date}>
              <h2 className="font-display text-2xl font-medium mb-6 pb-2 border-b border-ink/10">
                {formatFullDate(date)}
                <span className="ml-3 text-sm text-ink/50 font-body font-normal">
                  {grouped[date].length} {grouped[date].length === 1 ? 'event' : 'events'}
                </span>
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {grouped[date].map(event => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function FilterChip({ 
  active, 
  onClick, 
  children, 
  icon 
}: { 
  active: boolean; 
  onClick: () => void; 
  children: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`
        inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all
        ${active 
          ? 'bg-ink text-cream' 
          : 'bg-cream text-ink/70 hover:bg-ink/5'
        }
      `}
    >
      {icon}
      {children}
    </button>
  );
}
