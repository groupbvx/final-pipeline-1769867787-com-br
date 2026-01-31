/**
 * Site Configuration Constants
 */

export const SITE_CONFIG = {
  name: 'TechFlow Hub',
  tagline: 'Where Innovation Meets Simplicity',
  description: 'Discover cutting-edge technology insights, unbiased software reviews, and developer resources. Stay ahead with TechFlow Hub\'s expert coverage.',
  domain: 'final-pipeline-1769867787.com.br',
  locale: 'en-US',
  twitter: '@techflowhub',
} as const;

export const CATEGORIES = [
  {
    slug: 'software-reviews',
    name: 'Software Reviews',
    description: 'Unbiased software reviews and comparisons',
    icon: 'star',
    color: '#3B82F6',
  },
  {
    slug: 'development',
    name: 'Development',
    description: 'Programming tutorials and best practices',
    icon: 'code',
    color: '#10B981',
  },
  {
    slug: 'ai-machine-learning',
    name: 'AI & ML',
    description: 'Artificial intelligence and machine learning trends',
    icon: 'cpu',
    color: '#8B5CF6',
  },
  {
    slug: 'cloud-devops',
    name: 'Cloud & DevOps',
    description: 'Cloud computing and DevOps practices',
    icon: 'cloud',
    color: '#F59E0B',
  },
  {
    slug: 'industry-news',
    name: 'Industry News',
    description: 'Breaking technology news and analysis',
    icon: 'newspaper',
    color: '#EF4444',
  },
] as const;

export const NAVIGATION = [
  { name: 'Home', href: '/' },
  { name: 'Software Reviews', href: '/software-reviews' },
  { name: 'Development', href: '/development' },
  { name: 'AI & ML', href: '/ai-machine-learning' },
  { name: 'Cloud & DevOps', href: '/cloud-devops' },
  { name: 'News', href: '/industry-news' },
] as const;

export const FOOTER_LINKS = {
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'Careers', href: '/careers' },
  ],
  resources: [
    { name: 'Blog', href: '/' },
    { name: 'Newsletter', href: '#newsletter' },
    { name: 'RSS Feed', href: '/rss.xml' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Cookie Policy', href: '/cookies' },
  ],
} as const;

export const SOCIAL_LINKS = [
  { name: 'Twitter', href: 'https://twitter.com/techflowhub', icon: 'twitter' },
  { name: 'GitHub', href: 'https://github.com/techflowhub', icon: 'github' },
  { name: 'LinkedIn', href: 'https://linkedin.com/company/techflowhub', icon: 'linkedin' },
  { name: 'YouTube', href: 'https://youtube.com/@techflowhub', icon: 'youtube' },
] as const;

export const SEO_DEFAULTS = {
  titleTemplate: '%s | TechFlow Hub',
  defaultTitle: 'TechFlow Hub - Technology Insights & Software Reviews',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'TechFlow Hub',
  },
  twitter: {
    cardType: 'summary_large_image',
    site: '@techflowhub',
  },
} as const;
