import Image from 'next/image';
import { Instagram, Play } from 'lucide-react';
import { instagramPosts } from '@/lib/data';
import { site } from '@/lib/utils';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';

/** Instagram showcase grid with reel-style hover overlays. */
export default function InstagramShowcase() {
  return (
    <section className="bg-cream py-24 sm:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="@fineandshine_furnishers"
          title="Step inside our showroom"
          intro="Follow us on Instagram for new arrivals, styling ideas and behind-the-scenes glimpses of our craftsmanship."
        />

        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {instagramPosts.map((src, i) => (
            <Reveal key={i} delay={(i % 6) * 0.06}>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-square overflow-hidden rounded-xl bg-ink"
              >
                <Image
                  src={src}
                  alt={`Fine & Shine Furnishers Instagram furniture post ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, 16vw"
                  className="object-cover transition-transform duration-700 ease-luxe group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-ink/0 transition-colors duration-500 group-hover:bg-ink/55">
                  {i % 3 === 0 ? (
                    <Play
                      size={26}
                      className="fill-cream text-cream opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                  ) : (
                    <Instagram
                      size={24}
                      className="text-cream opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                  )}
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={site.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            <Instagram size={16} /> Follow on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
