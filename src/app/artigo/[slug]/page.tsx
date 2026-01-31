'use client';

import { useEffect, useState } from 'react';
import { useParams, notFound } from 'next/navigation';
import { Calendar, Clock, User, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { getArticleBySlug, getRelatedArticles, Article } from '@/services/ArticleService';
import { Breadcrumb, BreadcrumbSchema } from '@/components/blog/Breadcrumb';
import { ShareButtons } from '@/components/blog/ShareButtons';
import { ArticleCard } from '@/components/blog/ArticleCard';
import { Sidebar } from '@/components/layout/Sidebar';
import { AdSpot } from '@/components/AdSpot';
import { Badge } from '@/components/ui/Badge';
import { SkeletonArticle } from '@/components/ui/Skeleton';
import { useScrollDepth } from '@/hooks/useScrollDepth';
import { AnalyticsService } from '@/services/AnalyticsService';
import { formatDate } from '@/lib/utils';
import { config } from '@/lib/config';

export default function ArticlePage() {
  const params = useParams();
  const slug = params.slug as string;
  
  const [article, setArticle] = useState<Article | null>(null);
  const [relatedArticles, setRelatedArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  // Track scroll depth - hooks MUST be at the top
  useScrollDepth(article?.id, article?.slug, !!article, 50);

  useEffect(() => {
    async function loadArticle() {
      try {
        const [articleData, related] = await Promise.all([
          getArticleBySlug(slug),
          getRelatedArticles(slug, 3),
        ]);
        
        setArticle(articleData);
        setRelatedArticles(related);
        
        if (articleData) {
          AnalyticsService.captureArticleView({
            slug: articleData.slug,
            title: articleData.title,
            category: articleData.category,
          });
        }
      } catch (error) {
        console.error('Error loading article:', error);
      } finally {
        setLoading(false);
      }
    }
    
    loadArticle();
  }, [slug]);

  if (loading) {
    return (
      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <SkeletonArticle />
          </div>
          <div className="lg:col-span-1">
            <Sidebar showNewsletter showCategories />
          </div>
        </div>
      </div>
    );
  }

  if (!article) {
    notFound();
  }

  const breadcrumbItems = [
    ...(article.category ? [{ label: article.category, href: `/${article.categorySlug || 'general'}` }] : []),
    { label: article.title },
  ];

  const articleUrl = `${config.siteUrl}/artigo/${article.slug}`;

  return (
    <>
      {/* Structured Data */}
      <BreadcrumbSchema items={breadcrumbItems} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: article.title,
            description: article.excerpt,
            image: article.mainImage,
            datePublished: article.publishedAt,
            dateModified: article.updatedAt || article.publishedAt,
            author: {
              '@type': 'Person',
              name: article.author || 'TechFlow Hub Team',
            },
            publisher: {
              '@type': 'Organization',
              name: 'TechFlow Hub',
              logo: {
                '@type': 'ImageObject',
                url: `${config.siteUrl}/assets/logo.svg`,
              },
            },
          }),
        }}
      />

      <article className="py-12">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Article Content */}
            <div className="lg:col-span-2">
              <Breadcrumb items={breadcrumbItems} />

              {/* Header */}
              <header className="mb-8">
                {article.category && (
                  <Link href={`/${article.categorySlug || 'general'}`}>
                    <Badge variant="primary" className="mb-4">
                      {article.category}
                    </Badge>
                  </Link>
                )}

                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
                  {article.title}
                </h1>

                {/* Meta */}
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted mb-6">
                  {article.author && (
                    <span className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      {article.author}
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {formatDate(article.publishedAt)}
                  </span>
                  {article.readingTime && (
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {article.readingTime} min read
                    </span>
                  )}
                </div>

                {/* Share */}
                <ShareButtons url={articleUrl} title={article.title} />
              </header>

              {/* Featured Image */}
              {article.mainImage && (
                <figure className="mb-8">
                  <img
                    src={article.mainImage}
                    alt={article.title}
                    className="w-full rounded-xl"
                  />
                </figure>
              )}

              {/* Header Ad */}
              <AdSpot position="header" zoneId={config.reviveZoneHeader} />

              {/* Excerpt */}
              {article.excerpt && (
                <p className="text-xl text-muted mb-8 font-medium border-l-4 border-primary pl-4">
                  {article.excerpt}
                </p>
              )}

              {/* Content */}
              <div
                className="article-content"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />

              {/* In-Article Ad 1 */}
              <AdSpot position="in-content" zoneId={config.reviveZoneInArticle1} />

              {/* Tags */}
              {article.tags && article.tags.length > 0 && (
                <div className="mt-8 pt-8 border-t border-border">
                  <h4 className="font-semibold mb-3">Tags:</h4>
                  <div className="flex flex-wrap gap-2">
                    {article.tags.map((tag) => (
                      <Badge key={tag} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Share Bottom */}
              <div className="mt-8 pt-8 border-t border-border">
                <ShareButtons url={articleUrl} title={article.title} />
              </div>

              {/* Related Articles */}
              {relatedArticles.length > 0 && (
                <section className="mt-12 pt-12 border-t border-border">
                  <h3 className="text-2xl font-bold mb-6">Related Articles</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {relatedArticles.map((relatedArticle) => (
                      <ArticleCard
                        key={relatedArticle.id}
                        article={{
                          id: relatedArticle.id,
                          title: relatedArticle.title,
                          slug: relatedArticle.slug,
                          excerpt: relatedArticle.excerpt,
                          featuredImage: relatedArticle.mainImage,
                          category: {
                            name: relatedArticle.category || 'General',
                            slug: relatedArticle.categorySlug || 'general',
                          },
                          publishedAt: relatedArticle.publishedAt,
                        }}
                      />
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Sidebar showNewsletter showCategories showAd />
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
