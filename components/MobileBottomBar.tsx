'use client';

import { Phone, MessageCircle, Navigation } from 'lucide-react';
import { site, telLink, whatsappLink } from '@/lib/utils';

/** Sticky bottom action bar — mobile only, always reachable. */
export default function MobileBottomBar() {
  const items = [
    { icon: Phone, label: 'Call Now', href: telLink, cls: 'text-ink' },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      href: whatsappLink(),
      cls: 'text-[#1f8a45]',
      external: true,
    },
    {
      icon: Navigation,
      label: 'Directions',
      href: site.mapDirections,
      cls: 'text-walnut',
      external: true,
    },
  ];

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-walnut/15 bg-cream/95 backdrop-blur-xl lg:hidden">
      {items.map((it) => (
        <a
          key={it.label}
          href={it.href}
          {...(it.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="flex flex-col items-center justify-center gap-1 py-2.5 active:bg-beige/60"
        >
          <it.icon size={19} className={it.cls} strokeWidth={1.7} />
          <span className="text-[0.65rem] font-medium uppercase tracking-wide text-walnut">
            {it.label}
          </span>
        </a>
      ))}
    </div>
  );
}
