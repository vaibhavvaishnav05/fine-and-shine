'use client';

import { Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface StarsProps {
  rating: number;
  size?: number;
  className?: string;
  animate?: boolean;
}

/** Five-star rating with a staggered pop-in animation. */
export default function Stars({
  rating,
  size = 16,
  className,
  animate = true,
}: StarsProps) {
  return (
    <div className={cn('flex items-center gap-0.5', className)} aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < Math.round(rating);
        return (
          <motion.span
            key={i}
            initial={animate ? { scale: 0, rotate: -30 } : false}
            whileInView={animate ? { scale: 1, rotate: 0 } : undefined}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, type: 'spring', stiffness: 260, damping: 14 }}
          >
            <Star
              size={size}
              strokeWidth={1.5}
              className={filled ? 'fill-gold text-gold' : 'fill-transparent text-walnut/30'}
            />
          </motion.span>
        );
      })}
    </div>
  );
}
