import { MapPin, Phone, Clock, Navigation } from 'lucide-react';
import { site, telLink } from '@/lib/utils';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';

/** Embedded Google Map + showroom details card. */
export default function MapSection() {
  return (
    <section className="bg-cream py-24 sm:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Find Our Showroom"
          title="Visit us on Model Town Road, Ludhiana"
          intro="Step into our showroom to experience the craftsmanship in person. We are easy to find, with parking available."
        />

        <Reveal className="mt-14 overflow-hidden rounded-2xl border border-walnut/12 shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-3">
            {/* Map */}
            <div className="relative h-[320px] lg:col-span-2 lg:h-[460px]">
              <iframe
                title="Fine & Shine Furnishers showroom location in Ludhiana"
                src={site.mapEmbed}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full grayscale-[0.2]"
                allowFullScreen
              />
            </div>

            {/* Info card */}
            <div className="flex flex-col justify-center gap-6 bg-ink p-8 text-beige/75 lg:p-10">
              <div>
                <h3 className="font-display text-2xl text-cream">Fine &amp; Shine Furnishers</h3>
                <p className="mt-1 text-xs uppercase tracking-luxe text-gold">
                  Luxury Furniture Showroom
                </p>
              </div>

              <div className="flex gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-gold" />
                <p className="text-sm leading-relaxed">
                  {site.address.street}, {site.address.locality}, {site.address.city},{' '}
                  {site.address.region} {site.address.postalCode}
                </p>
              </div>

              <a href={telLink} className="flex items-center gap-3 text-sm hover:text-cream">
                <Phone size={18} className="text-gold" />
                {site.phoneDisplay}
              </a>

              <div className="flex gap-3">
                <Clock size={18} className="mt-0.5 shrink-0 text-gold" />
                <div className="text-sm">
                  {site.hours.map((h) => (
                    <p key={h.day}>
                      <span className="text-cream">{h.day}:</span> {h.time}
                    </p>
                  ))}
                </div>
              </div>

              <a
                href={site.mapDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary !bg-gold !text-ink hover:!bg-beige"
              >
                <Navigation size={16} /> Get Directions
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
