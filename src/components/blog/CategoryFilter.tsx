'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { CATEGORIES } from '@/lib/constants';

interface CategoryFilterProps {
  showAll?: boolean;
}

export function CategoryFilter({ showAll = true }: CategoryFilterProps) {
  const pathname = usePathname();
  const currentCategory = pathname.split('/')[1];

  return (
    <div className="flex flex-wrap gap-2">
      {showAll && (
        <Link
          href="/"
          className={cn(
            'px-4 py-2 rounded-full text-sm font-medium transition-colors',
            currentCategory === ''
              ? 'bg-primary text-white'
              : 'bg-gray-100 dark:bg-gray-800 text-muted hover:bg-gray-200 dark:hover:bg-gray-700'
          )}
        >
          All Posts
        </Link>
      )}
      
      {CATEGORIES.map((category) => (
        <Link
          key={category.slug}
          href={`/${category.slug}`}
          className={cn(
            'px-4 py-2 rounded-full text-sm font-medium transition-colors',
            currentCategory === category.slug
              ? 'bg-primary text-white'
              : 'bg-gray-100 dark:bg-gray-800 text-muted hover:bg-gray-200 dark:hover:bg-gray-700'
          )}
        >
          {category.name}
        </Link>
      ))}
    </div>
  );
}
