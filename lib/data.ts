import {
  Sofa,
  BedDouble,
  Utensils,
  Armchair,
  DoorClosed,
  Briefcase,
  Hammer,
  Tv,
  Layers,
  type LucideIcon,
} from 'lucide-react';

/* ----------------------------- IMAGE LIBRARY ----------------------------- */
/* Curated Unsplash interior / furniture photography (editorial quality). */
const img = (id: string, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  heroLiving: img('1618220179428-22790b461013', 2000),
  livingRoom: img('1567016432779-094069958ea5'),
  bedroom: img('1505693416388-ac5ce068fe85'),
  dining: img('1617806118233-18e1de247200'),
  office: img('1524758631624-e2822e304c36'),
  workshop: img('1611021061285-1c4f33b6e3c6'),
  craftsman: img('1604762524889-3e2fcc145683'),
  founder: img('1556157382-97eda2d62296'),
  texture: img('1604147706283-d7119b5b822c'),
};

/* ------------------------------ CATEGORIES ------------------------------- */
export interface Category {
  slug: string;
  name: string;
  icon: LucideIcon;
  blurb: string;
  image: string;
}

export const categories: Category[] = [
  {
    slug: 'sofas',
    name: 'Luxury Sofas',
    icon: Sofa,
    blurb: 'Plush, hand-tailored seating that anchors every living room.',
    image: img('1493663284031-b7e3aefcae8e'),
  },
  {
    slug: 'beds',
    name: 'Designer Beds',
    icon: BedDouble,
    blurb: 'Statement headboards and solid-wood frames built for restful nights.',
    image: img('1505693416388-ac5ce068fe85'),
  },
  {
    slug: 'dining',
    name: 'Dining Sets',
    icon: Utensils,
    blurb: 'Sculptural tables where families gather and memories are made.',
    image: img('1617806118233-18e1de247200'),
  },
  {
    slug: 'recliners',
    name: 'Recliners',
    icon: Armchair,
    blurb: 'Engineered comfort with premium leather and motorised ease.',
    image: img('1586023492125-27b2c045efd7'),
  },
  {
    slug: 'wardrobes',
    name: 'Wardrobes',
    icon: DoorClosed,
    blurb: 'Bespoke storage with soft-close precision and elegant finishes.',
    image: img('1558997519-83ea9252edf8'),
  },
  {
    slug: 'tv-units',
    name: 'TV Units',
    icon: Tv,
    blurb: 'Streamlined media consoles that frame your living space.',
    image: img('1615873968403-89e068629265'),
  },
  {
    slug: 'office',
    name: 'Office Furniture',
    icon: Briefcase,
    blurb: 'Refined desks and chairs that elevate the way you work.',
    image: img('1524758631624-e2822e304c36'),
  },
  {
    slug: 'mattresses',
    name: 'Mattresses',
    icon: Layers,
    blurb: 'Orthopaedic and memory-foam comfort, tailored to your sleep.',
    image: img('1631049307264-da0ec9d70304'),
  },
  {
    slug: 'custom',
    name: 'Custom Furniture',
    icon: Hammer,
    blurb: 'Designed around your home, your dimensions, your imagination.',
    image: img('1616486338812-3dadae4b4ace'),
  },
];

/* -------------------------------- PRODUCTS ------------------------------- */
export interface Product {
  id: string;
  name: string;
  category: string;
  categoryName: string;
  description: string;
  material: string;
  colors: string[];
  customizable: boolean;
  image: string;
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: 'milano-3-seater',
    name: 'Milano 3-Seater Sofa',
    category: 'sofas',
    categoryName: 'Luxury Sofas',
    description:
      'A deep-seated lounger upholstered in premium boucle with a solid sheesham frame.',
    material: 'Solid Sheesham Wood · Italian Boucle',
    colors: ['Warm Beige', 'Walnut', 'Charcoal'],
    customizable: true,
    image: img('1493663284031-b7e3aefcae8e'),
    featured: true,
  },
  {
    id: 'aurelia-l-sofa',
    name: 'Aurelia L-Shape Sofa',
    category: 'sofas',
    categoryName: 'Luxury Sofas',
    description:
      'An expansive modular L-shape designed for grand living rooms and family evenings.',
    material: 'Engineered Hardwood · Performance Velvet',
    colors: ['Olive', 'Ivory', 'Slate'],
    customizable: true,
    image: img('1540574163026-643ea20ade25'),
    featured: true,
  },
  {
    id: 'regent-king-bed',
    name: 'Regent Upholstered King Bed',
    category: 'beds',
    categoryName: 'Designer Beds',
    description:
      'A sculpted wing headboard with hydraulic storage and a hand-finished teak base.',
    material: 'Solid Teak · Tufted Linen',
    colors: ['Sand', 'Walnut', 'Midnight'],
    customizable: true,
    image: img('1505693416388-ac5ce068fe85'),
    featured: true,
  },
  {
    id: 'savoy-dining-6',
    name: 'Savoy 6-Seater Dining Set',
    category: 'dining',
    categoryName: 'Dining Sets',
    description:
      'A live-edge acacia table paired with cushioned chairs for elegant gatherings.',
    material: 'Acacia Wood · Brushed Brass',
    colors: ['Natural Acacia', 'Espresso'],
    customizable: true,
    image: img('1617806118233-18e1de247200'),
    featured: true,
  },
  {
    id: 'luna-recliner',
    name: 'Luna Motorised Recliner',
    category: 'recliners',
    categoryName: 'Recliners',
    description:
      'Whisper-quiet motorised recline with full-grain leather and lumbar support.',
    material: 'Full-Grain Leather · Steel Frame',
    colors: ['Cognac', 'Black', 'Taupe'],
    customizable: false,
    image: img('1586023492125-27b2c045efd7'),
    featured: true,
  },
  {
    id: 'horizon-tv-unit',
    name: 'Horizon Floating TV Unit',
    category: 'tv-units',
    categoryName: 'TV Units',
    description:
      'A wall-mounted console with fluted doors and integrated cable management.',
    material: 'Veneered MDF · Sheesham Accents',
    colors: ['Walnut', 'Matte White'],
    customizable: true,
    image: img('1615873968403-89e068629265'),
  },
  {
    id: 'atelier-wardrobe',
    name: 'Atelier 4-Door Wardrobe',
    category: 'wardrobes',
    categoryName: 'Wardrobes',
    description:
      'A bespoke wardrobe with soft-close hinges, mirror panels and modular interiors.',
    material: 'Engineered Wood · Laminate Finish',
    colors: ['Beige', 'Walnut', 'Graphite'],
    customizable: true,
    image: img('1558997519-83ea9252edf8'),
  },
  {
    id: 'executive-desk',
    name: 'Executive Office Desk',
    category: 'office',
    categoryName: 'Office Furniture',
    description:
      'A commanding work desk with cable routing, drawers and a leather inlay top.',
    material: 'Solid Oak · Leather Inlay',
    colors: ['Oak', 'Dark Walnut'],
    customizable: true,
    image: img('1524758631624-e2822e304c36'),
  },
  {
    id: 'cloud-mattress',
    name: 'Cloud Orthopaedic Mattress',
    category: 'mattresses',
    categoryName: 'Mattresses',
    description:
      'A 7-zone orthopaedic mattress with memory foam and a breathable knit cover.',
    material: 'Memory Foam · Pocket Springs',
    colors: ['Ivory'],
    customizable: false,
    image: img('1631049307264-da0ec9d70304'),
  },
  {
    id: 'bespoke-bookshelf',
    name: 'Bespoke Wall Bookshelf',
    category: 'custom',
    categoryName: 'Custom Furniture',
    description:
      'A made-to-measure shelving system designed around your wall and your books.',
    material: 'Solid Sheesham · Custom Finish',
    colors: ['Any Finish'],
    customizable: true,
    image: img('1616486338812-3dadae4b4ace'),
  },
  {
    id: 'verona-coffee-table',
    name: 'Verona Marble Coffee Table',
    category: 'sofas',
    categoryName: 'Living Room',
    description:
      'An Italian-marble top resting on a sculpted walnut base — a quiet centrepiece.',
    material: 'Italian Marble · Walnut',
    colors: ['White Marble', 'Green Marble'],
    customizable: true,
    image: img('1532372320572-cda25653a26d'),
  },
  {
    id: 'noor-accent-chair',
    name: 'Noor Accent Chair',
    category: 'recliners',
    categoryName: 'Accent Seating',
    description:
      'A curved-back accent chair in plush velvet — luxury in a single seat.',
    material: 'Hardwood · Cotton Velvet',
    colors: ['Mustard', 'Emerald', 'Blush'],
    customizable: true,
    image: img('1567538096630-e0c55bd6374c'),
  },
];

export const featuredProducts = products.filter((p) => p.featured);

/* --------------------------- WHY CHOOSE US ------------------------------- */
import {
  Gem,
  Sparkles,
  Ruler,
  Wallet,
  HeartHandshake,
  Truck,
} from 'lucide-react';

export const whyChooseUs: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Gem,
    title: 'Premium Material',
    text: 'Solid sheesham, teak, acacia and full-grain leather — sourced and finished to last generations.',
  },
  {
    icon: Sparkles,
    title: 'Modern Designs',
    text: 'Editorial, contemporary silhouettes curated by designers who understand Indian homes.',
  },
  {
    icon: Ruler,
    title: 'Custom-Made Furniture',
    text: 'Every piece can be tailored to your dimensions, finish and fabric — built around you.',
  },
  {
    icon: Wallet,
    title: 'Affordable Luxury',
    text: 'Showroom-direct pricing means genuine craftsmanship without the inflated showroom mark-up.',
  },
  {
    icon: HeartHandshake,
    title: 'Trusted by Families',
    text: 'Rated 4.6★ by 160+ families across Ludhiana who furnished their homes with us.',
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    text: 'Prompt delivery and white-glove installation across Ludhiana and nearby districts.',
  },
];

/* ------------------------------- REVIEWS --------------------------------- */
export interface Review {
  name: string;
  location: string;
  rating: number;
  text: string;
}

export const reviews: Review[] = [
  {
    name: 'Harpreet Kaur',
    location: 'Sarabha Nagar, Ludhiana',
    rating: 5,
    text: 'We furnished our entire living room with Fine & Shine. The sofa quality is exceptional and the team customised everything to our space. Truly a premium experience.',
  },
  {
    name: 'Rohit Mehta',
    location: 'Model Town, Ludhiana',
    rating: 5,
    text: 'The most elegant furniture showroom in Ludhiana. Their dining set is a showstopper and the finish is far better than the big online brands.',
  },
  {
    name: 'Simran Anand',
    location: 'Civil Lines, Ludhiana',
    rating: 5,
    text: 'Booked a showroom visit and ended up ordering a custom wardrobe. Honest pricing, beautiful designs and on-time delivery. Highly recommended.',
  },
  {
    name: 'Amandeep Singh',
    location: 'BRS Nagar, Ludhiana',
    rating: 4,
    text: 'Great craftsmanship on our king bed. The walnut finish looks luxurious and the storage is very practical. The staff guided us patiently.',
  },
  {
    name: 'Neha Gupta',
    location: 'Dugri, Ludhiana',
    rating: 5,
    text: 'I compared Pepperfry and WoodenStreet before visiting. Fine & Shine gave better wood, better service and a far more personal touch.',
  },
  {
    name: 'Vikram Sethi',
    location: 'Pakhowal Road, Ludhiana',
    rating: 5,
    text: 'Recliners are genuinely premium — full-grain leather, smooth motor. Delivery was quick and installation spotless. Worth every rupee.',
  },
];

/* --------------------------------- FAQ ----------------------------------- */
export interface Faq {
  q: string;
  a: string;
}

export const faqs: Faq[] = [
  {
    q: 'Where is the Fine & Shine Furnishers showroom located in Ludhiana?',
    a: 'Our luxury furniture showroom is on Model Town Road, near State Bank of India and Darpan Studio, Bharat Nagar, Sita Nagar, Ludhiana, Punjab 141001. Free parking is available and our team is happy to give you a guided showroom tour.',
  },
  {
    q: 'Do you make custom furniture to my size and design?',
    a: 'Yes. Custom furniture is one of our specialities. Share your room dimensions, preferred wood, finish and fabric, and our designers will craft a piece built precisely for your home — from beds and wardrobes to dining sets and bookshelves.',
  },
  {
    q: 'Which types of furniture do you sell?',
    a: 'We offer luxury sofas, designer beds, dining sets, recliners, TV units, wardrobes, office furniture, mattresses and fully custom furniture — everything you need to furnish a premium home under one roof.',
  },
  {
    q: 'Do you deliver furniture across Ludhiana?',
    a: 'Yes, we provide fast delivery and white-glove installation across Ludhiana and nearby areas including Khanna, Jagraon, Doraha and Samrala. Delivery timelines are confirmed at the time of order.',
  },
  {
    q: 'What materials and wood do you use?',
    a: 'We use premium materials such as solid sheesham, teak and acacia wood, engineered hardwood, Italian marble and full-grain leather. Every piece is finished by skilled craftsmen for long-lasting durability.',
  },
  {
    q: 'How can I get a price quote or book a showroom visit?',
    a: 'You can chat with us on WhatsApp, call +91 98728 68889, or use the enquiry form on our Contact page. Share your requirement and we will send a personalised quote and schedule your showroom visit.',
  },
];

/* ------------------------------ TIMELINE --------------------------------- */
export const timeline: { year: string; title: string; text: string }[] = [
  {
    year: '2009',
    title: 'A Small Workshop',
    text: 'Fine & Shine began as a modest carpentry workshop in Ludhiana with a single belief — furniture should be built to last.',
  },
  {
    year: '2014',
    title: 'The First Showroom',
    text: 'Growing demand led us to open our first dedicated furniture showroom, showcasing curated collections to local families.',
  },
  {
    year: '2019',
    title: 'Custom Furniture Studio',
    text: 'We launched a bespoke design studio, letting customers co-create furniture tailored to their exact homes.',
  },
  {
    year: '2024',
    title: 'A Luxury Destination',
    text: 'Today, our Model Town Road showroom is one of the most trusted luxury furniture destinations in Ludhiana.',
  },
];

/* ----------------------------- ACHIEVEMENTS ------------------------------ */
export const achievements: { value: string; label: string }[] = [
  { value: '15+', label: 'Years of Craftsmanship' },
  { value: '12,000+', label: 'Homes Furnished' },
  { value: '4.6★', label: 'Google Rating' },
  { value: '160+', label: 'Verified Reviews' },
];

/* --------------------------- ROOM INSPIRATION ---------------------------- */
export const rooms: { name: string; image: string; tag: string }[] = [
  { name: 'The Living Room', image: images.livingRoom, tag: 'Sofas · Coffee Tables · TV Units' },
  { name: 'The Bedroom', image: images.bedroom, tag: 'Beds · Wardrobes · Mattresses' },
  { name: 'The Dining Area', image: images.dining, tag: 'Dining Sets · Crockery Units' },
  { name: 'The Home Office', image: images.office, tag: 'Desks · Chairs · Storage' },
];

/* ------------------------- INSTAGRAM SHOWCASE ---------------------------- */
export const instagramPosts: string[] = [
  images.livingRoom,
  images.bedroom,
  images.dining,
  images.office,
  products[1].image,
  products[10].image,
];
