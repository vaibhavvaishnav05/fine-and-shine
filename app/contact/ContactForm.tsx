'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { categories } from '@/lib/data';
import { whatsappLink, telLink, site } from '@/lib/utils';

interface FormState {
  name: string;
  phone: string;
  email: string;
  interest: string;
  message: string;
}

const empty: FormState = {
  name: '',
  phone: '',
  email: '',
  interest: '',
  message: '',
};

/**
 * High-converting enquiry form. With no backend, a validated submission opens
 * a pre-filled WhatsApp chat — the fastest route to a real conversation.
 */
export default function ContactForm() {
  const [form, setForm] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [sent, setSent] = useState(false);

  const update = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = () => {
    const next: Partial<FormState> = {};
    if (!form.name.trim()) next.name = 'Please tell us your name';
    if (!form.phone.trim()) {
      next.phone = 'A phone number helps us reach you';
    } else if (!/^[0-9+\s-]{8,15}$/.test(form.phone.trim())) {
      next.phone = 'Please enter a valid phone number';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address';
    }
    if (!form.message.trim()) next.message = 'Let us know how we can help';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const lines = [
      `Hello Fine & Shine Furnishers! I'd like to make an enquiry.`,
      ``,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email.trim() ? `Email: ${form.email}` : '',
      form.interest ? `Interested in: ${form.interest}` : '',
      ``,
      `Message: ${form.message}`,
    ].filter(Boolean);
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  const resetForm = () => {
    setForm(empty);
    setErrors({});
    setSent(false);
  };

  const fieldClass = (key: keyof FormState) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-walnut/45 ${
      errors[key] ? 'border-red-400' : 'border-walnut/20 focus:border-gold'
    }`;

  return (
    <div className="rounded-3xl border border-walnut/12 bg-beige/30 p-7 sm:p-10">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center py-10 text-center"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold/20">
              <CheckCircle2 size={34} className="text-gold-dark" />
            </span>
            <h3 className="heading mt-6 text-2xl text-ink">Your enquiry is on its way</h3>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-walnut/80">
              We&apos;ve opened WhatsApp with your details ready to send. If it
              didn&apos;t open, simply call us — our team usually replies within
              a few hours during showroom hours.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href={telLink} className="btn-primary">
                <Phone size={16} /> Call {site.phoneDisplay}
              </a>
              <button onClick={resetForm} className="btn-ghost">
                Send Another Enquiry
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <span className="eyebrow">Send an Enquiry</span>
            <h2 className="heading mt-3 text-2xl text-ink sm:text-3xl">
              Tell us about your dream space
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-walnut/80">
              Share a few details and our design team will get back to you with
              ideas, pricing and a showroom appointment.
            </p>

            <div className="mt-8 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-walnut">
                    Full Name <span className="text-gold-dark">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    placeholder="Your name"
                    className={fieldClass('name')}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-500">{errors.name}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-walnut">
                    Phone Number <span className="text-gold-dark">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => update('phone', e.target.value)}
                    placeholder="+91 "
                    className={fieldClass('phone')}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-500">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-walnut">
                    Email <span className="text-walnut/45">(optional)</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    placeholder="you@example.com"
                    className={fieldClass('email')}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="interest" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-walnut">
                    I&apos;m Interested In
                  </label>
                  <select
                    id="interest"
                    value={form.interest}
                    onChange={(e) => update('interest', e.target.value)}
                    className="w-full rounded-xl border border-walnut/20 bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-gold"
                  >
                    <option value="">Select a collection</option>
                    {categories.map((c) => (
                      <option key={c.slug} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                    <option value="Full Home Furnishing">Full Home Furnishing</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-walnut">
                  Your Message <span className="text-gold-dark">*</span>
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => update('message', e.target.value)}
                  placeholder="Tell us about the furniture you're looking for, your room, budget or any questions…"
                  className={`${fieldClass('message')} resize-none`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-500">{errors.message}</p>
                )}
              </div>

              <button onClick={handleSubmit} className="btn-primary w-full !bg-ink">
                <Send size={16} /> Send Enquiry
              </button>

              <p className="text-center text-xs text-walnut/60">
                Prefer to chat directly?{' '}
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-gold-dark hover:underline"
                >
                  <MessageCircle size={12} /> Message us on WhatsApp
                </a>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
