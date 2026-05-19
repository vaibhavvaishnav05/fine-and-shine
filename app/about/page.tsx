import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  TreePine,
  PencilRuler,
  Hammer,
  Sparkles,
  ShieldCheck,
  Target,
  Heart,
  Award,
} from 'lucide-react';
import PageHero from '@/components/ui/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import Counter from '@/components/ui/Counter';
import Reviews from '@/components/sections/Reviews';
import CtaBanner from '@/components/sections/CtaBanner';
import { BreadcrumbSchema } from '@/components/JsonLd';
import { images, timeline, achievements } from '@/lib/data';

export const metadata: Metadata = {
  title: 'About Us — Our Story & Craftsmanship',
  description:
    'Discover the story of Fine & Shine Furnishers — a trusted luxury furniture brand in Ludhiana crafting premium, custom-made furniture since 2009. Meet our craftsmen and our mission.',
  alternates: { canonical: '/about' },
};

const process = [
  {
    icon: TreePine,
    step: '01',
    title: 'Sourcing the Finest Wood',
    text: 'We hand-pick seasoned sheesham, teak and acacia, ensuring every plank is durable, stable and beautiful.',
  },
  {
    icon: PencilRuler,
    step: '02',
    title: 'Designing With Intention',
    text: 'Our designers translate your space and taste into precise drawings — proportion, comfort and form in balance.',
  },
  {
    icon: Hammer,
    step: '03',
    title: 'Crafted By Master Hands',
    text: 'Skilled carpenters joint, carve and assemble each piece using time-honoured techniques and modern precision.',
  },
  {
    icon: Sparkles,
    step: '04',
    title: 'Finished To Perfection',
    text: 'Multi-coat finishes, quality upholstery and a final inspection ensure your furniture arrives flawless.',
  },
];

const trustPoints = [
  {
    icon: ShieldCheck,
    title: 'Genuine Materials, Always',
    text: 'No shortcuts, no misleading labels. What we promise is exactly what is delivered to your home.',
  },
  {
    icon: Heart,
    title: 'A Family Business',
    text: 'Three generations of carpentry experience and a personal relationship with every customer.',
  },
  {
    icon: Award,
    title: 'Rated 4.6★ on Google',
    text: 'More than 160 verified reviews from families who furnished their homes with us across Ludhiana.',
  },
];

const gallery = [
  images.workshop,
  images.livingRoom,
  images.craftsman,
  images.bedroom,
  images.dining,
  images.texture,
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'About', url: '/about' },
        ]}
      />

      <PageHero
        eyebrow="Our Story"
        title="Crafting elegant homes in Ludhiana since 2009"
        intro="What began as a small carpentry workshop is today one of the most trusted luxury furniture destinations in the city."
        image={images.workshop}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
      />

      {/* Brand Story */}
      <section className="bg-cream py-24 sm:py-32">
        <div className="container-luxe grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                <Image
                  src={images.craftsman}
                  alt="A craftsman shaping premium wooden furniture at the Fine & Shine workshop"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-2 rounded-2xl bg-ink p-6 text-cream shadow-luxe sm:-right-6">
                <p className="font-display text-4xl text-gold">
                  <Counter value="15+" />
                </p>
                <p className="mt-1 text-xs uppercase tracking-wide text-beige/70">
                  Years of Craftsmanship
                </p>
              </div>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              align="left"
              eyebrow="The Brand Story"
              title="Furniture built to be lived in, and loved"
            />
            <div className="mt-6 space-y-4 text-[0.97rem] leading-relaxed text-walnut/85">
              <Reveal delay={0.1}>
                <p>
                  Fine &amp; Shine Furnishers was born from a simple conviction — that
                  furniture should be honest. Honest in its materials, honest in its
                  craftsmanship, and honest in its price. In 2009, with a single workshop
                  and a handful of dedicated carpenters, we began building pieces meant to
                  outlast trends.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <p>
                  Over fifteen years, that workshop has grown into a luxury showroom on
                  Model Town Road, Ludhiana — but our philosophy has never changed. Every
                  sofa, bed and dining table that leaves our showroom carries the same
                  care it did on day one.
                </p>
              </Reveal>
              <Reveal delay={0.26}>
                <p>
                  Today, more than twelve thousand families across Ludhiana have made
                  Fine &amp; Shine a part of their homes. We consider that not a
                  statistic, but a responsibility.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.34}>
              <Link href="/collections" className="btn-primary mt-8">
                Explore Our Collections
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Founder Vision */}
      <section className="grain bg-ink py-24 sm:py-32">
        <div className="container-luxe grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-square overflow-hidden rounded-2xl">
              <Image
                src={images.founder}
                alt="Founder of Fine & Shine Furnishers in the Ludhiana showroom"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <SectionHeading
              light
              align="left"
              eyebrow="Founder's Vision"
              title="“A home should feel as good as it looks.”"
            />
            <div className="mt-6 space-y-4 text-[0.97rem] leading-relaxed text-beige/70">
              <Reveal delay={0.1}>
                <p>
                  Our founder grew up surrounded by the smell of fresh-cut wood and the
                  rhythm of hand tools. That early apprenticeship shaped a lifelong belief
                  — that great furniture is not manufactured, it is crafted.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <p>
                  The vision for Fine &amp; Shine was never to be the biggest furniture
                  store in Ludhiana, but the most trusted. To offer the design language of
                  international luxury brands, built with materials our customers can rely
                  on, at a price that respects their hard work.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.26}>
              <p className="mt-8 font-display text-xl italic text-gold">
                — The Fine &amp; Shine Family
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Manufacturing Process */}
      <section className="bg-cream py-24 sm:py-32">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Workshop & Craftsmanship"
            title="From raw timber to a finished masterpiece"
            intro="Every piece of Fine & Shine furniture passes through four meticulous stages — a process refined over fifteen years."
          />
          <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={(i % 4) * 0.1} as="article">
                <div className="group relative h-full overflow-hidden rounded-2xl border border-walnut/12 bg-beige/30 p-7 transition-all duration-500 ease-luxe hover:-translate-y-1.5 hover:shadow-card">
                  <span className="font-display text-5xl text-walnut/15 transition-colors group-hover:text-gold/30">
                    {p.step}
                  </span>
                  <span className="mt-3 inline-flex rounded-xl bg-ink p-3 text-gold">
                    <p.icon size={20} strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-4 font-display text-xl text-ink">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-walnut/75">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="grain bg-walnut py-24 text-cream sm:py-32">
        <div className="container-luxe">
          <SectionHeading
            light
            eyebrow="Our Journey"
            title="Fifteen years, one philosophy"
            intro="A look back at the milestones that shaped Fine & Shine Furnishers."
          />
          <div className="mt-16">
            <div className="relative">
              <div className="absolute left-0 top-6 hidden h-px w-full bg-cream/15 lg:block" />
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-6">
                {timeline.map((t, i) => (
                  <Reveal key={t.year} delay={i * 0.12}>
                    <div className="relative">
                      <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold bg-walnut font-display text-sm text-gold">
                        {i + 1}
                      </span>
                      <p className="mt-5 font-display text-2xl text-gold">{t.year}</p>
                      <h3 className="mt-1 font-display text-lg text-cream">{t.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-beige/65">{t.text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="bg-cream py-20">
        <div className="container-luxe grid grid-cols-2 gap-8 lg:grid-cols-4">
          {achievements.map((a, i) => (
            <Reveal key={a.label} delay={(i % 4) * 0.1}>
              <div className="text-center">
                <p className="font-display text-4xl text-ink sm:text-5xl">
                  <Counter value={a.value} />
                </p>
                <p className="mt-2 text-xs uppercase tracking-wide2 text-walnut/70">
                  {a.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why customers trust us + Mission */}
      <section className="bg-beige/40 py-24 sm:py-32">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Why Customers Trust Us"
            title="Built on relationships, not transactions"
          />
          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
            {trustPoints.map((t, i) => (
              <Reveal key={t.title} delay={(i % 3) * 0.1} as="article">
                <div className="h-full rounded-2xl border border-walnut/12 bg-cream p-7">
                  <span className="inline-flex rounded-xl bg-gold/15 p-3 text-gold-dark">
                    <t.icon size={22} strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-5 font-display text-xl text-ink">{t.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-walnut/75">{t.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2} className="mt-8">
            <div className="flex flex-col items-start gap-6 rounded-2xl bg-ink p-8 text-cream sm:flex-row sm:items-center sm:p-10">
              <span className="inline-flex shrink-0 rounded-xl bg-gold p-3.5 text-ink">
                <Target size={24} />
              </span>
              <div>
                <h3 className="font-display text-2xl text-cream">Our Mission</h3>
                <p className="mt-2 max-w-3xl text-[0.97rem] leading-relaxed text-beige/70">
                  To make luxury furniture accessible to every home in Ludhiana — by
                  combining timeless design, genuine materials and honest craftsmanship,
                  so that the spaces our customers live in feel as elegant as they are
                  comfortable.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Premium Gallery */}
      <section className="bg-cream py-24 sm:py-32">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Inside Fine & Shine"
            title="A glimpse of our world"
            intro="From our workshop floor to finished showroom displays — moments of craftsmanship and design."
          />
          <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:gap-4">
            {gallery.map((src, i) => (
              <Reveal key={i} delay={(i % 3) * 0.08}>
                <div
                  className={`group relative overflow-hidden rounded-2xl bg-ink ${
                    i % 5 === 0 ? 'row-span-2 aspect-[3/4]' : 'aspect-square'
                  }`}
                >
                  <Image
                    src={src}
                    alt={`Fine & Shine Furnishers craftsmanship and showroom gallery image ${i + 1}`}
                    fill
                    sizes="(max-width: 640px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-luxe group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/15" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Reviews />
      <CtaBanner
        headline="Let's build your dream home together"
        subtext="Visit our Ludhiana showroom or speak with our design team to begin your furniture journey with Fine & Shine."
      />
    </>
  );
}
