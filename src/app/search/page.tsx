'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Search as SearchIcon, X } from 'lucide-react';
import { ArticleCard } from '@/components/blog/ArticleCard';
import { Sidebar } from '@/components/layout/Sidebar';
import { Button } from '@/components/ui/Button';
import { Breadcrumb } from '@/components/blog/Breadcrumb';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { getArticles, Article } from '@/services/ArticleService';
import { useSearchTracking, trackSearchResultClick } from '@/hooks/useSearchTracking';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  // Track search
  useSearchTracking(query, results.length, 'search-page');

  // Search function
  const performSearch = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      setSearched(false);
      return;
    }

    setLoading(true);
    setSearched(true);

    try {
      const { data } = await getArticles({
        search: searchQuery,
        pageSize: 20,
      });
      setResults(data);
    } catch (error) {
      console.error('Search error:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial search from URL
  useEffect(() => {
    if (initialQuery) {
      performSearch(initialQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Debounced search handler with timeout
  const searchTimeoutRef = useMemo(() => ({ current: null as NodeJS.Timeout | null }), []);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    
    // Clear existing timeout
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }
    
    // Set new timeout for debounced search
    searchTimeoutRef.current = setTimeout(() => {
      performSearch(value);
      // Update URL
      const params = new URLSearchParams();
      if (value) params.set('q', value);
      router.push(`/search?${params.toString()}`, { scroll: false });
    }, 300);
  };

  const handleClear = () => {
    setQuery('');
    setResults([]);
    setSearched(false);
    router.push('/search');
  };

  const handleResultClick = (article: Article, index: number) => {
    trackSearchResultClick(query, index, article.title);
  };

  return (
    <div className="py-12">
      <div className="container">
        <Breadcrumb items={[{ label: 'Search' }]} />

        <header className="mb-8 max-w-2xl">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Search Articles
          </h1>

          {/* Search Input */}
          <div className="relative">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted" />
            <input
              type="text"
              value={query}
              onChange={handleInputChange}
              placeholder="Search for articles..."
              className="w-full pl-12 pr-12 py-4 text-lg border border-border rounded-xl bg-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              autoFocus
            />
            {query && (
              <button
                onClick={handleClear}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-foreground"
                aria-label="Clear search"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Results */}
          <div className="lg:col-span-2">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[...Array(4)].map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            ) : searched ? (
              results.length > 0 ? (
                <>
                  <p className="text-muted mb-6">
                    Found {results.length} result{results.length !== 1 ? 's' : ''} for &quot;{query}&quot;
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {results.map((article, index) => (
                      <div
                        key={article.id}
                        onClick={() => handleResultClick(article, index)}
                      >
                        <ArticleCard
                          article={{
                            id: article.id,
                            title: article.title,
                            slug: article.slug,
                            excerpt: article.excerpt,
                            featuredImage: article.mainImage,
                            category: {
                              name: article.category || 'General',
                              slug: article.categorySlug || 'general',
                            },
                            publishedAt: article.publishedAt,
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="text-center py-16">
                  <SearchIcon className="h-16 w-16 text-muted mx-auto mb-4" />
                  <h2 className="text-xl font-bold text-foreground mb-2">
                    No results found
                  </h2>
                  <p className="text-muted mb-6">
                    We couldn&apos;t find any articles matching &quot;{query}&quot;
                  </p>
                  <Button variant="outline" onClick={handleClear}>
                    Clear Search
                  </Button>
                </div>
              )
            ) : (
              <div className="text-center py-16">
                <SearchIcon className="h-16 w-16 text-muted mx-auto mb-4" />
                <h2 className="text-xl font-bold text-foreground mb-2">
                  Start your search
                </h2>
                <p className="text-muted">
                  Enter a keyword to find articles on technology, development, and more.
                </p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Sidebar showNewsletter showCategories />
          </div>
        </div>
      </div>
    </div>
  );
}
