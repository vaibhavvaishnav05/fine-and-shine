'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/** Cinematic one-time loading curtain shown on first paint. */
export default function LoadingScreen() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1700);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ink"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-center"
          >
            <p className="text-[0.65rem] uppercase tracking-luxe text-gold">
              Established in Ludhiana
            </p>
            <p className="mt-4 font-display text-3xl text-cream sm:text-4xl">
              Fine <span className="gold-text">&amp;</span> Shine
            </p>
            <p className="mt-1 text-[0.6rem] uppercase tracking-luxe text-beige/50">
              Furnishers
            </p>
          </motion.div>

          <div className="mt-8 h-px w-44 overflow-hidden bg-white/10">
            <motion.div
              className="h-full bg-gold"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
