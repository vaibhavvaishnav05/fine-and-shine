import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export interface Crumb {
  label: string;
  href?: string;
}

/** Accessible breadcrumb trail (visual; schema is injected separately per page). */
export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-beige/60">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {item.href ? (
              <Link href={item.href} className="transition-colors hover:text-gold">
                {item.label}
              </Link>
            ) : (
              <span className="text-gold">{item.label}</span>
            )}
            {i < items.length - 1 && <ChevronRight size={12} className="text-beige/35" />}
          </li>
        ))}
      </ol>
    </nav>
  );
}
