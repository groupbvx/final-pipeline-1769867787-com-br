import Link from 'next/link';
import { Star, Code, Cpu, Cloud, Newspaper, ArrowRight, LucideIcon } from 'lucide-react';
import { CATEGORIES } from '@/lib/constants';

const categoryIcons: Record<string, LucideIcon> = {
  star: Star,
  code: Code,
  cpu: Cpu,
  cloud: Cloud,
  newspaper: Newspaper,
};

export function CategoriesGrid() {
  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900/50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Explore by Category
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            Dive deep into the topics that matter most to you. From software reviews to AI trends, we&apos;ve got you covered.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {CATEGORIES.map((category) => {
            const Icon = categoryIcons[category.icon] || Star;
            
            return (
              <Link
                key={category.slug}
                href={`/${category.slug}`}
                className="group p-6 bg-surface rounded-xl border border-border hover:border-primary hover:shadow-lg transition-all duration-300"
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-colors"
                  style={{ backgroundColor: `${category.color}15` }}
                >
                  <Icon
                    className="h-6 w-6"
                    color={category.color}
                  />
                </div>
                
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-2">
                  {category.name}
                </h3>
                
                <p className="text-sm text-muted line-clamp-2 mb-3">
                  {category.description}
                </p>
                
                <span className="text-sm text-primary font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  View articles <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
