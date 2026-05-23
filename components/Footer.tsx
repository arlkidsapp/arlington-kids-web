import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-cream mt-32">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">🎈</span>
              <span className="font-display text-2xl font-medium">Arlington Kids</span>
            </div>
            <p className="text-ink/70 max-w-md leading-relaxed">
              A labor of love by Arlington parents, curating the best family activities, 
              events, and places to explore in our wonderful corner of Virginia.
            </p>
          </div>
          
          <div>
            <h4 className="font-display text-lg mb-4">Explore</h4>
            <ul className="space-y-2 text-sm text-ink/70">
              <li><Link href="/events" className="hover:text-ink transition-colors">Today's Events</Link></li>
              <li><Link href="/explore" className="hover:text-ink transition-colors">Places to Go</Link></li>
              <li><Link href="/restaurants" className="hover:text-ink transition-colors">Family Restaurants</Link></li>
              <li><Link href="/favorites" className="hover:text-ink transition-colors">My Favorites</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display text-lg mb-4">About</h4>
            <ul className="space-y-2 text-sm text-ink/70">
              <li><Link href="/about" className="hover:text-ink transition-colors">Our Story</Link></li>
              <li><Link href="/privacy" className="hover:text-ink transition-colors">Privacy</Link></li>
              <li><a href="mailto:hello@arlingtonkids.app" className="hover:text-ink transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-ink/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-ink/60">
          <div>© {new Date().getFullYear()} Arlington Kids. Made with ♡ in Arlington, VA.</div>
          <div className="font-mono text-xs">Updated daily at 6am</div>
        </div>
      </div>
    </footer>
  );
}
