import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Sans_Arabic, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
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
  title: 'Taha Shabaan — AI Software Engineer | Go, React, PostgreSQL, LangChain, LangGraph & RAG',
  description:
    'Software engineer who builds the parts of a product where mistakes cost money: payments, inventory, accounting, and bookings. Shipped ERP modules in Go, added payments and shipping to a live marketplace, cut critical PostgreSQL query latency by up to 65%, and builds AI agents & RAG workflows in Python.',
  keywords: [
    'Taha Shabaan',
    'AI Software Engineer',
    'Backend Engineer',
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
    siteName: 'Taha Shabaan — AI Software Engineer',
    title: 'Taha Shabaan — AI Software Engineer',
    description:
      'Turning requirements into reliable production systems where mistakes cost money — Go ERP monoliths, PostgreSQL tuning (-65% latency), unified payments & shipping, and Python LangGraph RAG.',
    images: [
      {
        url: '/media/taha-portrait.jpg',
        width: 1200,
        height: 675,
        alt: 'Taha Shabaan — AI Software Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Taha Shabaan — AI Software Engineer',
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
      className={`dark ${plusJakarta.variable} ${ibmArabic.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#09090B] text-zinc-100 antialiased selection:bg-blue-500/25 selection:text-sky-200">
        {children}
      </body>
    </html>
  );
}
