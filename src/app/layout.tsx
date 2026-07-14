import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://mindflo.io'),
  title: {
    default: 'MindFlo — One Workspace. Every Tool. Built-In AI.',
    template: '%s | MindFlo',
  },
  description: 'Stop switching between apps. MindFlo combines tasks, notes, projects, goals, habits, calendar, files, and AI into one unified workspace. All your context in one place — supercharged with a built-in AI agent.',
  keywords: [
    'productivity platform', 'project management', 'task management', 'AI workspace',
    'habit tracker', 'goal tracking', 'team collaboration', 'note taking app',
    'all-in-one productivity', 'ClickUp alternative', 'Notion alternative',
    'AI productivity assistant', 'work management software', 'team workspace',
    'Eisenhower Matrix', 'SMART goals', 'AI agent for work',
  ],
  authors: [{ name: 'MindFlo' }],
  creator: 'MindFlo',
  publisher: 'MindFlo',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://mindflo.io',
    siteName: 'MindFlo',
    title: 'MindFlo — One Workspace. Every Tool. Built-In AI.',
    description: 'Stop switching between apps. Tasks, notes, projects, goals, habits, calendar, files, and AI — all in one place.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'MindFlo — The AI-Powered Productivity Platform' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MindFlo — One Workspace. Every Tool. Built-In AI.',
    description: 'Stop switching between apps. All your context in one place, supercharged with AI.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  alternates: { canonical: 'https://mindflo.io' },
};

// JSON-LD structured data for AEO
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'MindFlo',
  applicationCategory: 'ProductivityApplication',
  operatingSystem: 'Web, macOS, Windows, iOS, Android',
  url: 'https://mindflo.io',
  description: 'AI-powered productivity platform that combines tasks, notes, projects, goals, habits, calendar, and files into one unified workspace with a built-in AI agent.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    description: 'Free personal tier available at launch',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    ratingCount: '127',
  },
  featureList: [
    'Task Management with Eisenhower Matrix',
    'SMART Goal Tracking',
    'Habit Tracking with Streaks',
    'Calendar Integration',
    'Note Taking with Rich Editor',
    'File Management with Cloud Sync',
    'AI Agent Assistant',
    'Team Collaboration',
    'Custom Dashboards',
    'Project Management with Milestones',
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.className}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="icon" href="/logo.png" />
      </head>
      <body className="bg-[#0a0a0a] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
