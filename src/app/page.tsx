import { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { CategoriesGrid } from '@/components/sections/CategoriesGrid';
import { ArticleCard } from '@/components/blog/ArticleCard';
import { Sidebar } from '@/components/layout/Sidebar';
import { getArticles, getFeaturedArticles } from '@/services/ArticleService';

export const metadata: Metadata = {
  title: 'TechFlow Hub - Your Gateway to Technology & Software Insights',
  description: 'Explore the latest in technology, software development, and digital innovation. Expert reviews, tutorials, and industry analysis for tech professionals.',
};

export default async function HomePage() {
  const featuredArticles = await getFeaturedArticles(3);
  const { data: latestArticles } = await getArticles({ page: 1, pageSize: 9 });

  // Popular articles for sidebar
  const popularArticles = latestArticles.slice(0, 5).map(article => ({
    id: article.id,
    title: article.title,
    slug: article.slug,
    category: article.categorySlug || 'general',
    publishedAt: article.publishedAt,
  }));

  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* Categories */}
      <CategoriesGrid />

      {/* Featured Articles */}
      {featuredArticles.length > 0 && (
        <section className="py-16">
          <div className="container">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                Featured Articles
              </h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {featuredArticles.map((article, index) => (
                <ArticleCard
                  key={article.id}
                  article={{
                    id: article.id,
                    title: article.title,
                    slug: article.slug,
                    excerpt: article.excerpt,
                    content: article.content,
                    featuredImage: article.mainImage,
                    category: {
                      name: article.category || 'General',
                      slug: article.categorySlug || 'general',
                    },
                    author: article.author ? { name: article.author } : undefined,
                    publishedAt: article.publishedAt,
                  }}
                  featured={index === 0}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest Articles with Sidebar */}
      <section id="latest-posts" className="py-16 bg-gray-50 dark:bg-gray-900/50">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              Latest Articles
            </h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Articles Grid */}
            <div className="lg:col-span-2">
              {latestArticles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {latestArticles.map((article) => (
                    <ArticleCard
                      key={article.id}
                      article={{
                        id: article.id,
                        title: article.title,
                        slug: article.slug,
                        excerpt: article.excerpt,
                        content: article.content,
                        featuredImage: article.mainImage,
                        category: {
                          name: article.category || 'General',
                          slug: article.categorySlug || 'general',
                        },
                        author: article.author ? { name: article.author } : undefined,
                        publishedAt: article.publishedAt,
                      }}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-muted text-lg">
                    No articles yet. Check back soon!
                  </p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Sidebar popularArticles={popularArticles} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
