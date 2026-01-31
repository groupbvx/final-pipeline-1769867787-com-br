import { ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { SITE_CONFIG } from '@/lib/constants';

interface HeroProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
}

export function Hero({
  title = 'Technology Insights for the Modern Developer',
  subtitle = SITE_CONFIG.description,
  ctaText = 'Explore Articles',
  ctaLink = '#latest-posts',
}: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 md:py-24">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      </div>
      
      <div className="container relative">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 animate-fade-in">
            <Sparkles className="h-4 w-4" />
            <span>Your Gateway to Tech Excellence</span>
          </div>
          
          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-fade-in text-balance">
            {title}
          </h1>
          
          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted mb-8 max-w-2xl mx-auto animate-fade-in">
            {subtitle}
          </p>
          
          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
            <Link href={ctaLink}>
              <Button size="lg" className="w-full sm:w-auto">
                {ctaText}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="#newsletter">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Subscribe to Newsletter
              </Button>
            </Link>
          </div>
          
          {/* Social proof */}
          <p className="mt-8 text-sm text-muted animate-fade-in">
            Join <span className="font-semibold text-foreground">10,000+</span> developers and tech enthusiasts
          </p>
        </div>
      </div>
    </section>
  );
}
