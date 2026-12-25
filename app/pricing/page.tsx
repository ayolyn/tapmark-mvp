import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Check, Radio, ShieldAlert } from 'lucide-react';
import { BRAND } from '@/lib/brand';
import SiteHeader from '@/components/SiteHeader';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Simple, transparent pricing for TAPMARK smart NFC product identity and verification.',
};

const pricingPlans = [
  {
    name: 'Pilot',
    price: '₦0',
    period: '/ month',
    tagline: 'Test your first capsule and physical NTAG215 tags.',
    points: [
      'Up to 25 registered products & NFC tags',
      'Mobile verification pages & Linktree links',
      'Live scan logs & device categories',
      'Customer issue reporting inbox',
    ],
    cta: 'Start free workspace',
    featured: false,
  },
  {
    name: 'Growth',
    price: '₦15,000',
    period: '/ month',
    tagline: 'Built for growing fashion and product brands.',
    points: [
      'Up to 500 active NFC tags',
      'Unlimited collections & image uploads',
      'Tag revocation, flagging & audit trail',
      'Custom brand story, logo & social links',
    ],
    cta: 'Open workspace',
    featured: true,
  },
  {
    name: 'Atelier',
    price: '₦45,000',
    period: '/ month',
    tagline: 'For high-volume releases and cryptographic chips.',
    points: [
      'Unlimited products & tag batches',
      'Multi-staff team roles & permissions',
      'Priority NTAG424 DNA cryptographic onboarding',
      'Dedicated onboarding & priority support',
    ],
    cta: 'Start with free pilot',
    featured: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#070908] text-ivory">
      <SiteHeader dark />

      <main className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-bronze">
            Pricing
          </p>
          <h1 className="font-editorial mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Start free. Scale with every release.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-ivory/65 sm:text-base">
            Build your workspace, register products, and test your physical NFC
            tags on the free Pilot tier. Upgrade only when your volume grows.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {pricingPlans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col justify-between rounded-3xl border p-7 ${
                plan.featured
                  ? 'border-bronze/60 bg-[#121715] shadow-2xl shadow-black/50'
                  : 'border-white/10 bg-[#0D100F]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold text-white">
                    {plan.name}
                  </h2>
                  {plan.featured && (
                    <span className="rounded-full bg-bronze px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-obsidian">
                      Popular
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-xs text-ivory/60">{plan.tagline}</p>

                <div className="mt-6 flex items-baseline gap-1">
                  <span className="font-editorial text-3xl font-extrabold text-bronze">
                    {plan.price}
                  </span>
                  <span className="font-mono text-xs text-ivory/50">
                    {plan.period}
                  </span>
                </div>

                <ul className="mt-6 space-y-2.5 text-xs text-ivory/80">
                  {plan.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-bronze" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/dashboard"
                className={`mt-8 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold transition ${
                  plan.featured
                    ? 'bg-bronze text-obsidian hover:bg-bronze/90'
                    : 'border border-white/15 bg-white/5 text-white hover:bg-white/10'
                }`}
              >
                {plan.cta}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-10 flex items-start gap-2.5 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-xs leading-relaxed text-ivory/65">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
          <p>
            <strong>Hardware transparency:</strong> Standard NTAG215 tags
            confirm database registration and do not prevent tag cloning on their
            own. Cryptographic anti-clone authentication requires secure NFC
            silicon such as NTAG424 DNA.
          </p>
        </div>
      </main>

      <footer className="border-t border-white/10 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-xs text-ivory/55 sm:flex-row sm:px-8">
          <Link
            href="/"
            className="flex items-center gap-2 font-editorial font-extrabold text-white"
          >
            <Radio className="h-4 w-4 text-bronze" />
            {BRAND.name}
            <span className="text-bronze">.</span>
          </Link>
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
