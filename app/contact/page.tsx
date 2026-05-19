import type { Metadata } from 'next';
import { Phone, MessageCircle, MapPin, Clock, Mail, Navigation, Instagram } from 'lucide-react';
import PageHero from '@/components/ui/PageHero';
import Reveal from '@/components/ui/Reveal';
import FaqSection from '@/components/sections/FaqSection';
import MapSection from '@/components/sections/MapSection';
import InstagramShowcase from '@/components/sections/InstagramShowcase';
import { BreadcrumbSchema } from '@/components/JsonLd';
import { images } from '@/lib/data';
import { site, telLink, whatsappLink } from '@/lib/utils';
import ContactForm from './ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us — Visit Our Ludhiana Furniture Showroom',
  description:
    'Contact Fine & Shine Furnishers in Ludhiana. Call +91 98728 68889, message us on WhatsApp, or visit our luxury furniture showroom on Model Town Road. Get directions, store timings & a free design consultation.',
  keywords: [
    'furniture showroom Ludhiana contact',
    'best furniture showroom in Ludhiana',
    'furniture store Ludhiana address',
    'Fine & Shine Furnishers Ludhiana',
  ],
  alternates: { canonical: '/contact' },
};

const contactMethods = [
  {
    icon: Phone,
    label: 'Call Us',
    value: site.phoneDisplay,
    sub: 'Speak with our team directly',
    href: telLink,
    external: false,
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Chat with us',
    sub: 'Quick replies during showroom hours',
    href: whatsappLink(),
    external: true,
  },
  {
    icon: Navigation,
    label: 'Get Directions',
    value: 'Model Town Road',
    sub: 'Free parking available on site',
    href: site.mapDirections,
    external: true,
  },
  {
    icon: Instagram,
    label: 'Instagram',
    value: '@fineandshine_furnishers',
    sub: 'See our latest collections',
    href: site.social.instagram,
    external: true,
  },
];

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Contact', url: '/contact' },
        ]}
      />

      <PageHero
        eyebrow="Get In Touch"
        title="Let's Furnish Your Home Together"
        intro="Visit our showroom, call our team or send an enquiry — we're here to help you discover furniture made for the way you live."
        image={images.dining}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
      />

      {/* --------------------------- CONTACT METHODS --------------------------- */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="container-luxe">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contactMethods.map((m, i) => (
              <Reveal key={m.label} delay={i * 0.07}>
                <a
                  href={m.href}
                  {...(m.external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className="group flex h-full flex-col rounded-2xl border border-walnut/12 bg-white p-6 transition-all duration-500 ease-luxe hover:-translate-y-1 hover:border-gold/50 hover:shadow-card"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-gold transition-colors group-hover:bg-gold group-hover:text-ink">
                    <m.icon size={20} />
                  </span>
                  <p className="mt-5 text-[0.7rem] uppercase tracking-luxe text-gold-dark">
                    {m.label}
                  </p>
                  <p className="mt-1.5 font-display text-lg text-ink">{m.value}</p>
                  <p className="mt-1 text-xs leading-relaxed text-walnut/65">{m.sub}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------- FORM + SHOWROOM INFO ------------------------ */}
      <section className="bg-beige/40 py-20 sm:py-28">
        <div className="container-luxe">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Form */}
            <Reveal>
              <ContactForm />
            </Reveal>

            {/* Showroom details */}
            <Reveal delay={0.1} className="flex flex-col">
              <span className="eyebrow">Visit The Showroom</span>
              <h2 className="heading mt-3 text-2xl text-ink sm:text-3xl">
                Experience the craftsmanship in person
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-walnut/80">
                There&apos;s no substitute for sitting on the sofa, feeling the
                wood and seeing the finish in natural light. Step into our
                Ludhiana showroom and let our team guide you.
              </p>

              <div className="mt-8 space-y-6">
                <div className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-gold">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-gold-dark">
                      Showroom Address
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-walnut">
                      {site.address.street}, {site.address.locality},{' '}
                      {site.address.city}, {site.address.region}{' '}
                      {site.address.postalCode}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-gold">
                    <Clock size={18} />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-gold-dark">
                      Store Timings
                    </p>
                    <div className="mt-1 text-sm text-walnut">
                      {site.hours.map((h) => (
                        <p key={h.day}>
                          <span className="font-medium text-ink">{h.day}:</span>{' '}
                          {h.time}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-gold">
                    <Phone size={18} />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-gold-dark">
                      Phone &amp; Email
                    </p>
                    <a
                      href={telLink}
                      className="mt-1 block text-sm text-walnut transition-colors hover:text-ink"
                    >
                      {site.phoneDisplay}
                    </a>
                    <a
                      href={`mailto:${site.email}`}
                      className="block text-sm text-walnut transition-colors hover:text-ink"
                    >
                      {site.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                <a href={telLink} className="btn-primary">
                  <Phone size={16} /> Call Now
                </a>
                <a
                  href={whatsappLink('Hello Fine & Shine! I would like to book a showroom visit.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <MessageCircle size={16} /> WhatsApp Us
                </a>
              </div>

              <div className="mt-8 rounded-2xl border border-walnut/12 bg-white p-5">
                <p className="flex items-start gap-3 text-sm leading-relaxed text-walnut/85">
                  <Mail size={16} className="mt-0.5 shrink-0 text-gold-dark" />
                  Planning a full home setup? Ask about our free design
                  consultation — we&apos;ll help you furnish every room with a
                  cohesive, luxurious look.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------- MAP ----------------------------------- */}
      <MapSection />

      {/* ---------------------------- INSTAGRAM -------------------------------- */}
      <InstagramShowcase />

      {/* ------------------------------- FAQ ----------------------------------- */}
      <FaqSection />
    </>
  );
}
