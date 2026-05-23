import Link from 'next/link';

export default function Header() {
  return (
    <header className="border-b border-ink/10 bg-cream/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-5">
        <nav className="flex items-center justify-between">
          <Link href="/" className="group flex items-center gap-3">
            <div className="text-3xl">🎈</div>
            <div>
              <div className="font-display text-xl font-medium tracking-tight">
                Arlington Kids
              </div>
              <div className="text-xs text-ink/60 font-body -mt-1">
                family adventures, curated daily
              </div>
            </div>
          </Link>
          
          <div className="hidden md:flex items-center gap-8 font-body text-sm">
            <Link href="/events" className="link-underline">
              Events
            </Link>
            <Link href="/explore" className="link-underline">
              Explore
            </Link>
            <Link href="/restaurants" className="link-underline">
              Restaurants
            </Link>
            <Link href="/favorites" className="link-underline">
              ♡ Favorites
            </Link>
          </div>
          
          {/* Mobile menu */}
          <div className="md:hidden flex items-center gap-4 text-sm">
            <Link href="/events" className="font-medium">Events</Link>
            <Link href="/explore" className="font-medium">Explore</Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
