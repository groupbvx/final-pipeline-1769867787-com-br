import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import { Scripts } from '@/components/Scripts';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: {
    default: 'TechFlow Hub - Technology Insights & Software Reviews',
    template: '%s | TechFlow Hub',
  },
  description: 'Discover cutting-edge technology insights, unbiased software reviews, and developer resources. Stay ahead with TechFlow Hub\'s expert coverage.',
  keywords: ['technology news', 'software reviews', 'developer resources', 'tech trends', 'programming tutorials'],
  authors: [{ name: 'TechFlow Hub' }],
  creator: 'TechFlow Hub',
  metadataBase: new URL('https://final-pipeline-1769867787.com.br'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://final-pipeline-1769867787.com.br',
    siteName: 'TechFlow Hub',
    title: 'TechFlow Hub - Technology Insights & Software Reviews',
    description: 'Discover cutting-edge technology insights, unbiased software reviews, and developer resources.',
    images: [
      {
        url: '/assets/og-image.png',
        width: 1200,
        height: 630,
        alt: 'TechFlow Hub',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TechFlow Hub - Technology Insights & Software Reviews',
    description: 'Discover cutting-edge technology insights, unbiased software reviews, and developer resources.',
    images: ['/assets/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={`${inter.variable} font-body`}>
        <Scripts />
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
