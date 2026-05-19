'use client';

import Image from 'next/image';
import { Eye, Sparkles } from 'lucide-react';
import type { Product } from '@/lib/data';

interface ProductCardProps {
  product: Product;
  onQuickView: (p: Product) => void;
}

/** Furniture product card — hover zoom, quick view trigger, detail strip. */
export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-walnut/10 bg-cream transition-all duration-500 ease-luxe hover:-translate-y-1 hover:shadow-card">
      <div className="relative aspect-[5/4] overflow-hidden">
        <Image
          src={product.image}
          alt={`${product.name} — ${product.material} by Fine & Shine Furnishers`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-luxe group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        {product.customizable && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-cream/95 px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-wide text-walnut backdrop-blur">
            <Sparkles size={11} className="text-gold-dark" /> Customizable
          </span>
        )}

        <button
          onClick={() => onQuickView(product)}
          className="absolute bottom-3 left-1/2 flex -translate-x-1/2 translate-y-4 items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-medium text-cream opacity-0 transition-all duration-500 ease-luxe group-hover:translate-y-0 group-hover:opacity-100"
        >
          <Eye size={14} /> Quick View
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <span className="text-[0.65rem] uppercase tracking-luxe text-gold-dark">
          {product.categoryName}
        </span>
        <h3 className="mt-2 font-display text-lg text-ink">{product.name}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-walnut/75">
          {product.description}
        </p>
        <p className="mt-3 border-t border-walnut/10 pt-3 text-xs text-walnut/60">
          <span className="font-medium text-walnut">Material:</span> {product.material}
        </p>
        <button
          onClick={() => onQuickView(product)}
          className="mt-4 inline-flex w-fit items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-ink transition-colors hover:text-gold-dark"
        >
          View Details
          <span className="transition-transform group-hover:translate-x-0.5">→</span>
        </button>
      </div>
    </article>
  );
}
