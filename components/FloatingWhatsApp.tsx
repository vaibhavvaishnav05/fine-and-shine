'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { whatsappLink } from '@/lib/utils';

/** Persistent floating WhatsApp button — appears after the first scroll. */
export default function FloatingWhatsApp() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 320);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="group fixed bottom-24 right-5 z-40 flex items-center gap-3 lg:bottom-7"
        >
          <span className="hidden rounded-full border border-walnut/15 bg-cream/95 px-4 py-2 text-xs font-medium text-ink shadow-card backdrop-blur sm:block">
            Chat with us
          </span>
          <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#1f8a45] shadow-luxe">
            <span className="absolute inset-0 animate-ping rounded-full bg-[#1f8a45]/40" />
            <svg viewBox="0 0 24 24" className="relative h-7 w-7 fill-white" aria-hidden>
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91A9.84 9.84 0 0 0 12.04 2Zm5.8 14.13c-.24.67-1.42 1.3-1.95 1.34-.5.04-.99.21-3.32-.7-2.8-1.1-4.6-3.96-4.74-4.15-.14-.19-1.13-1.5-1.13-2.87 0-1.37.72-2.04.97-2.32.25-.27.55-.34.73-.34h.53c.17 0 .4-.06.62.48.24.59.81 2.04.88 2.18.07.14.12.31.02.5-.1.19-.15.31-.29.48-.14.16-.3.37-.43.49-.14.14-.29.29-.12.57.17.28.74 1.22 1.59 1.97 1.09.97 2.01 1.27 2.29 1.41.28.14.45.12.62-.07.17-.19.71-.83.9-1.11.19-.28.38-.23.64-.14.26.1 1.66.78 1.94.92.28.14.47.21.54.33.07.12.07.67-.17 1.34Z" />
            </svg>
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
