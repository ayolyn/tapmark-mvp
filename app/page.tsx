import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, Radio, ShieldAlert } from 'lucide-react';
import { BRAND } from '@/lib/brand';
import SiteHeader from '@/components/SiteHeader';
import ScrollCinemaStage from '@/components/ScrollCinemaStage';
import VisualThreeStepFlow from '@/components/VisualThreeStepFlow';

const pricingPlans = [
  {
    name: 'Pilot',
    price: '₦0',
    period: '/mo',
    points: [
      'Up to 25 NFC tags',
      'Mobile verification pages & Linktree',
      'Live scan logs & issue reporting',
    ],
    featured: false,
  },
  {
    name: 'Growth',
    price: '₦15,000',
    period: '/mo',
    points: [
      'Up to 500 NFC tags',
      'Unlimited collections & image uploads',
      'Tag revocation, flagging & audit trail',
    ],
    featured: true,
  },
  {
    name: 'Atelier',
    price: '₦45,000',
    period: '/mo',
    points: [
      'Unlimited products & tags',
      'NTAG424 DNA cryptographic roadmap',
      'Priority onboarding & support',
    ],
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
    <div className="min-h-screen bg-[#070908] text-ivory">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <SiteHeader dark />

      {/* 1. Pinned 380vh Scroll-Scrubbed Cinema Stage (Collar Tag → Phone Tap → Live Passport) */}
      <ScrollCinemaStage />

      {/* 2. Real Photography Collar Tag Formats (Smart Hang Tags vs Smart Sewn Collar Labels) */}
      <VisualThreeStepFlow />

      {/* 3. Compact Pricing + Honest Hardware Disclosure */}
      <section id="pricing" className="border-t border-white/10 bg-obsidian py-18">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-bronze">
                Pricing
              </p>
              <h2 className="font-editorial mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                Start free. Scale with every release.
              </h2>
            </div>
            <Link
              href="/resources/ntag215-vs-ntag424-dna"
              className="inline-flex items-center gap-1 font-mono text-xs text-ivory/65 transition hover:text-bronze"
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
                    : 'border-white/10 bg-black/35'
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
                  <ul className="mt-5 space-y-2.5 text-xs text-ivory/75">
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

          <div className="mt-8 flex items-start gap-2.5 rounded-2xl border border-white/10 bg-black/45 px-4 py-3.5 text-xs leading-relaxed text-ivory/65">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
            <p>
              <strong>Hardware transparency:</strong> Standard NTAG215 tags
              confirm database registration and do not prevent tag cloning on
              their own. Cryptographic anti-clone verification requires secure
              NFC chips such as NTAG424 DNA.
            </p>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="border-t border-white/10 bg-[#070908] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-xs text-ivory/55 sm:flex-row sm:px-8">
          <div className="flex items-center gap-2 font-editorial font-extrabold text-white">
            <Radio className="h-4 w-4 text-bronze" />
            {BRAND.name}
            <span className="text-bronze">.</span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/demo" className="hover:text-white">
              Interactive Demo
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
