import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticleCard } from '@/components/blog/ArticleCard';
import { CategoryFilter } from '@/components/blog/CategoryFilter';
import { Breadcrumb } from '@/components/blog/Breadcrumb';
import { Sidebar } from '@/components/layout/Sidebar';
import { getArticles } from '@/services/ArticleService';
import { CATEGORIES } from '@/lib/constants';

interface CategoryPageProps {
  params: { category: string };
  searchParams: { page?: string };
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const category = CATEGORIES.find((c) => c.slug === params.category);
  
  if (!category) {
    return {
      title: 'Category Not Found',
    };
  }

  return {
    title: `${category.name} Articles | TechFlow Hub`,
    description: category.description,
  };
}

export async function generateStaticParams() {
  return CATEGORIES.map((category) => ({
    category: category.slug,
  }));
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const category = CATEGORIES.find((c) => c.slug === params.category);
  
  if (!category) {
    notFound();
  }

  const page = parseInt(searchParams.page || '1', 10);
  const { data: articles, meta } = await getArticles({
    page,
    pageSize: 12,
    category: params.category,
  });

  const breadcrumbItems = [{ label: category.name }];

  return (
    <div className="py-12">
      <div className="container">
        <Breadcrumb items={breadcrumbItems} />

        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {category.name}
          </h1>
          <p className="text-lg text-muted max-w-2xl">
            {category.description}
          </p>
        </header>

        {/* Category Filter */}
        <div className="mb-8">
          <CategoryFilter />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Articles Grid */}
          <div className="lg:col-span-2">
            {articles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {articles.map((article) => (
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
                        name: article.category || category.name,
                        slug: article.categorySlug || category.slug,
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
                  No articles found in this category yet.
                </p>
              </div>
            )}

            {/* Pagination */}
            {meta.totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-12">
                {page > 1 && (
                  <a
                    href={`/${params.category}?page=${page - 1}`}
                    className="px-4 py-2 rounded-lg bg-surface border border-border hover:bg-gray-50"
                  >
                    Previous
                  </a>
                )}
                
                {[...Array(meta.totalPages)].map((_, i) => (
                  <a
                    key={i}
                    href={`/${params.category}?page=${i + 1}`}
                    className={`px-4 py-2 rounded-lg ${
                      page === i + 1
                        ? 'bg-primary text-white'
                        : 'bg-surface border border-border hover:bg-gray-50'
                    }`}
                  >
                    {i + 1}
                  </a>
                ))}
                
                {page < meta.totalPages && (
                  <a
                    href={`/${params.category}?page=${page + 1}`}
                    className="px-4 py-2 rounded-lg bg-surface border border-border hover:bg-gray-50"
                  >
                    Next
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Sidebar showNewsletter showCategories showAd />
          </div>
        </div>
      </div>
    </div>
  );
}
