'use client';

import Link from 'next/link';
import { TrendingUp } from 'lucide-react';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { NewsletterForm } from '@/components/NewsletterForm';
import { AdSpot } from '@/components/AdSpot';
import { CATEGORIES } from '@/lib/constants';
import { config } from '@/lib/config';
import { formatDate } from '@/lib/utils';

interface Article {
  id: string;
  title: string;
  slug: string;
  category: string;
  publishedAt: string;
}

interface SidebarProps {
  popularArticles?: Article[];
  showNewsletter?: boolean;
  showCategories?: boolean;
  showAd?: boolean;
}

export function Sidebar({
  popularArticles = [],
  showNewsletter = true,
  showCategories = true,
  showAd = true,
}: SidebarProps) {
  return (
    <aside className="space-y-6 sticky top-24">
      {/* Newsletter Widget */}
      {showNewsletter && (
        <Card hover={false}>
          <CardHeader>
            <h3 className="font-bold text-lg">📬 Newsletter</h3>
          </CardHeader>
          <CardContent>
            <p className="text-muted text-sm mb-4">
              Get the best tech insights delivered to your inbox weekly.
            </p>
            <NewsletterForm source="sidebar" variant="compact" />
          </CardContent>
        </Card>
      )}

      {/* Popular Posts */}
      {popularArticles.length > 0 && (
        <Card hover={false}>
          <CardHeader>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              <h3 className="font-bold text-lg">Popular Posts</h3>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {popularArticles.map((article, index) => (
                <li key={article.id}>
                  <Link
                    href={`/artigo/${article.slug}`}
                    className="group flex gap-3"
                  >
                    <span className="flex-shrink-0 w-8 h-8 bg-primary-light text-primary font-bold rounded-lg flex items-center justify-center text-sm">
                      {index + 1}
                    </span>
                    <div>
                      <h4 className="font-medium text-foreground group-hover:text-primary line-clamp-2 transition-colors text-sm">
                        {article.title}
                      </h4>
                      <p className="text-xs text-muted mt-1">
                        {formatDate(article.publishedAt)}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Categories */}
      {showCategories && (
        <Card hover={false}>
          <CardHeader>
            <h3 className="font-bold text-lg">Categories</h3>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => (
                <Link key={category.slug} href={`/${category.slug}`}>
                  <Badge
                    variant="outline"
                    className="hover:bg-primary hover:text-white hover:border-primary cursor-pointer"
                  >
                    {category.name}
                  </Badge>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Sidebar Ad */}
      {showAd && config.reviveZoneSidebar && (
        <div className="sticky top-24">
          <AdSpot position="sidebar" zoneId={config.reviveZoneSidebar} />
        </div>
      )}
    </aside>
  );
}
