import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import MobileBottomBar from '@/components/MobileBottomBar';
import LoadingScreen from '@/components/LoadingScreen';
import { LocalBusinessSchema, WebsiteSchema } from '@/components/JsonLd';
import { site } from '@/lib/utils';

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700'],
});

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const viewport: Viewport = {
  themeColor: '#111111',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Fine & Shine Furnishers | Luxury Furniture Showroom in Ludhiana',
    template: '%s | Fine & Shine Furnishers',
  },
  description:
    'Fine & Shine Furnishers is the best luxury furniture showroom in Ludhiana — premium sofas, designer beds, dining tables, recliners, wardrobes & custom-made furniture. Visit our Model Town Road showroom.',
  keywords: [
    'best furniture showroom in Ludhiana',
    'luxury furniture in Ludhiana',
    'sofa store Ludhiana',
    'premium furniture showroom',
    'wooden furniture Ludhiana',
    'home furniture Ludhiana',
    'modern furniture store Ludhiana',
    'Fine & Shine Furnishers',
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: site.url,
    siteName: site.name,
    title: 'Fine & Shine Furnishers | Luxury Furniture Showroom in Ludhiana',
    description:
      'Discover premium sofas, designer beds, dining tables & customised furniture at Ludhiana’s finest luxury furniture showroom.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Fine & Shine Furnishers luxury furniture showroom in Ludhiana',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fine & Shine Furnishers | Luxury Furniture Showroom in Ludhiana',
    description:
      'Premium sofas, designer beds, dining tables & custom furniture in Ludhiana.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  category: 'Furniture Store',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">
        <LocalBusinessSchema />
        <WebsiteSchema />
        <LoadingScreen />
        <ScrollProgress />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <MobileBottomBar />
        {/* Spacer so mobile bottom bar never overlaps footer content */}
        <div className="h-[58px] lg:hidden" aria-hidden />
      </body>
    </html>
  );
}
