import Link from 'next/link';
import { MapPin, Phone, Mail, Instagram, Clock, ArrowUpRight } from 'lucide-react';
import { site, telLink, whatsappLink } from '@/lib/utils';
import { categories } from '@/lib/data';

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/collections', label: 'Collections' },
  { href: '/contact', label: 'Contact & Showroom' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="grain relative overflow-hidden bg-ink text-beige/70">
      {/* Top CTA strip */}
      <div className="border-b border-white/8">
        <div className="container-luxe flex flex-col items-center justify-between gap-6 py-12 text-center md:flex-row md:text-left">
          <div>
            <p className="eyebrow !text-gold">Visit Our Showroom</p>
            <h3 className="heading mt-3 text-2xl text-cream sm:text-3xl">
              Experience luxury furniture in person.
            </h3>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              Chat on WhatsApp
            </a>
            <a href={telLink} className="btn-ghost !border-gold/40 !text-cream hover:!bg-gold/10">
              Call {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="container-luxe grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        {/* Brand + SEO copy */}
        <div className="lg:col-span-4">
          <p className="font-display text-2xl text-cream">
            Fine <span className="gold-text">&amp;</span> Shine Furnishers
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-beige/60">
            A luxury furniture showroom in Ludhiana crafting premium sofas, designer
            beds, dining sets and custom-made furniture for elegant homes since 2009.
            Showroom-direct quality, honest pricing and craftsmanship you can trust.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="rounded-full border border-white/15 p-2.5 text-beige transition-colors hover:border-gold hover:text-gold"
            >
              <Instagram size={17} />
            </a>
            <a
              href={site.social.google}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Business Profile"
              className="rounded-full border border-white/15 p-2.5 text-beige transition-colors hover:border-gold hover:text-gold"
            >
              <MapPin size={17} />
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div className="lg:col-span-2">
          <h4 className="text-[0.7rem] font-medium uppercase tracking-luxe text-gold">
            Explore
          </h4>
          <ul className="mt-5 space-y-3 text-sm">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex items-center gap-1 text-beige/65 transition-colors hover:text-cream"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Collections */}
        <div className="lg:col-span-3">
          <h4 className="text-[0.7rem] font-medium uppercase tracking-luxe text-gold">
            Collections
          </h4>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
            {categories.slice(0, 8).map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/collections?category=${c.slug}`}
                  className="text-beige/65 transition-colors hover:text-cream"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="lg:col-span-3">
          <h4 className="text-[0.7rem] font-medium uppercase tracking-luxe text-gold">
            Visit Us
          </h4>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin size={17} className="mt-0.5 shrink-0 text-gold" />
              <span className="text-beige/65">
                {site.address.street}, {site.address.locality}, {site.address.city},{' '}
                {site.address.region} {site.address.postalCode}
              </span>
            </li>
            <li>
              <a href={telLink} className="flex items-center gap-3 text-beige/65 hover:text-cream">
                <Phone size={17} className="text-gold" />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-3 text-beige/65 hover:text-cream"
              >
                <Mail size={17} className="text-gold" />
                {site.email}
              </a>
            </li>
            {site.hours.map((h) => (
              <li key={h.day} className="flex gap-3">
                <Clock size={17} className="mt-0.5 shrink-0 text-gold" />
                <span className="text-beige/65">
                  <span className="block text-cream">{h.day}</span>
                  {h.time}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* SEO keyword ribbon */}
      <div className="border-t border-white/8">
        <div className="container-luxe py-8">
          <p className="text-xs leading-relaxed text-beige/40">
            <strong className="text-beige/60">Fine &amp; Shine Furnishers</strong> is among
            the best furniture showrooms in Ludhiana for luxury furniture, premium sofas,
            designer beds, dining tables, recliners, wooden wardrobes, TV units, office
            furniture and custom-made furniture. We serve customers across Ludhiana
            including Model Town, Sarabha Nagar, Civil Lines, BRS Nagar, Dugri, Pakhowal
            Road and nearby towns. Looking for a modern furniture store or a sofa store in
            Ludhiana? Visit our Bharat Nagar showroom for premium wooden furniture and
            home furniture in Ludhiana.
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8">
        <div className="container-luxe flex flex-col items-center justify-between gap-3 py-6 text-xs text-beige/45 sm:flex-row">
          <p>© {year} Fine &amp; Shine Furnishers. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Crafted with care in Ludhiana, Punjab
            <ArrowUpRight size={13} className="text-gold" />
          </p>
        </div>
      </div>
    </footer>
  );
}
