import Link from 'next/link';
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  Lock,
  Package,
  Radio,
  ShieldCheck,
  Sparkles,
  Tag,
} from 'lucide-react';
import { BRAND } from '@/lib/brand';
import HomeHeroShowcase from '@/components/HomeHeroShowcase';
import SiteHeader from '@/components/SiteHeader';
import Reveal from '@/components/Reveal';
import ScrollStoryFiveScenes from '@/components/ScrollStoryFiveScenes';

const faqs = [
  {
    q: 'What is NFC product identity for streetwear brands?',
    a: 'An NFC tag stitched into a woven neck label or hangtag connects a physical garment to a live web page. A buyer taps their phone against the tag—no app download required—to view the edition number, designer note, care tips, brand links, and database registry status.',
  },
  {
    q: 'Do standard NTAG215 tags stop counterfeits?',
    a: 'No. Standard NTAG215 chips store a static URL, which can be copied onto another blank chip. TapMark honestly labels NTAG215 scans as "Registered in product database" rather than cryptographic proof. True anti-clone authentication requires cryptographic hardware such as NTAG424 DNA.',
  },
  {
    q: 'Do customers need to install an app?',
    a: 'No. Modern iPhones (iPhone XS and newer) and almost all Android phones read NFC tags natively and open the TapMark verification page directly in Safari or Chrome.',
  },
  {
    q: 'Can we set up our drop before our physical NFC labels arrive?',
    a: 'Yes. Create your workspace, register your numbered pieces, add your Linktree and brand story, and generate your unique verification URLs today. When your NTAG215 cards or woven labels arrive, simply write the URLs with NFC Tools.',
  },
];

const pricingPlans = [
  {
    name: 'Pilot',
    price: '₦0',
    period: '/ month',
    tagline: 'Test your first capsule and physical NTAG215 tags.',
    features: [
      'Up to 25 registered products & NFC tags',
      'Mobile-first tap pages with Linktree & social buttons',
      'Live scan logs & device categories',
      'Customer issue reporting inbox',
    ],
    cta: 'Start free workspace',
    featured: false,
  },
  {
    name: 'Growth Brand',
    price: '₦15,000',
    period: '/ month',
    tagline: 'Built for Nigerian streetwear & Alté labels scaling drops.',
    features: [
      'Up to 500 active NFC tags',
      'Unlimited collections & product passports',
      'Tag revocation, flagging & audit trail',
      'Custom brand story, logo & Linktree hub',
    ],
    cta: 'Get early access',
    featured: true,
  },
  {
    name: 'Atelier Scale',
    price: '₦45,000',
    period: '/ month',
    tagline: 'For high-volume capsules and cryptographic hardware.',
    features: [
      'Unlimited products & tag batches',
      'Team roles & multi-staff permissions',
      'Priority NTAG424 DNA cryptographic onboarding',
      'Dedicated onboarding & WhatsApp support',
    ],
    cta: 'Start with free pilot',
    featured: false,
  },
];

const featuredResources = [
  {
    slug: 'ntag215-vs-ntag424-dna',
    tag: 'Hardware Guide',
    title: 'NTAG215 vs NTAG424 DNA: Honest Guide to NFC Product Verification',
    summary:
      'What standard NFC tags can and cannot prove, and when fashion brands should upgrade to cryptographic chips.',
  },
  {
    slug: 'nfc-vs-rfid',
    tag: 'Technology',
    title: 'NFC vs RFID for Fashion Brands: Which Tag Belongs in Your Garment?',
    summary:
      'Why UHF RFID serves warehouse inventory while NFC powers direct-to-consumer smartphone experiences.',
  },
  {
    slug: 'how-nfc-product-verification-works',
    tag: 'Architecture',
    title: 'How Tap-to-Verify Works Without a Mobile App',
    summary:
      'From 256-bit high-entropy URLs and SHA-256 hashing to sub-second mobile verification pages.',
  },
];

const tickerItems = [
  '01 / 50 NUMBERED DROPS',
  'TAP AM · NO APP NEEDED',
  'THIS ONE GET STORY',
  'NO BE AUDIO DRIP',
  'LAGOS NIGHTS · GLOBAL STANDARD',
  'NTAG215 REGISTRY + NTAG424 READY',
];

export default function HomePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: BRAND.name,
        description: BRAND.description,
        url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
      },
      {
        '@type': 'WebSite',
        name: BRAND.name,
        url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-ivory text-obsidian">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Lagos Night Sticky Header */}
      <SiteHeader dark />

      {/* Lagos Night Editorial Hero */}
      <section className="film-grain relative overflow-hidden bg-obsidian text-ivory">
        {/* Subtle atmospheric Lagos streetlights glow */}
        <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-bronze/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-ember/15 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 pb-18 pt-10 sm:px-6 sm:pb-24 md:pt-16 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="sticker -rotate-2 inline-flex items-center gap-1.5 rounded-full border border-bronze/45 bg-bronze/15 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-bronze">
                <span className="h-2 w-2 rounded-full bg-bronze" />
                Lagos Streetwear &amp; Alté
              </span>
              <span className="sticker rotate-1 rounded-full bg-white/10 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-ivory/80">
                No be audio drip
              </span>
            </div>

            <h1 className="font-editorial mt-6 text-4xl font-extrabold leading-[1.01] tracking-tight text-white sm:text-5xl lg:text-[3.65rem]">
              Tap am.{' '}
              <span className="text-bronze">This one get story.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory/75 sm:text-lg">
              Turn every numbered tee, hoodie, or capsule piece into a living
              digital passport. Buyers tap their phone against your woven NFC tag
              to see edition numbers, designer notes, care tips, and your official
              brand links.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-bronze px-6 py-3.5 text-sm font-extrabold text-obsidian shadow-lg shadow-bronze/20 transition hover:bg-bronze/90"
              >
                Start free brand workspace
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#story"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Scroll the 01/50 story
                <ArrowDown className="h-4 w-4 text-bronze" />
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <p className="font-editorial text-xl font-extrabold text-white">
                  0 apps
                </p>
                <p className="text-xs text-ivory/60">Native iOS &amp; Android</p>
              </div>
              <div>
                <p className="font-editorial text-xl font-extrabold text-white">
                  256-bit
                </p>
                <p className="text-xs text-ivory/60">Hashed URL tokens</p>
              </div>
              <div>
                <p className="font-editorial text-xl font-extrabold text-bronze">
                  Fast
                </p>
                <p className="text-xs text-ivory/60">Built for mobile data</p>
              </div>
            </div>
          </div>

          {/* Interactive 3D NFC Card & Tap Receiver */}
          <div className="lg:col-span-6">
            <HomeHeroShowcase />
          </div>
        </div>
      </section>

      {/* Kinetic Sticker Ticker Strip */}
      <div className="overflow-hidden border-y border-bronze/30 bg-bronze py-2.5 text-obsidian">
        <div className="marquee-drift flex w-max items-center gap-8 font-mono text-[11px] font-extrabold uppercase tracking-[0.18em]">
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-8">
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-obsidian/50" />
            </span>
          ))}
        </div>
      </div>

      {/* 5-Scene Scroll Story (01/50 Tee: Made → Dropped → Worn → Tapped → Remembered) */}
      <ScrollStoryFiveScenes />

      {/* Brand Workspace Preview (Honest Demo Metrics Label) */}
      <section id="platform" className="border-t border-hairline bg-ivory py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-sage-deep">
              Brand Workspace · Demo Metrics Shown
            </span>
            <h2 className="font-editorial mt-4 text-3xl font-extrabold tracking-tight text-obsidian sm:text-4xl">
              One dashboard for every drop, tag, and tap.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-ink sm:text-base">
              Register collections, upload garment photos, add your Linktree &amp;
              social links, generate NTAG215 URLs, and monitor scan activity—all
              isolated by PostgreSQL Row Level Security.
            </p>
          </div>

          <Reveal>
            <div className="mt-12 overflow-hidden rounded-3xl border border-hairline bg-white shadow-2xl shadow-obsidian/10">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Mock Dark Sidebar */}
                <div className="hidden bg-obsidian p-6 text-ivory lg:col-span-3 lg:flex lg:flex-col lg:justify-between">
                  <div>
                    <div className="flex items-center gap-2 font-editorial text-sm font-extrabold">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-bronze text-obsidian">
                        <Radio className="h-3.5 w-3.5" />
                      </span>
                      {BRAND.name}
                      <span className="text-bronze">.</span>
                    </div>
                    <div className="mt-7 space-y-1.5 text-xs">
                      {[
                        { label: 'Overview', active: true },
                        { label: 'Products', active: false },
                        { label: 'Collections', active: false },
                        { label: 'NFC Tags', active: false },
                        { label: 'Verification', active: false },
                        { label: 'Brand Profile & Links', active: false },
                      ].map((nav) => (
                        <div
                          key={nav.label}
                          className={`rounded-xl px-3 py-2 font-medium ${
                            nav.active
                              ? 'bg-bronze/20 text-white ring-1 ring-bronze/30'
                              : 'text-ivory/55'
                          }`}
                        >
                          {nav.label}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-bronze/25 bg-obsidian-soft p-3.5 text-[11px]">
                    <p className="font-bold text-bronze">NTAG215 Ready</p>
                    <p className="mt-1 text-ivory/65">
                      Generate high-entropy URLs in one click.
                    </p>
                  </div>
                </div>

                {/* Mock Light Main Canvas */}
                <div className="bg-[#F8F7F3] p-5 sm:p-8 lg:col-span-9">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-editorial text-lg font-bold text-obsidian">
                        EKO FORM STUDIO{' '}
                        <span className="ml-1 rounded-md bg-ivory-deep px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-ink">
                          DEMO DATA
                        </span>
                      </p>
                      <p className="text-xs text-slate-ink">
                        Sample telemetry showing how your live workspace tracks
                        products and scans
                      </p>
                    </div>
                    <Link
                      href="/dashboard"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-obsidian px-4 py-2 text-xs font-semibold text-ivory"
                    >
                      Open real workspace
                      <ArrowUpRight className="h-3.5 w-3.5 text-bronze" />
                    </Link>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {[
                      { label: 'Products (Demo)', value: '12', note: 'Published', icon: Package },
                      { label: 'Active Tags (Demo)', value: '50', note: 'NTAG215', icon: Tag },
                      { label: 'Sample Scans', value: '318', note: 'Simulated', icon: Activity },
                      { label: 'Open Reports', value: '0', note: 'All clear', icon: CheckCircle2 },
                    ].map((m) => (
                      <div
                        key={m.label}
                        className="rounded-2xl border border-hairline bg-white p-4"
                      >
                        <div className="flex items-center justify-between">
                          <m.icon className="h-4 w-4 text-bronze-dark" />
                          <span className="rounded-full bg-sage/35 px-2 py-0.5 text-[10px] font-semibold text-sage-deep">
                            {m.note}
                          </span>
                        </div>
                        <p className="mt-3 text-[11px] text-slate-ink">{m.label}</p>
                        <p className="font-editorial text-2xl font-extrabold text-obsidian">
                          {m.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 rounded-2xl border border-hairline bg-white p-5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-display font-bold text-obsidian">
                        Sample Product Registry (Fictional)
                      </span>
                      <span className="font-mono text-[11px] text-slate-ink">
                        Multi-tenant RLS
                      </span>
                    </div>
                    <div className="mt-3 divide-y divide-hairline/70 text-xs">
                      {[
                        { name: 'Night Shift Tee (01/50)', ref: 'EKO-001', col: 'Night Shift', status: 'Published' },
                        { name: 'Yaba Heavy Hoodie', ref: 'EKO-002', col: 'Night Shift', status: 'Published' },
                        { name: 'Canvas Utility Tote', ref: 'EKO-003', col: 'Objects 01', status: 'Published' },
                      ].map((row) => (
                        <div
                          key={row.ref}
                          className="flex items-center justify-between py-2.5"
                        >
                          <span className="font-semibold text-obsidian">
                            {row.name}
                          </span>
                          <span className="font-mono text-slate-ink">{row.ref}</span>
                          <span className="hidden text-slate-ink sm:inline">
                            {row.col}
                          </span>
                          <span className="rounded-full bg-sage/35 px-2.5 py-0.5 text-[10px] font-semibold text-sage-deep">
                            {row.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Honest Hardware Security Tiers (Clear Technical English) */}
      <section
        id="security"
        className="film-grain border-t border-white/10 bg-obsidian py-20 text-ivory"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-bronze">
              Honest Security Architecture
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Clear trust claims that match your NFC hardware.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ivory/70">
              Basic NFC chips (such as NTAG215) store a static URL and do not
              prevent tag cloning. TapMark clearly distinguishes database registry
              verification from cryptographic anti-clone hardware.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                level: 'Level 1 · Live Now',
                title: 'Standard NFC Registry',
                chip: 'NTAG213 / NTAG215 / NTAG216',
                points: [
                  '256-bit random URL tokens stored as SHA-256 hashes',
                  'Displays "Registered in product database" — never fake cryptographic claims',
                  'Instant tag revocation & customer issue reporting',
                ],
                highlight: true,
              },
              {
                level: 'Level 2 · Live Now',
                title: 'Enhanced Scan Monitoring',
                chip: 'Cloud Telemetry + Audit Logs',
                points: [
                  'Live scan counts and privacy-safe device categories',
                  'One-click suspicious activity flagging per tag',
                  'Strict multi-tenant Row Level Security per brand',
                ],
                highlight: false,
              },
              {
                level: 'Level 3 · Roadmap',
                title: 'Cryptographic NFC Auth',
                chip: 'NTAG424 DNA (SUN / CMAC)',
                points: [
                  'Dynamic cryptographic message on every physical tap',
                  'Server-side replay and clone rejection',
                  'Hardware-backed authenticity verification',
                ],
                highlight: false,
              },
            ].map((tier) => (
              <div
                key={tier.title}
                className={`rounded-2xl border p-7 ${
                  tier.highlight
                    ? 'border-bronze/60 bg-obsidian-soft'
                    : 'border-white/10 bg-obsidian-soft/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-bronze">
                    {tier.level}
                  </span>
                  <ShieldCheck className="h-4 w-4 text-sage" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold">
                  {tier.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-ivory/60">
                  {tier.chip}
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-ivory/80">
                  {tier.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-bronze" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparent Nigerian Pricing (Clear English) */}
      <section id="pricing" className="border-t border-hairline bg-ivory py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-bronze-dark">
              Transparent Pricing
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-extrabold tracking-tight text-obsidian sm:text-4xl">
              Affordable plans for independent &amp; growing brands.
            </h2>
            <p className="mt-3 text-sm text-slate-ink">
              Start free while testing your first physical NTAG215 tags. Paid
              billing activates only when you scale beyond your pilot.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col justify-between rounded-3xl border p-7 ${
                  plan.featured
                    ? 'border-obsidian bg-obsidian text-ivory shadow-xl shadow-obsidian/15'
                    : 'border-hairline bg-white text-obsidian'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold">
                      {plan.name}
                    </h3>
                    {plan.featured && (
                      <span className="rounded-full bg-bronze px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-obsidian">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-1.5 text-xs ${
                      plan.featured ? 'text-ivory/70' : 'text-slate-ink'
                    }`}
                  >
                    {plan.tagline}
                  </p>
                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="font-editorial text-3xl font-extrabold">
                      {plan.price}
                    </span>
                    <span
                      className={`text-xs ${
                        plan.featured ? 'text-ivory/60' : 'text-slate-ink'
                      }`}
                    >
                      {plan.period}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-2.5 text-xs">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                            plan.featured ? 'text-bronze' : 'text-sage-deep'
                          }`}
                        />
                        <span
                          className={
                            plan.featured ? 'text-ivory/85' : 'text-obsidian/85'
                          }
                        >
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/dashboard"
                  className={`mt-8 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold transition ${
                    plan.featured
                      ? 'bg-bronze text-obsidian hover:bg-bronze/90'
                      : 'bg-obsidian text-ivory hover:bg-obsidian-soft'
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Resources Preview */}
      <section className="border-t border-hairline bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-sage-deep">
                Technical Guides
              </p>
              <h2 className="font-editorial mt-3 text-3xl font-extrabold tracking-tight text-obsidian">
                Learn NFC product identity without the hype.
              </h2>
            </div>
            <Link
              href="/resources"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-obsidian hover:text-bronze-dark"
            >
              Read all guides
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {featuredResources.map((article) => (
              <Link
                key={article.slug}
                href={`/resources/${article.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-hairline bg-ivory/50 p-6 transition hover:border-bronze/60 hover:bg-white"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-bronze-dark ring-1 ring-hairline">
                    <BookOpen className="h-3 w-3" />
                    {article.tag}
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold leading-snug text-obsidian group-hover:text-bronze-dark">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-ink">
                    {article.summary}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-obsidian">
                  Read guide
                  <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Answer-First Technical FAQ */}
      <section className="border-t border-hairline bg-ivory py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-bronze-dark">
            Technical FAQ
          </p>
          <h2 className="font-editorial mt-3 text-3xl font-extrabold tracking-tight text-obsidian">
            Straight answers about NFC product identity.
          </h2>
          <div className="mt-8 divide-y divide-hairline border-y border-hairline">
            {faqs.map((faq) => (
              <div key={faq.q} className="py-6">
                <h3 className="font-display text-base font-bold text-obsidian">
                  {faq.q}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-ink">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Lagos Night CTA Banner */}
      <section className="film-grain border-t border-white/10 bg-obsidian py-16 text-ivory">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-bronze">
              <Sparkles className="h-3.5 w-3.5" />
              Ready for your next drop?
            </p>
            <h2 className="font-editorial mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Register edition 01/50 before your NFC labels arrive.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-xl bg-bronze px-6 py-3.5 text-sm font-extrabold text-obsidian transition hover:bg-bronze/90"
            >
              Open brand workspace
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3.5 text-sm font-semibold text-ivory transition hover:bg-white/10"
            >
              Try tap page demo
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-hairline bg-ivory py-12">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 text-xs text-slate-ink sm:px-6 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 font-editorial text-base font-extrabold text-obsidian">
              <Radio className="h-4 w-4 text-bronze-dark" />
              {BRAND.name}
              <span className="text-bronze">.</span>
            </div>
            <p className="mt-2 max-w-sm leading-relaxed text-slate-ink">
              {BRAND.description}
            </p>
          </div>
          <div>
            <p className="font-bold uppercase tracking-wider text-obsidian">
              Platform
            </p>
            <ul className="mt-3 space-y-2">
              <li>
                <a href="#story" className="hover:text-obsidian">
                  01/50 Scroll Story
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-obsidian">
                  Pricing
                </a>
              </li>
              <li>
                <Link href="/demo" className="hover:text-obsidian">
                  Interactive Tap Demo
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-obsidian">
                  Brand Portal
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-bold uppercase tracking-wider text-obsidian">
              Resources
            </p>
            <ul className="mt-3 space-y-2">
              <li>
                <Link
                  href="/resources/ntag215-vs-ntag424-dna"
                  className="hover:text-obsidian"
                >
                  NTAG215 vs NTAG424 DNA
                </Link>
              </li>
              <li>
                <Link
                  href="/resources/nfc-vs-rfid"
                  className="hover:text-obsidian"
                >
                  NFC vs RFID Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/resources/how-nfc-product-verification-works"
                  className="hover:text-obsidian"
                >
                  How Tap-to-Verify Works
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
