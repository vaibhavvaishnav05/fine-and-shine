'use client';

import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { reviews } from '@/lib/data';
import { site } from '@/lib/utils';
import SectionHeading from '@/components/ui/SectionHeading';
import Stars from '@/components/ui/Stars';

/** Auto-advancing customer testimonial carousel. */
export default function Reviews() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  const go = useCallback((d: number) => {
    setDir(d);
    setIndex((i) => (i + d + reviews.length) % reviews.length);
  }, []);

  useEffect(() => {
    const t = setInterval(() => go(1), 6000);
    return () => clearInterval(t);
  }, [go]);

  const review = reviews[index];

  return (
    <section className="grain bg-walnut py-24 text-cream sm:py-32">
      <div className="container-luxe">
        <SectionHeading
          light
          eyebrow="Customer Stories"
          title="Loved by families across Ludhiana"
          intro={`Rated ${site.rating}★ on Google by more than ${site.reviewCount} verified customers who chose Fine & Shine for their homes.`}
        />

        <div className="relative mx-auto mt-16 max-w-3xl">
          <Quote
            size={64}
            className="mx-auto mb-6 text-gold/40"
            strokeWidth={1}
          />

          <div className="relative min-h-[230px] overflow-hidden sm:min-h-[200px]">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.blockquote
                key={index}
                custom={dir}
                initial={{ opacity: 0, x: dir * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -60 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-center"
              >
                <Stars rating={review.rating} size={18} className="justify-center" />
                <p className="mt-6 font-display text-xl italic leading-relaxed text-cream sm:text-2xl">
                  “{review.text}”
                </p>
                <footer className="mt-6">
                  <p className="font-medium text-gold">{review.name}</p>
                  <p className="text-xs uppercase tracking-wide text-beige/55">
                    {review.location}
                  </p>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-center gap-5">
            <button
              onClick={() => go(-1)}
              aria-label="Previous review"
              className="rounded-full border border-cream/25 p-2.5 transition-colors hover:bg-cream/10"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="flex gap-1.5">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDir(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  aria-label={`Go to review ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index ? 'w-7 bg-gold' : 'w-1.5 bg-cream/30'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => go(1)}
              aria-label="Next review"
              className="rounded-full border border-cream/25 p-2.5 transition-colors hover:bg-cream/10"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div className="mt-12 text-center">
          <a
            href={site.social.google}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-beige/70 underline-offset-4 transition-colors hover:text-gold hover:underline"
          >
            Read all reviews on Google →
          </a>
        </div>
      </div>
    </section>
  );
}
