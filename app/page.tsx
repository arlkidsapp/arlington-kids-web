import Link from 'next/link';
import { getFeaturedEvents, getCategoriesWithCounts } from '@/lib/data';
import { CATEGORIES } from '@/lib/types';
import EventCard from '@/components/EventCard';
import CategoryCard from '@/components/CategoryCard';
import { ArrowRight } from 'lucide-react';

export const revalidate = 3600; // Revalidate every hour

export default async function HomePage() {
  const [featuredEvents, categoryCounts] = await Promise.all([
    getFeaturedEvents(4),
    getCategoriesWithCounts(),
  ]);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden texture-overlay">
        <div className="max-w-7xl mx-auto px-6 pt-20 pb-32">
          {/* Decorative elements */}
          <div className="absolute top-32 right-20 w-72 h-72 bg-marigold/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-coral/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-sage/10 rounded-full blur-3xl" />
          
          <div className="relative">
            {/* Date stamp */}
            <div className="inline-flex items-center gap-2 mb-8 text-xs font-medium tracking-widest text-ink/60 uppercase">
              <span className="w-8 h-px bg-ink/30" />
              Updated {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
            </div>

            {/* Headline */}
            <h1 className="font-display text-6xl md:text-8xl font-medium leading-[0.95] tracking-tight mb-8 max-w-5xl">
              The best of <em className="italic text-coral">Arlington</em>,
              <br />
              curated for <span className="text-marigold">families</span>.
            </h1>

            {/* Subhead */}
            <p className="text-xl text-ink/70 max-w-2xl leading-relaxed mb-10">
              Daily events. Hand-picked places. Real recommendations from parents who actually live here.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Link 
                href="/events" 
                className="inline-flex items-center gap-2 bg-ink text-cream px-8 py-4 rounded-full font-medium hover:bg-ink/80 transition-colors"
              >
                What's happening today
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link 
                href="/explore"
                className="inline-flex items-center gap-2 bg-white text-ink px-8 py-4 rounded-full font-medium border border-ink/10 hover:border-ink transition-colors"
              >
                Explore 50+ places
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-20 max-w-2xl">
              <div>
                <div className="font-display text-4xl font-medium text-coral mb-1">Daily</div>
                <div className="text-sm text-ink/60">Fresh events</div>
              </div>
              <div>
                <div className="font-display text-4xl font-medium text-sage mb-1">50+</div>
                <div className="text-sm text-ink/60">Places to explore</div>
              </div>
              <div>
                <div className="font-display text-4xl font-medium text-plum mb-1">100%</div>
                <div className="text-sm text-ink/60">Family-focused</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      {featuredEvents.length > 0 && (
        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-end justify-between mb-12">
              <div>
                <div className="text-xs font-medium tracking-widest text-coral uppercase mb-3">
                  This week
                </div>
                <h2 className="font-display text-5xl font-medium leading-tight">
                  Upcoming events
                </h2>
              </div>
              <Link 
                href="/events" 
                className="hidden md:inline-flex items-center gap-2 text-sm font-medium link-underline"
              >
                See all events
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {featuredEvents.map((event, i) => (
                <div key={event.id} className={`animate-fade-up stagger-${(i % 4) + 1}`}>
                  <EventCard event={event} />
                </div>
              ))}
            </div>

            <Link 
              href="/events" 
              className="md:hidden mt-8 inline-flex items-center gap-2 text-sm font-medium"
            >
              See all events
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      )}

      {/* Categories Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <div className="text-xs font-medium tracking-widest text-marigold uppercase mb-3">
              Explore
            </div>
            <h2 className="font-display text-5xl font-medium leading-tight max-w-2xl">
              Find your next family adventure
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.values(CATEGORIES).map((category) => (
              <CategoryCard 
                key={category.id} 
                category={category} 
                count={categoryCounts[category.id] || 0}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About callout */}
      <section className="py-20 bg-ink text-cream">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-medium mb-6 leading-tight">
            Made by Arlington parents, <br />
            <em className="italic text-marigold">for Arlington parents.</em>
          </h2>
          <p className="text-cream/70 text-lg leading-relaxed max-w-2xl mx-auto">
            Every event is reviewed. Every place is vetted. We scrape, filter, and curate so you don't have to spend hours figuring out what to do this weekend.
          </p>
        </div>
      </section>
    </div>
  );
}
