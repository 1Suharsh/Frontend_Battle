import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'DataPulse — AI-Powered Data Automation Platform',
  description:
    'Deploy intelligent AI agents that automate data pipelines, provide real-time analytics, and optimize workflows at scale. Trusted by 2,000+ teams worldwide.',
  keywords: [
    'AI automation',
    'data automation',
    'AI agents',
    'workflow automation',
    'data pipeline',
    'analytics platform',
    'enterprise automation',
    'no-code automation',
    'machine learning',
    'data operations',
  ],
  authors: [{ name: 'DataPulse' }],
  creator: 'DataPulse',
  publisher: 'DataPulse',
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
  icons: {
    icon: 'https://z-cdn.chatglm.cn/z-ai/static/logo.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://datapulse.ai',
    siteName: 'DataPulse',
    title: 'DataPulse — AI-Powered Data Automation Platform',
    description:
      'Deploy intelligent AI agents that automate data pipelines, provide real-time analytics, and optimize workflows at scale.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'DataPulse AI Automation Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DataPulse — AI-Powered Data Automation Platform',
    description:
      'Deploy intelligent AI agents that automate data pipelines, provide real-time analytics, and optimize workflows at scale.',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: 'https://datapulse.ai',
  },
};

/* ---------- JSON-LD Structured Data ---------- */

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'DataPulse',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description:
    'AI-powered data automation platform that deploys intelligent agents to automate data pipelines, provide real-time analytics, and optimize workflows at scale.',
  url: 'https://datapulse.ai',
  offers: [
    {
      '@type': 'Offer',
      name: 'Starter',
      price: '29',
      priceCurrency: 'USD',
    },
    {
      '@type': 'Offer',
      name: 'Professional',
      price: '79',
      priceCurrency: 'USD',
    },
    {
      '@type': 'Offer',
      name: 'Enterprise',
      price: '199',
      priceCurrency: 'USD',
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    ratingCount: '847',
  },
  creator: {
    '@type': 'Organization',
    name: 'DataPulse',
    url: 'https://datapulse.ai',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        style={{ backgroundColor: '#0d1f28', color: '#F1F6F4' }}
      >
        {children}
      </body>
    </html>
  );
}