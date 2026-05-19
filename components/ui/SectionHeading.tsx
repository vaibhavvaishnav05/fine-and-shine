import { cn } from '@/lib/utils';
import Reveal from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: 'left' | 'center';
  className?: string;
  /** Render the title in white for dark sections. */
  light?: boolean;
}

/** Consistent eyebrow + display title + intro block reused on every section. */
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'center',
  className,
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      <Reveal>
        <span
          className={cn(
            'eyebrow',
            align === 'center' && 'justify-center',
            light && 'text-beige',
          )}
        >
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          className={cn(
            'heading mt-5 text-3xl sm:text-4xl lg:text-[2.85rem]',
            light ? 'text-cream' : 'text-ink',
          )}
        >
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.16}>
          <p
            className={cn(
              'mt-5 text-[0.97rem] leading-relaxed',
              light ? 'text-beige/75' : 'text-walnut/85',
            )}
          >
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  );
}
