# Arlington Kids — Website

A modern, automated family activities website for Arlington, Virginia. Built with Next.js and Tailwind CSS.

## What This Is

A beautiful website that automatically updates daily with:
- **Family events** scraped from local sources, filtered by AI
- **50+ curated places** (museums, parks, indoor play, etc.)
- **Family-friendly restaurants** (when ready)
- **Favorites** saved locally on each device

## How It Works

```
6 AM Daily (Automated)
     ↓
GitHub Actions runs scraper
     ↓
AI filters events
     ↓
You review HTML report
     ↓
Pushes approved data to GitHub
     ↓
Website auto-refreshes data hourly
     ↓
Users see fresh content!
```

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Hosting:** Vercel (free tier)
- **Data:** GitHub raw JSON files
- **Fonts:** Fraunces (display) + DM Sans (body)

## Local Development

### Prerequisites

- Node.js 18+ installed
- Git installed

### Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

### Configuration

**IMPORTANT:** Update `lib/data.ts` with your GitHub username:

```typescript
const GITHUB_USERNAME = 'YOUR-USERNAME';  // Change this!
```

## Deployment to Vercel

### One-time setup:

1. Push this code to a GitHub repo (e.g., `arlington-kids-web`)
2. Go to https://vercel.com
3. Sign up with GitHub
4. Click "Add New Project"
5. Import your `arlington-kids-web` repo
6. Click "Deploy"
7. Done! Your site is live at `arlington-kids-web.vercel.app`

### Custom domain (optional, $12/year):

1. Buy domain at Namecheap or Google Domains
2. In Vercel: Settings → Domains → Add domain
3. Update DNS at your registrar
4. Done!

## File Structure

```
arlington-kids-web/
├── app/
│   ├── page.tsx              # Home page
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   ├── events/
│   │   ├── page.tsx          # Events list
│   │   ├── EventsListClient.tsx
│   │   └── [id]/page.tsx     # Event detail
│   ├── explore/
│   │   ├── page.tsx          # Categories grid
│   │   ├── ExploreClient.tsx
│   │   ├── [category]/page.tsx
│   │   └── [category]/[id]/page.tsx
│   ├── restaurants/page.tsx
│   └── favorites/
│       ├── page.tsx
│       └── FavoritesClient.tsx
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── EventCard.tsx
│   ├── PlaceCard.tsx
│   ├── CategoryCard.tsx
│   └── FavoriteButton.tsx
├── lib/
│   ├── data.ts               # GitHub data fetching
│   ├── types.ts              # TypeScript types
│   └── dates.ts              # Date utilities
└── public/
    └── (images, favicons)
```

## How Daily Updates Work

### Your workflow:

1. **6 AM:** GitHub Actions runs your scraper automatically
2. **6:05 AM:** Get email with HTML report of new events
3. **Morning:** Review report, manually approve/reject if needed
4. **Push approved data** to `arlington-kids-data` repo
5. **Website auto-refreshes** within 1 hour

### What the website does:

- Fetches data from your GitHub data repo
- Caches for 1 hour (configurable in `lib/data.ts`)
- Serves to users instantly
- No backend server needed!

## Updating Data

### Events (automated):
- GitHub Actions handles this daily
- You just review the report

### Places & Restaurants (manual):

```bash
# Edit the JSON in your data repo
cd ~/arlington-kids-data
# Edit explore_places_final.json or restaurants.json
git add .
git commit -m "Added new place"
git push

# Website updates within an hour!
```

## Performance

- **First load:** ~1 second
- **Subsequent navigation:** Instant
- **SEO:** Excellent (Next.js App Router)
- **Mobile:** Fully responsive
- **Lighthouse score:** 95+

## Cost

- **Hosting:** $0 (Vercel free tier)
- **Data:** $0 (GitHub free)
- **Domain:** $12/year (optional)
- **Total:** $0-12/year

## Next Steps After Launch

1. **Add analytics** (Plausible or Google Analytics)
2. **Add custom domain** ($12/year)
3. **Submit to Google** (instant SEO indexing)
4. **Share on social media**
5. **Build iOS app later** (uses same backend!)

---

## License

This is your project! Build something amazing for Arlington families.
