import type { Metadata } from 'next';
import { Suspense } from 'react';
import PageHero from '@/components/ui/PageHero';
import CtaBanner from '@/components/sections/CtaBanner';
import { BreadcrumbSchema, ProductListSchema } from '@/components/JsonLd';
import { images } from '@/lib/data';
import CollectionsClient from './CollectionsClient';

export const metadata: Metadata = {
  title: 'Furniture Collections — Sofas, Beds, Dining & More',
  description:
    'Browse the full collection at Fine & Shine Furnishers, the premium furniture showroom in Ludhiana — luxury sofas, designer beds, dining sets, recliners, wardrobes, TV units and custom-made wooden furniture.',
  keywords: [
    'furniture collections Ludhiana',
    'sofa store Ludhiana',
    'wooden furniture Ludhiana',
    'designer beds Ludhiana',
    'luxury furniture in Ludhiana',
  ],
  alternates: { canonical: '/collections' },
};

/** Fallback shown while the client component reads URL search params. */
function CollectionsLoading() {
  return (
    <div className="container-luxe py-24">
      <div className="mx-auto h-4 w-40 animate-pulse rounded-full bg-walnut/15" />
      <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="aspect-[5/4] animate-pulse rounded-2xl bg-walnut/10"
          />
        ))}
      </div>
    </div>
  );
}

export default function CollectionsPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Collections', url: '/collections' },
        ]}
      />
      <ProductListSchema />

      <PageHero
        eyebrow="Our Collections"
        title="Furniture Curated For Every Room"
        intro="Explore handcrafted sofas, designer beds, dining sets and bespoke pieces — each built with premium materials and finished to last a lifetime."
        image={images.livingRoom}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Collections' }]}
      />

      <Suspense fallback={<CollectionsLoading />}>
        <CollectionsClient />
      </Suspense>

      <CtaBanner
        headline="See Every Collection In Person"
        subtext="Photographs only tell part of the story. Visit our Ludhiana showroom to feel the craftsmanship, compare finishes and find the pieces your home deserves."
        primaryLabel="Plan a Showroom Visit"
        secondaryLabel="Ask About a Collection"
      />
    </>
  );
}
