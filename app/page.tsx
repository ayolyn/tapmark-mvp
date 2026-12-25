import Link from 'next/link';
import { ArrowRight, Radio, ShieldAlert } from 'lucide-react';
import { BRAND } from '@/lib/brand';
import SiteHeader from '@/components/SiteHeader';
import ScrollCinemaStage from '@/components/ScrollCinemaStage';
import VisualThreeStepFlow from '@/components/VisualThreeStepFlow';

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

      {/* 1. Pinned 300vh Scroll-Scrubbed Cinema Stage (Collar Tag → Phone Tap → Live Passport) */}
      <ScrollCinemaStage />

      {/* 2. Real Photography Collar Tag Formats (Smart Hang Tags vs Smart Sewn Collar Labels) */}
      <VisualThreeStepFlow />

      {/* 3. Clean Editorial Final CTA + Honest Hardware Note (Pricing moved to /pricing) */}
      <section className="border-t border-white/10 bg-obsidian py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-gradient-to-br from-[#141917] to-[#0A0D0C] p-7 sm:p-10 md:flex-row md:items-center">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-bronze">
                Start Free
              </p>
              <h2 className="font-editorial mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                Ready to tag your first piece?
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-full bg-bronze px-6 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-obsidian transition hover:bg-bronze/90"
              >
                Open workspace
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-xs font-semibold text-white transition hover:bg-white/10"
              >
                View pricing
              </Link>
            </div>
          </div>

          <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-white/10 bg-black/45 px-4 py-3.5 text-xs leading-relaxed text-ivory/65">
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
            <Link href="/pricing" className="hover:text-white">
              Pricing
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
