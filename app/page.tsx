import type { Metadata } from 'next';
import Hero from '@/components/sections/Hero';
import Marquee from '@/components/sections/Marquee';
import FeaturedCategories from '@/components/sections/FeaturedCategories';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import ProductShowcase from '@/components/sections/ProductShowcase';
import RoomInspiration from '@/components/sections/RoomInspiration';
import Reviews from '@/components/sections/Reviews';
import InstagramShowcase from '@/components/sections/InstagramShowcase';
import CtaBanner from '@/components/sections/CtaBanner';
import FaqSection from '@/components/sections/FaqSection';
import MapSection from '@/components/sections/MapSection';
import { FaqSchema } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Luxury Furniture Showroom in Ludhiana',
  description:
    'Fine & Shine Furnishers — the best luxury furniture showroom in Ludhiana. Explore premium sofas, designer beds, dining tables, recliners & custom furniture. 4.6★ rated by 160+ families.',
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      <FaqSchema />
      <Hero />
      <Marquee />
      <FeaturedCategories />
      <WhyChooseUs />
      <ProductShowcase />
      <RoomInspiration />
      <Reviews />
      <InstagramShowcase />
      <CtaBanner />
      <FaqSection />
      <MapSection />
    </>
  );
}
