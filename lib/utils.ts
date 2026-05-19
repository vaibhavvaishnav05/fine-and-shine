import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Merge Tailwind class names safely. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Central business + brand configuration — single source of truth. */
export const site = {
  name: 'Fine & Shine Furnishers',
  shortName: 'Fine & Shine',
  tagline: 'Luxury Furniture Crafted For Elegant Living',
  description:
    'Fine & Shine Furnishers is a luxury furniture showroom in Ludhiana offering premium sofas, designer beds, dining tables, recliners, wardrobes and custom-made furniture.',
  url: 'https://www.fineandshinefurnishers.com',
  phoneDisplay: '+91 98728 68889',
  phoneRaw: '+919872868889',
  whatsappRaw: '919872868889',
  email: 'hello@fineandshinefurnishers.com',
  rating: 4.6,
  reviewCount: 160,
  address: {
    street: 'Model Town Road, near State Bank of India, near Darpan Studio',
    locality: 'Bharat Nagar, Sita Nagar',
    city: 'Ludhiana',
    region: 'Punjab',
    postalCode: '141001',
    country: 'IN',
  },
  geo: { lat: 30.8987, lng: 75.8573 },
  hours: [
    { day: 'Monday – Saturday', time: '10:00 AM – 8:30 PM' },
    { day: 'Sunday', time: '11:00 AM – 7:00 PM' },
  ],
  social: {
    instagram: 'https://www.instagram.com/fineandshine_furnishers/',
    google: 'https://share.google/bOlhP48kbBRC0qf3Q',
  },
  mapEmbed:
    'https://www.google.com/maps?q=Model+Town+Road+Bharat+Nagar+Ludhiana+Punjab+141001&output=embed',
  mapDirections:
    'https://www.google.com/maps/dir/?api=1&destination=Fine+%26+Shine+Furnishers+Model+Town+Road+Ludhiana',
};

/** Pre-built WhatsApp deep link with an optional contextual message. */
export function whatsappLink(message?: string) {
  const text = encodeURIComponent(
    message ??
      `Hello Fine & Shine Furnishers! I would like to know more about your luxury furniture collections.`,
  );
  return `https://wa.me/${site.whatsappRaw}?text=${text}`;
}

export const telLink = `tel:${site.phoneRaw}`;
