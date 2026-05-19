'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, MessageCircle, Star } from 'lucide-react';
import { images } from '@/lib/data';
import { site, whatsappLink } from '@/lib/utils';

const word = {
  hidden: { opacity: 0, y: '110%' },
  visible: (i: number) => ({
    opacity: 1,
    y: '0%',
    transition: { delay: 0.45 + i * 0.09, duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  }),
};

const headline = ['Luxury', 'Furniture', 'Crafted', 'For', 'Elegant', 'Living'];

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink">
      {/* Background image with slow zoom */}
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      >
        <Image
          src={images.heroLiving}
          alt="Luxury living room furniture from Fine & Shine Furnishers showroom in Ludhiana"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      {/* Cinematic overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/35" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-transparent to-transparent" />

      {/* Content */}
      <div className="container-luxe relative z-10 pt-28 pb-24">
        <div className="max-w-3xl">
          {/* Rating pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="glass mb-8 inline-flex items-center gap-2.5 rounded-full px-4 py-2"
          >
            <span className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={13} className="fill-gold text-gold" />
              ))}
            </span>
            <span className="text-xs font-medium text-cream">
              {site.rating}★ rated by {site.reviewCount}+ families in Ludhiana
            </span>
          </motion.div>

          {/* Headline — word-by-word reveal */}
          <h1 className="heading text-balance text-[2.7rem] leading-[1.04] text-cream sm:text-6xl lg:text-[4.6rem]">
            {headline.map((w, i) => (
              <span key={i} className="mr-[0.28em] inline-block overflow-hidden align-bottom">
                <motion.span
                  custom={i}
                  variants={word}
                  initial="hidden"
                  animate="visible"
                  className={`inline-block ${w === 'Elegant' ? 'gold-text italic' : ''}`}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.25, duration: 0.8 }}
            className="mt-7 max-w-xl text-base leading-relaxed text-beige/80 sm:text-lg"
          >
            Discover premium sofas, beds, dining tables and customised furniture —
            handcrafted for elegant living, showcased in our Ludhiana showroom.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.45, duration: 0.8 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Link href="/collections" className="btn-primary !bg-cream !text-ink hover:!bg-beige">
              Explore Collections
              <ArrowRight size={16} />
            </Link>
            <Link href="/contact" className="btn-ghost !border-cream/40 !text-cream hover:!bg-cream/10">
              <MapPin size={15} /> Visit Showroom
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <MessageCircle size={15} /> Chat on WhatsApp
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
      >
        <span className="text-[0.6rem] uppercase tracking-luxe text-beige/60">Scroll</span>
        <span className="flex h-9 w-5 justify-center rounded-full border border-beige/40 pt-1.5">
          <span className="h-1.5 w-1 rounded-full bg-gold animate-scroll-dot" />
        </span>
      </motion.div>
    </section>
  );
}
