'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Check, Ruler, Palette, MessageCircle } from 'lucide-react';
import type { Product } from '@/lib/data';
import { whatsappLink } from '@/lib/utils';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

/** Luxury product quick-view with details and WhatsApp enquiry. */
export default function ProductModal({ product, onClose }: ProductModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = product ? 'hidden' : '';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-ink/70 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 24 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-hidden rounded-2xl bg-cream md:grid-cols-2"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 rounded-full bg-cream/90 p-2 text-ink shadow-card backdrop-blur transition-transform hover:rotate-90"
            >
              <X size={18} />
            </button>

            {/* Image */}
            <div className="relative h-64 md:h-auto">
              <Image
                src={product.image}
                alt={`${product.name} — ${product.material}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* Details */}
            <div className="flex flex-col overflow-y-auto p-7 sm:p-9">
              <span className="eyebrow">{product.categoryName}</span>
              <h3 className="heading mt-3 text-2xl text-ink sm:text-3xl">{product.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-walnut/85">
                {product.description}
              </p>

              <dl className="mt-6 space-y-4 border-t border-walnut/15 pt-6">
                <div className="flex gap-3">
                  <Ruler size={17} className="mt-0.5 shrink-0 text-gold-dark" />
                  <div>
                    <dt className="text-[0.7rem] uppercase tracking-wide text-walnut/60">
                      Material
                    </dt>
                    <dd className="text-sm font-medium text-ink">{product.material}</dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Palette size={17} className="mt-0.5 shrink-0 text-gold-dark" />
                  <div>
                    <dt className="text-[0.7rem] uppercase tracking-wide text-walnut/60">
                      Available Finishes
                    </dt>
                    <dd className="mt-1 flex flex-wrap gap-1.5">
                      {product.colors.map((c) => (
                        <span
                          key={c}
                          className="rounded-full bg-beige px-2.5 py-0.5 text-xs text-walnut"
                        >
                          {c}
                        </span>
                      ))}
                    </dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Check size={17} className="mt-0.5 shrink-0 text-gold-dark" />
                  <div>
                    <dt className="text-[0.7rem] uppercase tracking-wide text-walnut/60">
                      Customization
                    </dt>
                    <dd className="text-sm font-medium text-ink">
                      {product.customizable
                        ? 'Available — tailored to your size, wood and fabric'
                        : 'Standard premium specification'}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-auto flex flex-col gap-2.5 pt-7">
                <a
                  href={whatsappLink(
                    `Hello Fine & Shine! I'm interested in the ${product.name} (${product.categoryName}). Please share pricing and availability.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full"
                >
                  <MessageCircle size={16} /> Enquire on WhatsApp
                </a>
                <a
                  href={whatsappLink(
                    `Hello Fine & Shine! I'd like a custom quote for a piece similar to the ${product.name}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost w-full"
                >
                  Get Custom Quote
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
