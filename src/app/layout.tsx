import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Sans, IBM_Plex_Sans_Arabic, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans-latin',
  display: 'swap',
});

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-arabic-ibm',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://taha-shabaan.online';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#09090b',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Taha Shabaan — Backend & AI Systems Engineer | Go, React, PostgreSQL, LangChain, LangGraph & RAG',
  description:
    'Software engineer who builds the parts of a product where mistakes cost money: payments, inventory, accounting, and bookings. Shipped ERP modules in Go, added payments and shipping to a live marketplace, cut critical PostgreSQL query latency by up to 65%, and builds AI agents & RAG workflows in Python.',
  keywords: [
    'Taha Shabaan',
    'Backend Engineer',
    'AI Systems Engineer',
    'AI Software Engineer',
    'Go',
    'Node.js',
    'TypeScript',
    'React',
    'Next.js',
    'PostgreSQL',
    'Python',
    'LangChain',
    'LangGraph',
    'RAG',
    'DDD',
    'ERP',
  ],
  authors: [{ name: 'Taha Shabaan', url: 'https://github.com/taha-shabaan' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'Taha Shabaan — Backend & AI Systems Engineer',
    title: 'Taha Shabaan — Backend & AI Systems Engineer',
    description:
      'Turning requirements into reliable production systems where mistakes cost money — Go ERP monoliths, PostgreSQL tuning (-65% latency), unified payments & shipping, and Python LangChain/LangGraph RAG.',
    images: [
      {
        url: '/media/taha-portrait.jpg',
        width: 1200,
        height: 675,
        alt: 'Taha Shabaan — Backend & AI Systems Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Taha Shabaan — Backend & AI Systems Engineer',
    description:
      'Go · Node.js · TypeScript · React · PostgreSQL · Python · LangChain · LangGraph & RAG. Interactive 3D Engineering Portfolio.',
    images: ['/media/taha-portrait.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`dark ${ibmPlexSans.variable} ${ibmArabic.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#09090B] text-zinc-100 antialiased selection:bg-sky-500/25 selection:text-sky-100">
        {children}
      </body>
    </html>
  );
}
