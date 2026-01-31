import Link from 'next/link';
import { Clock, Calendar, ArrowRight } from 'lucide-react';
import { Card, CardImage, CardHeader, CardContent, CardFooter } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { formatDate, calculateReadingTime, truncateText } from '@/lib/utils';

interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  featuredImage?: string;
  category: {
    name: string;
    slug: string;
  };
  author?: {
    name: string;
    avatar?: string;
  };
  publishedAt: string;
}

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

export function ArticleCard({ article, featured = false }: ArticleCardProps) {
  const readingTime = article.content ? calculateReadingTime(article.content) : 5;
  const excerpt = article.excerpt || (article.content ? truncateText(article.content.replace(/<[^>]*>/g, ''), 150) : '');

  if (featured) {
    return (
      <Card className="lg:col-span-2 lg:grid lg:grid-cols-2 lg:gap-6">
        {article.featuredImage && (
          <CardImage
            src={article.featuredImage}
            alt={article.title}
            className="h-64 lg:h-full"
          />
        )}
        <div className="flex flex-col justify-center p-6">
          <div className="flex items-center gap-3 mb-4">
            <Link href={`/${article.category.slug}`}>
              <Badge variant="primary">{article.category.name}</Badge>
            </Link>
            <span className="text-sm text-muted flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {readingTime} min read
            </span>
          </div>
          
          <Link href={`/artigo/${article.slug}`}>
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground hover:text-primary transition-colors mb-4">
              {article.title}
            </h2>
          </Link>
          
          <p className="text-muted mb-6 line-clamp-3">{excerpt}</p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {article.author?.avatar && (
                <img
                  src={article.author.avatar}
                  alt={article.author.name}
                  className="w-10 h-10 rounded-full"
                />
              )}
              <div>
                {article.author && (
                  <p className="font-medium text-foreground text-sm">
                    {article.author.name}
                  </p>
                )}
                <p className="text-xs text-muted flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {formatDate(article.publishedAt)}
                </p>
              </div>
            </div>
            
            <Link
              href={`/artigo/${article.slug}`}
              className="text-primary font-medium flex items-center gap-1 hover:gap-2 transition-all"
            >
              Read More <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      {article.featuredImage && (
        <Link href={`/artigo/${article.slug}`}>
          <CardImage src={article.featuredImage} alt={article.title} />
        </Link>
      )}
      
      <CardHeader>
        <div className="flex items-center gap-3">
          <Link href={`/${article.category.slug}`}>
            <Badge variant="primary">{article.category.name}</Badge>
          </Link>
          <span className="text-xs text-muted flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {readingTime} min
          </span>
        </div>
      </CardHeader>
      
      <CardContent>
        <Link href={`/artigo/${article.slug}`}>
          <h3 className="font-bold text-lg text-foreground hover:text-primary transition-colors line-clamp-2 mb-2">
            {article.title}
          </h3>
        </Link>
        <p className="text-muted text-sm line-clamp-2">{excerpt}</p>
      </CardContent>
      
      <CardFooter className="text-sm text-muted border-t border-border pt-4">
        <div className="flex items-center gap-2 flex-1">
          {article.author?.avatar && (
            <img
              src={article.author.avatar}
              alt={article.author.name}
              className="w-6 h-6 rounded-full"
            />
          )}
          {article.author && (
            <span className="truncate">{article.author.name}</span>
          )}
        </div>
        <span className="flex items-center gap-1">
          <Calendar className="h-3 w-3" />
          {formatDate(article.publishedAt)}
        </span>
      </CardFooter>
    </Card>
  );
}
