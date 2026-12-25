'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Wifi,
} from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1] as const;

const TAG_FORMATS = [
  {
    badge: 'Launch first',
    badgeClass: 'bg-sage/25 text-sage border-sage/35',
    title: 'Smart Hang Tags',
    summary: 'Attached at the collar. Affordable, removable, fast to source and test.',
    image: '/photos/collar-tag.jpg',
    alt: 'Real photograph of a clothing hang tag on textured garment fabric',
  },
  {
    badge: 'Develop next',
    badgeClass: 'bg-bronze/20 text-bronze border-bronze/35',
    title: 'Smart Sewn Collar Labels',
    summary: 'Stitched inside the neckline. Permanent integration for flagship garments.',
    image: '/photos/black-tees.jpg',
    alt: 'Real photograph of minimalist black cotton t-shirts hanging in a row',
  },
] as const;

const STEPS = [
  {
    num: '01',
    label: 'Attach at the Collar',
    title: 'Encode once. Attach to any garment.',
    caption: 'Generate a unique hashed NFC URL and write it to your hang tag or collar label.',
    image: '/photos/collar-tag.jpg',
    alt: 'Real photograph of a garment tag with care details on fabric',
    pill: 'NTAG215 · 256-BIT HASHED TOKEN',
  },
  {
    num: '02',
    label: 'Customer Taps Phone',
    title: 'One tap. Zero app download.',
    caption: 'Modern iPhones and Android devices read the collar tag natively in the browser.',
    image: '/photos/phone-tap.jpg',
    alt: 'Real photograph of a hand tapping a smartphone for contactless NFC verification',
    pill: 'NATIVE IOS & ANDROID NFC',
  },
  {
    num: '03',
    label: 'Verified Page & Brand Links',
    title: 'Registry status, care guide, and Linktree.',
    caption: 'Every garment opens your branded identity page with live scan analytics.',
    image: '/photos/boutique.jpg',
    alt: 'Real photograph of a minimalist modern fashion apparel boutique interior',
    pill: 'INSTANT MOBILE PASSPORT',
  },
] as const;

export default function VisualThreeStepFlow() {
  return (
    <section id="how-it-works" className="bg-[#090B0A] text-ivory">
      <div className="mx-auto max-w-6xl space-y-20 px-5 py-16 sm:px-8 sm:py-24">
        {/* Two Collar Installation Formats (Matching Product Roadmap) */}
        <div>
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
                initial={{ opacity: 0, y: 36, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, delay: idx * 0.14, ease: EASE }}
                whileHover={{ y: -4 }}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-[#121614]"
              >
                <div className="relative h-64 overflow-hidden sm:h-72">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.alt}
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

        {/* 3-Step Full-Bleed Real Photography Flow with Framer Motion Reveals */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-bronze">
              How It Works
            </p>
            <h2 className="font-editorial mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              From collar tag to live product page.
            </h2>
          </motion.div>

          <div className="mt-8 space-y-6">
            {STEPS.map((step, idx) => (
              <motion.article
                key={step.num}
                initial={{ opacity: 0, y: 48, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: EASE }}
                className="group relative flex min-h-[420px] items-end overflow-hidden rounded-3xl border border-white/10 sm:min-h-[500px]"
              >
                {/* Real Unsplash Photograph with smooth scroll-reveal scale */}
                <motion.img
                  src={step.image}
                  alt={step.alt}
                  initial={{ scale: 1.1 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 1.4, ease: EASE }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15" />

                {/* Step 02 animated NFC ripple rings */}
                {idx === 1 && (
                  <div className="pointer-events-none absolute right-6 top-6 flex h-18 w-18 items-center justify-center sm:right-10 sm:top-10 sm:h-22 sm:w-22">
                    <motion.span
                      animate={{ scale: [0.8, 2.3], opacity: [0.8, 0] }}
                      transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        ease: 'easeOut',
                      }}
                      className="absolute inset-0 rounded-full border border-bronze"
                    />
                    <motion.span
                      animate={{ scale: [0.8, 2.3], opacity: [0.7, 0] }}
                      transition={{
                        duration: 2.2,
                        delay: 0.7,
                        repeat: Infinity,
                        ease: 'easeOut',
                      }}
                      className="absolute inset-0 rounded-full border border-sage/75"
                    />
                    <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-bronze/25 text-bronze backdrop-blur-md ring-1 ring-bronze/50">
                      <Wifi className="h-5 w-5 rotate-90" />
                    </span>
                  </div>
                )}

                <div className="relative z-10 grid w-full grid-cols-1 items-end gap-6 p-6 sm:p-10 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.6, delay: 0.12, ease: EASE }}
                      className="inline-flex items-center gap-2.5"
                    >
                      <span className="rounded-full bg-bronze px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-obsidian">
                        {step.num}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ivory/80">
                        {step.label}
                      </span>
                    </motion.div>

                    <motion.h3
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.7, delay: 0.22, ease: EASE }}
                      className="font-editorial mt-3 text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl"
                    >
                      {step.title}
                    </motion.h3>

                    <motion.p
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.7, delay: 0.32, ease: EASE }}
                      className="mt-2 max-w-lg text-sm text-ivory/75"
                    >
                      {step.caption}
                    </motion.p>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, delay: 0.38, ease: EASE }}
                    className="flex lg:col-span-5 lg:justify-end"
                  >
                    {idx === 2 ? (
                      <div className="w-full max-w-xs space-y-2 rounded-2xl border border-white/15 bg-black/75 p-4 backdrop-blur-xl">
                        <div className="flex items-center gap-2 text-xs font-semibold text-sage">
                          <CheckCircle2 className="h-4 w-4" />
                          Registered in product database
                        </div>
                        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white">
                          <span>Brand Linktree / Store</span>
                          <ExternalLink className="h-3.5 w-3.5 text-bronze" />
                        </div>
                        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-ivory/80">
                          <span>Material &amp; Care Guide</span>
                          <span className="font-mono text-[10px] text-bronze">
                            AT-001
                          </span>
                        </div>
                      </div>
                    ) : (
                      <span className="rounded-full border border-white/15 bg-black/60 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] text-ivory/80 backdrop-blur-md">
                        {step.pill}
                      </span>
                    )}
                  </motion.div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
