import Link from 'next/link';
import { Home, LayoutGrid, Phone } from 'lucide-react';
import { telLink, site } from '@/lib/utils';

export const metadata = {
  title: 'Page Not Found',
};

/** Branded 404 — keeps lost visitors moving toward the showroom. */
export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center bg-ink px-6 py-32">
      <div className="max-w-xl text-center">
        <p className="font-display text-7xl text-gold sm:text-8xl">404</p>
        <span className="eyebrow mt-6 justify-center !text-gold">Lost in the showroom</span>
        <h1 className="heading mt-4 text-3xl text-cream sm:text-4xl">
          This page seems to have moved
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-beige/70">
          The page you&apos;re looking for isn&apos;t here — but our luxury
          furniture collections, story and showroom details still are. Let&apos;s
          get you back on track.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary !bg-gold !text-ink hover:!bg-beige">
            <Home size={16} /> Back to Home
          </Link>
          <Link
            href="/collections"
            className="btn-ghost !border-cream/40 !text-cream hover:!bg-cream/10"
          >
            <LayoutGrid size={16} /> Browse Collections
          </Link>
          <a
            href={telLink}
            className="btn-ghost !border-cream/40 !text-cream hover:!bg-cream/10"
          >
            <Phone size={16} /> Call {site.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
