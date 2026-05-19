import { site } from '@/lib/utils';
import { faqs, products } from '@/lib/data';

/** Renders a JSON-LD script tag. */
function Ld({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/* --------------------------- LOCAL BUSINESS ------------------------------ */
export function LocalBusinessSchema() {
  return (
    <Ld
      data={{
        '@context': 'https://schema.org',
        '@type': 'FurnitureStore',
        '@id': `${site.url}/#business`,
        name: site.name,
        image: `${site.url}/og-image.jpg`,
        url: site.url,
        telephone: site.phoneDisplay,
        priceRange: '₹₹₹',
        description: site.description,
        address: {
          '@type': 'PostalAddress',
          streetAddress: `${site.address.street}, ${site.address.locality}`,
          addressLocality: site.address.city,
          addressRegion: site.address.region,
          postalCode: site.address.postalCode,
          addressCountry: site.address.country,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: site.geo.lat,
          longitude: site.geo.lng,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '10:00',
            closes: '20:30',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: 'Sunday',
            opens: '11:00',
            closes: '19:00',
          },
        ],
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: site.rating,
          reviewCount: site.reviewCount,
          bestRating: 5,
        },
        sameAs: [site.social.instagram, site.social.google],
        areaServed: { '@type': 'City', name: 'Ludhiana' },
      }}
    />
  );
}

/* -------------------------------- FAQ ------------------------------------ */
export function FaqSchema() {
  return (
    <Ld
      data={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      }}
    />
  );
}

/* ------------------------------ BREADCRUMB ------------------------------- */
export function BreadcrumbSchema({ items }: { items: { name: string; url: string }[] }) {
  return (
    <Ld
      data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((it, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: it.name,
          item: `${site.url}${it.url}`,
        })),
      }}
    />
  );
}

/* ------------------------------- PRODUCTS -------------------------------- */
export function ProductListSchema() {
  return (
    <Ld
      data={{
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        itemListElement: products.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'Product',
            name: p.name,
            description: p.description,
            image: p.image,
            material: p.material,
            category: p.categoryName,
            brand: { '@type': 'Brand', name: site.name },
            offers: {
              '@type': 'Offer',
              availability: 'https://schema.org/InStock',
              priceCurrency: 'INR',
              seller: { '@type': 'Organization', name: site.name },
            },
          },
        })),
      }}
    />
  );
}

/* ------------------------------- WEBSITE --------------------------------- */
export function WebsiteSchema() {
  return (
    <Ld
      data={{
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: site.name,
        url: site.url,
      }}
    />
  );
}
