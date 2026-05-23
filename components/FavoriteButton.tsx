'use client';

import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';

interface FavoriteButtonProps {
  itemId: string;
  type: 'event' | 'place' | 'restaurant';
  white?: boolean;
}

export default function FavoriteButton({ itemId, type, white = false }: FavoriteButtonProps) {
  const [isFavorited, setIsFavorited] = useState(false);
  const [mounted, setMounted] = useState(false);

  const storageKey = `favorites_${type}s`;

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem(storageKey);
    if (stored) {
      try {
        const favorites: string[] = JSON.parse(stored);
        setIsFavorited(favorites.includes(itemId));
      } catch {
        setIsFavorited(false);
      }
    }
  }, [itemId, storageKey]);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const stored = localStorage.getItem(storageKey);
    let favorites: string[] = stored ? JSON.parse(stored) : [];

    if (isFavorited) {
      favorites = favorites.filter(id => id !== itemId);
    } else {
      favorites.push(itemId);
    }

    localStorage.setItem(storageKey, JSON.stringify(favorites));
    setIsFavorited(!isFavorited);

    // Dispatch custom event for other components to update
    window.dispatchEvent(new CustomEvent('favoritesChanged'));
  };

  if (!mounted) {
    // Render placeholder to prevent layout shift
    return (
      <div className={`
        w-10 h-10 rounded-full flex items-center justify-center
        ${white ? 'bg-white/80' : 'bg-cream'}
      `}>
        <Heart className="w-5 h-5" strokeWidth={1.5} />
      </div>
    );
  }

  return (
    <button
      onClick={toggleFavorite}
      className={`
        w-10 h-10 rounded-full flex items-center justify-center
        transition-all hover:scale-110 active:scale-95
        ${white ? 'bg-white/90 backdrop-blur-sm hover:bg-white' : 'bg-cream hover:bg-coral/10'}
      `}
      aria-label={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
    >
      <Heart 
        className={`w-5 h-5 transition-colors ${isFavorited ? 'fill-coral text-coral' : 'text-ink/60'}`}
        strokeWidth={1.5}
      />
    </button>
  );
}
