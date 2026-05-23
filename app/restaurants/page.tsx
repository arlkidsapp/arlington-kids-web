import { getRestaurants } from '@/lib/data';
import { UtensilsCrossed } from 'lucide-react';

export const revalidate = 3600;

export default async function RestaurantsPage() {
  const restaurants = await getRestaurants();

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-12">
        <div className="text-xs font-medium tracking-widest text-plum uppercase mb-3">
          Restaurants
        </div>
        <h1 className="font-display text-6xl font-medium leading-tight mb-4">
          Family <em className="italic">dining</em>
        </h1>
        <p className="text-lg text-ink/60 max-w-xl">
          Restaurants that welcome kids — high chairs, kids menus, and patience included.
        </p>
      </div>

      {restaurants.length === 0 ? (
        <div className="bg-white rounded-3xl p-16 text-center border border-ink/5">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-plum/10 rounded-2xl mb-6">
            <UtensilsCrossed className="w-10 h-10 text-plum" strokeWidth={1.5} />
          </div>
          <h2 className="font-display text-3xl font-medium mb-3">Coming Soon</h2>
          <p className="text-ink/60 max-w-md mx-auto">
            We're curating the best family-friendly restaurants in Arlington. 
            Check back soon — or follow along to be notified when they're live.
          </p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurants.map(restaurant => (
            <div key={restaurant.id} className="bg-white rounded-2xl p-6">
              <h3 className="font-display text-xl font-medium mb-2">{restaurant.name}</h3>
              <p className="text-sm text-ink/60 mb-4">{restaurant.cuisine}</p>
              <p className="text-sm text-ink/70">{restaurant.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
