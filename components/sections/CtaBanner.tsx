'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { CalendarCheck, MessageCircle } from 'lucide-react';
import { images } from '@/lib/data';
import { whatsappLink } from '@/lib/utils';

interface CtaBannerProps {
  headline?: string;
  subtext?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
}

/** Premium full-bleed conversion banner — reused across pages. */
export default function CtaBanner({
  headline = 'Transform Your Home With Luxury Furniture',
  subtext = 'Book a personal showroom visit or request a free design consultation. Our team will help you furnish every room with pieces made to last.',
  primaryLabel = 'Book Showroom Visit',
  secondaryLabel = 'Get Free Consultation',
}: CtaBannerProps) {
  return (
    <section className="relative overflow-hidden bg-ink py-24 sm:py-32">
      <Image
        src={images.texture}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/55" />

      <div className="container-luxe relative">
        <div className="max-w-2xl">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="eyebrow !text-gold"
          >
            Your Dream Home Awaits
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="heading mt-5 text-3xl text-cream sm:text-4xl lg:text-5xl"
          >
            {headline}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.18, duration: 0.8 }}
            className="mt-5 text-base leading-relaxed text-beige/75"
          >
            {subtext}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.26, duration: 0.8 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <a
              href={whatsappLink('Hello Fine & Shine! I would like to book a showroom visit.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !bg-gold !text-ink hover:!bg-beige"
            >
              <CalendarCheck size={16} /> {primaryLabel}
            </a>
            <a
              href={whatsappLink('Hello Fine & Shine! I would like a free design consultation.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost !border-cream/40 !text-cream hover:!bg-cream/10"
            >
              <MessageCircle size={16} /> {secondaryLabel}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
