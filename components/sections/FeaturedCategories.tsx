import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { categories } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';

/** Featured furniture categories — editorial asymmetric grid. */
export default function FeaturedCategories() {
  return (
    <section className="bg-cream py-24 sm:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Curated Collections"
          title="Furniture for every corner of your home"
          intro="From statement sofas to bespoke wardrobes, explore collections designed to bring warmth, comfort and lasting luxury to your space."
        />

        <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {categories.slice(0, 8).map((cat, i) => (
            <Reveal key={cat.slug} delay={(i % 4) * 0.08} as="article">
              <Link
                href={`/collections?category=${cat.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-ink"
              >
                <Image
                  src={cat.image}
                  alt={`${cat.name} collection at Fine & Shine Furnishers Ludhiana`}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover opacity-90 transition-all duration-700 ease-luxe group-hover:scale-110 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />

                {/* Icon chip */}
                <span className="absolute right-3 top-3 rounded-full bg-cream/15 p-2 text-cream backdrop-blur-md transition-colors group-hover:bg-gold group-hover:text-ink">
                  <cat.icon size={16} strokeWidth={1.6} />
                </span>

                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h3 className="font-display text-lg text-cream sm:text-xl">{cat.name}</h3>
                  <span className="mt-1 flex items-center gap-1 text-[0.7rem] uppercase tracking-wide text-gold opacity-0 transition-all duration-500 group-hover:opacity-100">
                    View Collection <ArrowUpRight size={12} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-12 text-center">
          <Link href="/collections" className="btn-ghost">
            Browse All Collections
            <ArrowUpRight size={15} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
