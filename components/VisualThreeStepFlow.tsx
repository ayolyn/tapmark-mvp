'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1] as const;

const TAG_FORMATS = [
  {
    badge: 'Launch first',
    badgeClass: 'bg-sage/25 text-sage border-sage/35',
    title: 'Smart Hang Tags',
    summary:
      'Suspended from the collar. Affordable, removable, fast to source and test.',
    image: '/photos/collar-tag.jpg',
    alt: 'Real photograph of a clothing hang tag on textured garment fabric',
  },
  {
    badge: 'Develop next',
    badgeClass: 'bg-bronze/20 text-bronze border-bronze/35',
    title: 'Smart Sewn Collar Labels',
    summary:
      'Stitched directly inside the neckline. Permanent integration for flagship garments.',
    image: '/photos/black-tees.jpg',
    alt: 'Real photograph of minimalist black cotton t-shirts hanging in a row',
  },
] as const;

export default function VisualThreeStepFlow() {
  return (
    <section
      id="how-it-works"
      className="border-t border-white/10 bg-[#090B0A] py-20 text-ivory sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end"
        >
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-bronze">
              Collar Tag Formats
            </p>
            <h2 className="font-editorial mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              Two ways to tag the collar.
            </h2>
          </div>
          <Link
            href="/demo"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-ivory/65 transition hover:text-bronze"
          >
            Try live tap demo
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {TAG_FORMATS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: idx * 0.14, ease: EASE }}
              whileHover={{ y: -5 }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-[#121614]"
            >
              <div className="relative h-72 overflow-hidden sm:h-80">
                <motion.img
                  src={item.image}
                  alt={item.alt}
                  initial={{ scale: 1.08 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 1.2, ease: EASE }}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121614] via-black/20 to-transparent" />
                <span
                  className={`absolute left-5 top-5 rounded-full border px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider backdrop-blur-md ${item.badgeClass}`}
                >
                  {item.badge}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-editorial text-xl font-extrabold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-ivory/70">{item.summary}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
