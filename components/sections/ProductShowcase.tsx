'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { featuredProducts, type Product } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';
import ProductModal from '@/components/ui/ProductModal';

/** Horizontal premium product slider with quick-view modal. */
export default function ProductShowcase() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Product | null>(null);

  const scroll = (dir: 1 | -1) => {
    trackRef.current?.scrollBy({ left: dir * 380, behavior: 'smooth' });
  };

  return (
    <section className="bg-beige/40 py-24 sm:py-32">
      <div className="container-luxe">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            align="left"
            eyebrow="Signature Pieces"
            title="A showcase of our finest furniture"
            intro="Each piece is hand-selected for its design, materials and craftsmanship — the standard you can expect across our entire showroom."
          />
          <div className="flex gap-2">
            <button
              onClick={() => scroll(-1)}
              aria-label="Previous"
              className="rounded-full border border-walnut/25 p-3 text-ink transition-all hover:bg-ink hover:text-cream"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scroll(1)}
              aria-label="Next"
              className="rounded-full border border-walnut/25 p-3 text-ink transition-all hover:bg-ink hover:text-cream"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {featuredProducts.map((product) => (
            <article
              key={product.id}
              className="group relative w-[300px] shrink-0 snap-start overflow-hidden rounded-2xl bg-ink sm:w-[360px]"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={product.image}
                  alt={`${product.name} — premium furniture in Ludhiana`}
                  fill
                  sizes="360px"
                  className="object-cover transition-transform duration-[900ms] ease-luxe group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="text-[0.65rem] uppercase tracking-luxe text-gold">
                  {product.categoryName}
                </span>
                <h3 className="mt-2 font-display text-2xl text-cream">{product.name}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-beige/65">{product.description}</p>
                <button
                  onClick={() => setActive(product)}
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-cream/30 px-4 py-2 text-xs font-medium text-cream transition-colors hover:border-gold hover:bg-gold hover:text-ink"
                >
                  <Eye size={13} /> Quick Preview
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProductModal product={active} onClose={() => setActive(null)} />
    </section>
  );
}
