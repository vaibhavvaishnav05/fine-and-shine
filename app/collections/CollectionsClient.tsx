'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, SlidersHorizontal, X, MessageCircle, LayoutGrid } from 'lucide-react';
import { categories, products, type Product } from '@/lib/data';
import { whatsappLink } from '@/lib/utils';
import ProductCard from '@/components/ui/ProductCard';
import ProductModal from '@/components/ui/ProductModal';
import Reveal from '@/components/ui/Reveal';

/**
 * Luxury catalogue browser — category filtering, live search and quick-view.
 * Reads the optional `?category=slug` URL parameter so links from the navbar,
 * footer and homepage land on the correct filtered collection.
 */
export default function CollectionsClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');

  const [active, setActive] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [onlyCustom, setOnlyCustom] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);

  /* Sync the active filter with the URL parameter (and validate it). */
  useEffect(() => {
    if (categoryParam && categories.some((c) => c.slug === categoryParam)) {
      setActive(categoryParam);
    } else {
      setActive('all');
    }
  }, [categoryParam]);

  /* Update the URL when a category chip is tapped — keeps links shareable. */
  const selectCategory = (slug: string) => {
    setActive(slug);
    const url = slug === 'all' ? '/collections' : `/collections?category=${slug}`;
    router.replace(url, { scroll: false });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchCategory = active === 'all' || p.category === active;
      const matchCustom = !onlyCustom || p.customizable;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchCategory && matchCustom && matchQuery;
    });
  }, [active, query, onlyCustom]);

  const activeCategory = categories.find((c) => c.slug === active);
  const hasFilters = active !== 'all' || query.trim() !== '' || onlyCustom;

  const clearAll = () => {
    setQuery('');
    setOnlyCustom(false);
    selectCategory('all');
  };

  return (
    <section className="bg-cream py-16 sm:py-20">
      <div className="container-luxe">
        {/* ----------------------------- TOOLBAR ----------------------------- */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="eyebrow">
              <LayoutGrid size={13} className="text-gold-dark" />
              {activeCategory ? activeCategory.name : 'The Complete Collection'}
            </span>
            <p className="mt-3 text-sm text-walnut/70">
              Showing{' '}
              <span className="font-medium text-ink">{filtered.length}</span>{' '}
              {filtered.length === 1 ? 'piece' : 'pieces'}
              {activeCategory ? ` in ${activeCategory.name}` : ' across every room'}.
            </p>
          </div>

          {/* Search */}
          <div className="relative w-full lg:max-w-xs">
            <Search
              size={16}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-walnut/50"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search sofas, beds, materials…"
              aria-label="Search the furniture collection"
              className="w-full rounded-full border border-walnut/20 bg-white py-3 pl-11 pr-10 text-sm text-ink outline-none transition-colors placeholder:text-walnut/45 focus:border-gold"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-walnut/50 transition-colors hover:text-ink"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* --------------------------- CATEGORY CHIPS ------------------------ */}
        <div className="mt-9 flex flex-wrap gap-2.5">
          <FilterChip
            label="All Furniture"
            isActive={active === 'all'}
            onClick={() => selectCategory('all')}
          />
          {categories.map((cat) => (
            <FilterChip
              key={cat.slug}
              label={cat.name}
              icon={<cat.icon size={14} />}
              isActive={active === cat.slug}
              onClick={() => selectCategory(cat.slug)}
            />
          ))}
        </div>

        {/* ----------------------------- SUB-BAR ----------------------------- */}
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <button
            onClick={() => setOnlyCustom((v) => !v)}
            className={`inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wide transition-colors ${
              onlyCustom ? 'text-gold-dark' : 'text-walnut/65 hover:text-ink'
            }`}
            aria-pressed={onlyCustom}
          >
            <span
              className={`flex h-4 w-7 items-center rounded-full p-0.5 transition-colors ${
                onlyCustom ? 'bg-gold' : 'bg-walnut/25'
              }`}
            >
              <span
                className={`h-3 w-3 rounded-full bg-cream transition-transform ${
                  onlyCustom ? 'translate-x-3' : ''
                }`}
              />
            </span>
            Customizable only
          </button>

          {hasFilters && (
            <button
              onClick={clearAll}
              className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-walnut/65 transition-colors hover:text-ink"
            >
              <SlidersHorizontal size={13} /> Reset filters
            </button>
          )}
        </div>

        {/* Category description strip */}
        {activeCategory && (
          <Reveal
            key={activeCategory.slug}
            className="mt-7 rounded-2xl border border-walnut/12 bg-beige/40 px-6 py-5"
          >
            <p className="text-sm leading-relaxed text-walnut/85">
              <span className="font-display text-base text-ink">
                {activeCategory.name}.
              </span>{' '}
              {activeCategory.blurb}
            </p>
          </Reveal>
        )}

        {/* ------------------------------ GRID ------------------------------- */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            {filtered.length > 0 ? (
              <motion.div
                key={`${active}-${query}-${onlyCustom}`}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
              >
                {filtered.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={setSelected}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center rounded-2xl border border-dashed border-walnut/25 bg-white py-20 text-center"
              >
                <Search size={28} className="text-walnut/40" />
                <h3 className="mt-4 font-display text-xl text-ink">
                  No pieces match your search
                </h3>
                <p className="mt-2 max-w-sm text-sm text-walnut/70">
                  We craft far more than we display online. Tell us what you have
                  in mind and we will design it for you.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button onClick={clearAll} className="btn-ghost">
                    Clear Filters
                  </button>
                  <a
                    href={whatsappLink(
                      'Hello Fine & Shine! I am looking for a specific furniture piece. Can you help?',
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp"
                  >
                    <MessageCircle size={16} /> Ask Our Designers
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* --------------------------- CUSTOM CTA ---------------------------- */}
        <Reveal className="mt-20">
          <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-walnut/12 md:grid-cols-5">
            <div className="bg-ink p-9 md:col-span-3 md:p-12">
              <span className="eyebrow !text-gold">Made-To-Order</span>
              <h3 className="heading mt-4 text-2xl text-cream sm:text-3xl">
                Can&apos;t find the exact piece? We&apos;ll craft it for you.
              </h3>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-beige/75">
                Every design in our showroom can be tailored — and we build
                entirely bespoke furniture too. Share your dimensions, wood,
                finish and fabric, and our designers will create a piece made
                precisely for your home in Ludhiana.
              </p>
              <a
                href={whatsappLink(
                  'Hello Fine & Shine! I would like a custom quote for a made-to-order furniture piece.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-7 !bg-gold !text-ink hover:!bg-beige"
              >
                <MessageCircle size={16} /> Get a Custom Quote
              </a>
            </div>
            <div className="flex flex-col justify-center gap-5 bg-beige/50 p-9 md:col-span-2 md:p-12">
              {[
                'Free design consultation',
                'Choice of premium wood & fabric',
                'Built to your exact measurements',
                'Delivered & installed across Ludhiana',
              ].map((point) => (
                <p key={point} className="flex items-center gap-3 text-sm text-walnut">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold text-[0.6rem] text-ink">
                    ✓
                  </span>
                  {point}
                </p>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

/* ------------------------------ FILTER CHIP ------------------------------ */
function FilterChip({
  label,
  icon,
  isActive,
  onClick,
}: {
  label: string;
  icon?: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={isActive}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium tracking-wide transition-all duration-300 ease-luxe ${
        isActive
          ? 'border-ink bg-ink text-cream'
          : 'border-walnut/20 bg-white text-walnut hover:border-gold hover:text-ink'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
