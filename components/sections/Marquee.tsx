const items = [
  'Solid Sheesham Wood',
  'Custom-Made Furniture',
  'White-Glove Delivery',
  'Italian Fabrics',
  'Designer Collections',
  '15+ Years of Craftsmanship',
  'Showroom-Direct Pricing',
];

/** Infinite marquee ribbon — adds motion + reinforces brand promises. */
export default function Marquee() {
  return (
    <div className="grain border-y border-walnut/10 bg-ink py-5">
      <div className="flex overflow-hidden">
        <div className="flex shrink-0 animate-marquee items-center">
          {[...items, ...items].map((item, i) => (
            <span key={i} className="flex items-center">
              <span className="whitespace-nowrap px-8 font-display text-lg italic text-beige/70">
                {item}
              </span>
              <span className="text-gold">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
