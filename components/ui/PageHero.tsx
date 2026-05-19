import Image from 'next/image';
import Breadcrumbs, { type Crumb } from './Breadcrumbs';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  crumbs: Crumb[];
}

/** Compact cinematic header used on About / Collections / Contact pages. */
export default function PageHero({ eyebrow, title, intro, image, crumbs }: PageHeroProps) {
  return (
    <section className="relative flex min-h-[62vh] items-end overflow-hidden bg-ink pb-14 pt-36">
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/65 to-ink/30" />

      <div className="container-luxe relative">
        <Breadcrumbs items={crumbs} />
        <span className="eyebrow mt-6 !text-gold">{eyebrow}</span>
        <h1 className="heading mt-4 max-w-3xl text-balance text-4xl text-cream sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-beige/75">{intro}</p>
      </div>
    </section>
  );
}
