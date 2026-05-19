'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { whyChooseUs, images } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';

/** "Why Fine & Shine" — feature cards beside a parallax craftsmanship image. */
export default function WhyChooseUs() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section className="grain bg-ink py-24 sm:py-32">
      <div className="container-luxe">
        <SectionHeading
          light
          eyebrow="Why Fine & Shine"
          title="The difference is in every detail"
          intro="We are not a warehouse of mass-produced furniture. We are craftsmen, designers and a family business obsessed with how your home feels."
        />

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Parallax image */}
          <div
            ref={ref}
            className="relative h-[420px] overflow-hidden rounded-2xl lg:col-span-5 lg:h-auto"
          >
            <motion.div style={{ y }} className="absolute inset-[-10%]">
              <Image
                src={images.craftsman}
                alt="Skilled craftsman finishing premium wooden furniture at Fine & Shine workshop"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="font-display text-2xl text-cream">Crafted by hand.</p>
              <p className="mt-1 text-sm text-beige/70">
                Finished by craftsmen with decades of experience.
              </p>
            </div>
          </div>

          {/* Feature cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {whyChooseUs.map((item, i) => (
              <Reveal key={item.title} delay={(i % 2) * 0.1} as="article">
                <div className="group h-full rounded-2xl border border-white/8 bg-white/[0.03] p-6 transition-all duration-500 ease-luxe hover:border-gold/40 hover:bg-white/[0.06]">
                  <span className="inline-flex rounded-xl bg-gold/15 p-3 text-gold transition-colors group-hover:bg-gold group-hover:text-ink">
                    <item.icon size={20} strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-5 font-display text-xl text-cream">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-beige/60">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
