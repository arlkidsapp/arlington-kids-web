import Link from 'next/link';
import { CategoryInfo } from '@/lib/types';

interface CategoryCardProps {
  category: CategoryInfo;
  count: number;
}

export default function CategoryCard({ category, count }: CategoryCardProps) {
  return (
    <Link href={`/explore/${category.id}`}>
      <article 
        className="group relative h-48 rounded-2xl overflow-hidden card-hover p-6 flex flex-col justify-between"
        style={{ background: category.bgColor }}
      >
        {/* Background icon decoration */}
        <div className="absolute -right-4 -bottom-4 text-[140px] opacity-25 leading-none">
          {category.icon}
        </div>
        
        {/* Content */}
        <div className="relative">
          <div className="text-4xl mb-2">{category.icon}</div>
          <div className="text-xs font-medium opacity-70 tracking-wider uppercase">
            {count} {count === 1 ? 'place' : 'places'}
          </div>
        </div>
        
        <div className="relative">
          <h3 className="font-display text-2xl font-medium mb-1 leading-tight">
            {category.name}
          </h3>
          <p className="text-sm opacity-70 leading-snug line-clamp-2">
            {category.description}
          </p>
        </div>

        {/* Arrow */}
        <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity text-2xl">
          →
        </div>
      </article>
    </Link>
  );
}
