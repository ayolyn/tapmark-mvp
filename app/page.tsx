import Link from 'next/link';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Radio,
  ShieldAlert,
} from 'lucide-react';
import { BRAND } from '@/lib/brand';
import SiteHeader from '@/components/SiteHeader';
import AsteroidBeltPlanet from '@/components/ui/asteroid-belt-planet';
import ScrollStoryFiveScenes from '@/components/ScrollStoryFiveScenes';

const pricingPlans = [
  {
    name: 'Pilot',
    price: '₦0',
    period: '/mo',
    points: ['Up to 25 NFC tags', 'Mobile tap pages + Linktree', 'Live scan logs'],
    featured: false,
  },
  {
    name: 'Growth',
    price: '₦15,000',
    period: '/mo',
    points: ['Up to 500 NFC tags', 'Unlimited drops & photos', 'Revoke, flag & audit trail'],
    featured: true,
  },
  {
    name: 'Atelier',
    price: '₦45,000',
    period: '/mo',
    points: ['Unlimited tags & teams', 'NTAG424 DNA onboarding', 'Priority support'],
    featured: false,
  },
];

export default function HomePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BRAND.name,
    description: BRAND.description,
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  };

  return (
    <div className="min-h-screen bg-black text-ivory">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <SiteHeader dark />

      {/* 1. 21st.dev-Style Interactive 3D WebGL Stipple Hero — Zero Text Bloat */}
      <AsteroidBeltPlanet
        height="min(94svh, 880px)"
        params={{
          ink: '#f2f0ea',
          background: '#000000',
          center: [0.66, 0.46],
          size: 0.94,
          stipple: 'dither',
          levels: 4,
          rocks: 4800,
          dust: 0.85,
          seed: 7,
        }}
      >
        <div className="pointer-events-none flex h-full w-full flex-col justify-between p-5 sm:p-10 lg:p-14">
          {/* Top-left tiny edition sticker */}
          <div className="flex items-center justify-between">
            <span
              data-shatter
              className="w-fit rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.26em] text-bronze backdrop-blur-sm"
            >
              TAPMARK · 01/50 · LAGOS
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-ivory/45 sm:inline">
              Drag belt · Throw a rock at the title
            </span>
          </div>

          {/* Bottom-left ultra-minimal editorial typography + CTAs */}
          <div className="max-w-xl">
            <p
              data-shatter
              className="w-fit font-mono text-[11px] uppercase tracking-[0.3em] text-ivory/55"
            >
              NFC GARMENT IDENTITY
            </p>
            <h1
              data-shatter
              className="font-editorial mt-3 w-fit max-w-[13ch] text-4xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]"
            >
              Tap am.
              <span className="block text-bronze">This one get story.</span>
            </h1>

            <div className="pointer-events-auto mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-full bg-bronze px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-obsidian transition hover:bg-bronze/90"
              >
                Start free
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/demo"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/55 px-5 py-3 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/10"
              >
                Try tap page
              </Link>
              <a
                href="#story"
                className="inline-flex items-center gap-1.5 px-2 py-2 font-mono text-[11px] uppercase tracking-wider text-ivory/60 transition hover:text-white"
              >
                01/50 Story
                <ArrowDown className="h-3.5 w-3.5 text-bronze" />
              </a>
            </div>
          </div>
        </div>
      </AsteroidBeltPlanet>

      {/* 2. Five Full-Bleed Visual-First Editorial Slides (01 Made → 05 Remembered) */}
      <ScrollStoryFiveScenes />

      {/* 3. Compact Clear-English Pricing + Honest Hardware Strip */}
      <section id="pricing" className="border-t border-white/10 bg-obsidian py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-bronze">
                Pricing
              </p>
              <h2 className="font-editorial mt-2 text-2xl font-extrabold text-white sm:text-4xl">
                Start free. Scale per drop.
              </h2>
            </div>
            <Link
              href="/resources/ntag215-vs-ntag424-dna"
              className="inline-flex items-center gap-1 font-mono text-xs text-ivory/70 hover:text-bronze"
            >
              NTAG215 vs NTAG424 DNA
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col justify-between rounded-2xl border p-6 ${
                  plan.featured
                    ? 'border-bronze/60 bg-obsidian-soft'
                    : 'border-white/10 bg-black/40'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-base font-bold text-white">
                      {plan.name}
                    </span>
                    <span className="font-editorial text-2xl font-extrabold text-bronze">
                      {plan.price}
                      <span className="font-mono text-xs font-normal text-ivory/50">
                        {plan.period}
                      </span>
                    </span>
                  </div>
                  <ul className="mt-5 space-y-2 text-xs text-ivory/75">
                    {plan.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0 text-bronze" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/dashboard"
                  className={`mt-6 flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition ${
                    plan.featured
                      ? 'bg-bronze text-obsidian hover:bg-bronze/90'
                      : 'border border-white/15 bg-white/5 text-white hover:bg-white/10'
                  }`}
                >
                  Open workspace
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>

          {/* Clear English Honest Hardware Disclosure */}
          <div className="mt-8 flex items-start gap-2.5 rounded-2xl border border-white/10 bg-black/50 px-4 py-3.5 text-xs leading-relaxed text-ivory/65">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
            <p>
              <strong>Honest hardware note:</strong> Demo visuals and counts use
              fictional studio EKO FORM (01/50). Standard NTAG215 tags confirm
              database registration and do not stop tag cloning on their own;
              cryptographic anti-clone checks require secure chips such as NTAG424
              DNA.
            </p>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="border-t border-white/10 bg-black py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-xs text-ivory/55 sm:flex-row sm:px-8">
          <div className="flex items-center gap-2 font-editorial font-extrabold text-white">
            <Radio className="h-4 w-4 text-bronze" />
            {BRAND.name}
            <span className="text-bronze">.</span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/demo" className="hover:text-white">
              Tap Demo
            </Link>
            <Link href="/resources" className="hover:text-white">
              Technical Guides
            </Link>
            <Link href="/dashboard" className="hover:text-white">
              Brand Workspace
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
