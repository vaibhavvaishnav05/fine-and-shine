'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Phone, ChevronDown, MapPin } from 'lucide-react';
import { categories } from '@/lib/data';
import { cn, site, telLink, whatsappLink } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/collections', label: 'Collections', mega: true },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMega(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const onHome = pathname === '/';
  /* Transparent over the hero, solid glass once scrolled or off the homepage. */
  const solid = scrolled || !onHome;

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-luxe',
          solid
            ? 'border-b border-walnut/10 bg-cream/85 py-3 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent py-5',
        )}
      >
        <nav className="container-luxe flex items-center justify-between">
          {/* Brand */}
          <Link href="/" className="group flex flex-col leading-none" aria-label="Fine & Shine Furnishers home">
            <span
              className={cn(
                'font-display text-xl tracking-tight transition-colors sm:text-2xl',
                solid ? 'text-ink' : 'text-cream',
              )}
            >
              Fine <span className="gold-text">&amp;</span> Shine
            </span>
            <span
              className={cn(
                'mt-0.5 text-[0.55rem] uppercase tracking-luxe transition-colors',
                solid ? 'text-walnut/70' : 'text-beige/70',
              )}
            >
              Furnishers · Ludhiana
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-9 lg:flex">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <li
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => link.mega && setMega(true)}
                  onMouseLeave={() => link.mega && setMega(false)}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      'group flex items-center gap-1 text-[0.82rem] font-medium uppercase tracking-wide2 transition-colors',
                      solid
                        ? active
                          ? 'text-ink'
                          : 'text-walnut/80 hover:text-ink'
                        : active
                          ? 'text-cream'
                          : 'text-beige/80 hover:text-cream',
                    )}
                  >
                    {link.label}
                    {link.mega && (
                      <ChevronDown
                        size={13}
                        className={cn('transition-transform', mega && 'rotate-180')}
                      />
                    )}
                    <span
                      className={cn(
                        'absolute -bottom-1.5 left-0 h-px bg-gold transition-all duration-300',
                        active ? 'w-full' : 'w-0 group-hover:w-full',
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={telLink}
              className={cn(
                'flex items-center gap-2 text-[0.8rem] font-medium transition-colors',
                solid ? 'text-walnut hover:text-ink' : 'text-beige hover:text-cream',
              )}
            >
              <Phone size={15} />
              {site.phoneDisplay}
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !px-6 !py-2.5 text-[0.8rem]"
            >
              Visit Showroom
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className={cn(
              'rounded-full border p-2.5 transition-colors lg:hidden',
              solid
                ? 'border-walnut/20 text-ink'
                : 'border-cream/30 text-cream',
            )}
          >
            <Menu size={20} />
          </button>
        </nav>

        {/* Mega menu */}
        <AnimatePresence>
          {mega && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setMega(true)}
              onMouseLeave={() => setMega(false)}
              className="absolute inset-x-0 top-full hidden border-b border-walnut/10 bg-cream/95 backdrop-blur-xl lg:block"
            >
              <div className="container-luxe grid grid-cols-3 gap-x-10 gap-y-2 py-8">
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/collections?category=${cat.slug}`}
                    className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-beige/50"
                  >
                    <span className="mt-0.5 rounded-lg bg-ink p-2 text-gold transition-colors group-hover:bg-walnut">
                      <cat.icon size={18} strokeWidth={1.5} />
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-ink">{cat.name}</span>
                      <span className="mt-0.5 block text-xs text-walnut/70">{cat.blurb}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[70] bg-ink/60 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 right-0 z-[80] flex w-[86%] max-w-sm flex-col bg-cream lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-walnut/10 px-6 py-5">
                <span className="font-display text-xl text-ink">
                  Fine <span className="gold-text">&amp;</span> Shine
                </span>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="rounded-full border border-walnut/20 p-2 text-ink"
                >
                  <X size={20} />
                </button>
              </div>

              <nav className="flex flex-col gap-1 px-6 py-6">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.07 }}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        'flex items-center justify-between border-b border-walnut/10 py-4 font-display text-2xl transition-colors',
                        pathname === link.href ? 'text-gold-dark' : 'text-ink',
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="mt-auto space-y-3 border-t border-walnut/10 px-6 py-6">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full">
                  Chat on WhatsApp
                </a>
                <a href={telLink} className="btn-ghost w-full">
                  <Phone size={16} /> Call {site.phoneDisplay}
                </a>
                <a
                  href={site.mapDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 pt-1 text-xs text-walnut"
                >
                  <MapPin size={13} /> Model Town Road, Ludhiana
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
