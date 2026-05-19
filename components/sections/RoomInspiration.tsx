'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { rooms } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';

/** Room inspiration — expanding accordion-style image panels. */
export default function RoomInspiration() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-cream py-24 sm:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Room Inspiration"
          title="See your space, beautifully reimagined"
          intro="Hover to explore how Fine & Shine furniture transforms every room — from restful bedrooms to refined home offices."
        />

        {/* Desktop: expanding panels */}
        <div className="mt-16 hidden h-[460px] gap-3 lg:flex">
          {rooms.map((room, i) => (
            <motion.div
              key={room.name}
              onMouseEnter={() => setActive(i)}
              animate={{ flex: active === i ? 3.4 : 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative cursor-pointer overflow-hidden rounded-2xl bg-ink"
            >
              <Image
                src={room.image}
                alt={`${room.name} furniture inspiration by Fine & Shine Furnishers Ludhiana`}
                fill
                sizes="60vw"
                className="object-cover transition-transform duration-700 ease-luxe"
                style={{ transform: active === i ? 'scale(1)' : 'scale(1.15)' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />

              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <AnimatePresence mode="wait">
                  {active === i ? (
                    <motion.div
                      key="open"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                    >
                      <span className="text-[0.65rem] uppercase tracking-luxe text-gold">
                        {room.tag}
                      </span>
                      <h3 className="mt-2 font-display text-3xl text-cream">{room.name}</h3>
                      <Link
                        href="/collections"
                        className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-cream px-4 py-2 text-xs font-medium text-ink transition-colors hover:bg-gold"
                      >
                        Shop the Look <ArrowUpRight size={13} />
                      </Link>
                    </motion.div>
                  ) : (
                    <motion.h3
                      key="closed"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="font-display text-lg text-cream [writing-mode:vertical-rl]"
                    >
                      {room.name}
                    </motion.h3>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile: simple grid */}
        <div className="mt-12 grid grid-cols-2 gap-3 lg:hidden">
          {rooms.map((room) => (
            <Link
              key={room.name}
              href="/collections"
              className="group relative aspect-square overflow-hidden rounded-2xl bg-ink"
            >
              <Image
                src={room.image}
                alt={`${room.name} inspiration`}
                fill
                sizes="50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3">
                <h3 className="font-display text-base text-cream">{room.name}</h3>
                <p className="text-[0.6rem] uppercase tracking-wide text-gold">{room.tag}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
