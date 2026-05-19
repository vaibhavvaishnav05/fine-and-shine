'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { faqs } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';

/** SEO-focused FAQ accordion. */
export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-beige/40 py-24 sm:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Questions, Answered"
          title="Everything you need to know"
          intro="Helpful answers about our furniture, customization, delivery and showroom in Ludhiana."
        />

        <div className="mx-auto mt-14 max-w-3xl">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={faq.q} className="border-b border-walnut/15">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  aria-expanded={isOpen}
                >
                  <span
                    className={`font-display text-lg transition-colors sm:text-xl ${
                      isOpen ? 'text-gold-dark' : 'text-ink'
                    }`}
                  >
                    {faq.q}
                  </span>
                  <span
                    className={`shrink-0 rounded-full border p-1.5 transition-all duration-300 ${
                      isOpen
                        ? 'rotate-45 border-gold bg-gold text-ink'
                        : 'border-walnut/25 text-walnut'
                    }`}
                  >
                    <Plus size={16} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-[0.95rem] leading-relaxed text-walnut/85">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
