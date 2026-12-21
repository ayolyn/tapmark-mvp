import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  Layers,
  Lock,
  Package,
  Radio,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tag,
} from 'lucide-react';
import { BRAND } from '@/lib/brand';
import HomeHeroShowcase from '@/components/HomeHeroShowcase';
import SiteHeader from '@/components/SiteHeader';
import Reveal from '@/components/Reveal';

const faqs = [
  {
    q: 'What is NFC product authentication?',
    a: 'NFC product authentication uses near-field communication tags embedded in physical products to connect customers to a live digital verification page. Tapping a compatible iPhone or Android smartphone opens the product record directly in the browser—no app download required.',
  },
  {
    q: 'What does an NTAG215 tag verify vs. a secure chip?',
    a: 'Standard NTAG215 tags store a unique, high-entropy product URL and confirm that the tag is registered in our database. Because standard URLs can be copied, TAPMARK clearly labels NTAG215 checks as "Registered in database" rather than cryptographic proof. Cryptographic anti-clone checks require secure hardware such as NTAG424 DNA.',
  },
  {
    q: 'Do customers need to install a mobile app?',
    a: 'No. Modern iPhones (iPhone XS and newer) and almost all Android phones read NFC tags natively and open the TAPMARK product verification page directly in Safari or Chrome.',
  },
  {
    q: 'Can we start before our physical NFC tags arrive?',
    a: 'Yes. You can create your brand workspace, register products like AYO-001, generate unique verification URLs, and test the entire mobile experience right away. Once your NTAG215 cards or woven labels arrive, simply write those URLs onto them with NFC Tools.',
  },
];

const pricingPlans = [
  {
    name: 'Pilot',
    price: '₦0',
    period: '/ month',
    tagline: 'Test your first drop and physical NFC cards.',
    features: [
      'Up to 25 registered products & NFC tags',
      'Branded mobile verification pages',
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
    tagline: 'Built for emerging streetwear & luxury labels.',
    features: [
      'Up to 500 active NFC tags',
      'Unlimited collections & product profiles',
      'Tag revocation, flagging & audit trail',
      'Custom brand story, logo & social links',
    ],
    cta: 'Get early access',
    featured: true,
  },
  {
    name: 'Atelier Scale',
    price: '₦45,000',
    period: '/ month',
    tagline: 'For high-volume drops and cryptographic hardware.',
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

      {/* Sticky Editorial Header with Mobile Drawer */}
      <SiteHeader />

      {/* Hero Section */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 pb-16 pt-10 sm:px-6 sm:pb-20 md:pt-18 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-sage-deep shadow-xs">
            <span className="h-2 w-2 rounded-full bg-bronze" />
            Physical Products · Digital Identity
          </div>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.03] tracking-tight text-obsidian sm:text-5xl lg:text-[3.5rem]">
            Turn every garment into a{' '}
            <span className="text-bronze-dark">verifiable</span> brand experience.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-ink sm:text-lg">
            Attach a discreet NFC tag to any physical piece. One smartphone tap
            opens a fast, branded digital identity page—showing registry status,
            care instructions, brand story, and real-time scan telemetry.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-xl bg-obsidian px-6 py-3.5 text-sm font-semibold text-ivory shadow-md shadow-obsidian/10 transition hover:bg-obsidian-soft"
            >
              Create free brand workspace
              <ArrowRight className="h-4 w-4 text-bronze" />
            </Link>
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 rounded-xl border border-hairline bg-white px-6 py-3.5 text-sm font-semibold text-obsidian transition hover:border-obsidian/30"
            >
              <Smartphone className="h-4 w-4 text-bronze-dark" />
              Open full tap demo
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-hairline pt-6">
            <div>
              <p className="font-display text-xl font-bold text-obsidian">&lt;1s</p>
              <p className="text-xs text-slate-ink">Browser tap load</p>
            </div>
            <div>
              <p className="font-display text-xl font-bold text-obsidian">256-bit</p>
              <p className="text-xs text-slate-ink">Hashed URL tokens</p>
            </div>
            <div>
              <p className="font-display text-xl font-bold text-obsidian">0 apps</p>
              <p className="text-xs text-slate-ink">Native iOS &amp; Android</p>
            </div>
          </div>
        </div>

        {/* Interactive Tap Simulator */}
        <div className="lg:col-span-6">
          <HomeHeroShowcase />
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="border-t border-hairline bg-white py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-bronze-dark">
                How it works
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-obsidian sm:text-4xl">
                Physical tag → smartphone tap → live digital record.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-slate-ink">
              Zero technical setup required. Launch your first tagged release in
              under ten minutes.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                step: '01',
                icon: Layers,
                title: 'Register your garment',
                desc: 'Add product details, collection, reference code (such as AYO-001), fabric composition, and care instructions in your brand dashboard.',
              },
              {
                step: '02',
                icon: Tag,
                title: 'Encode a unique NFC tag',
                desc: 'Generate a 256-bit random URL token—stored securely as a SHA-256 hash—and write it to an NTAG215 card or woven label with NFC Tools.',
              },
              {
                step: '03',
                icon: Smartphone,
                title: 'Customers tap to verify',
                desc: 'Any modern phone opens your branded product page instantly, displaying registry status while logging scan analytics to your workspace.',
              },
            ].map((item, idx) => (
              <Reveal key={item.step} delay={idx * 100}>
                <div className="group h-full rounded-2xl border border-hairline bg-ivory/60 p-7 transition duration-300 hover:-translate-y-1 hover:border-bronze/60 hover:bg-white hover:shadow-lg hover:shadow-obsidian/5">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-obsidian text-bronze transition group-hover:scale-105">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs font-bold text-slate-ink">
                      STEP {item.step}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-lg font-bold text-obsidian">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-ink">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Dashboard Preview Section */}
      <section id="platform" className="border-t border-hairline py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-sage-deep">
              The Brand Workspace
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-obsidian sm:text-4xl">
              A command centre built for speed, clarity, and brand control.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-ink sm:text-base">
              Manage collections, issue or revoke NFC tags, monitor scan spikes,
              and respond to customer issue reports—all isolated by tenant Row
              Level Security.
            </p>
          </div>

          {/* Crisp UI Mockup of the Prodexa-style TAPMARK Dashboard */}
          <Reveal>
          <div className="mt-12 overflow-hidden rounded-3xl border border-hairline bg-white shadow-2xl shadow-obsidian/10">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Mock Dark Sidebar */}
              <div className="hidden bg-obsidian p-6 text-ivory lg:col-span-3 lg:flex lg:flex-col lg:justify-between">
                <div>
                  <div className="flex items-center gap-2 font-display text-sm font-extrabold">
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
                      { label: 'Brand Profile', active: false },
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
              <div className="bg-[#F8F7F3] p-6 sm:p-8 lg:col-span-9">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-lg font-bold text-obsidian">
                      Good day, AYO Clothing
                    </p>
                    <p className="text-xs text-slate-ink">
                      Live telemetry across your registered garments &amp; tags
                    </p>
                  </div>
                  <Link
                    href="/login"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-obsidian px-4 py-2 text-xs font-semibold text-ivory"
                  >
                    Try workspace live
                    <ArrowUpRight className="h-3.5 w-3.5 text-bronze" />
                  </Link>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { label: 'Products', value: '18', note: 'Published', icon: Package },
                    { label: 'Active Tags', value: '142', note: 'NTAG215', icon: Tag },
                    { label: 'Total Scans', value: '1,284', note: '+24% 7d', icon: Activity },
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
                      <p className="font-display text-2xl font-bold text-obsidian">
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 rounded-2xl border border-hairline bg-white p-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-display font-bold text-obsidian">
                      Recent Product Registry
                    </span>
                    <span className="font-mono text-[11px] text-slate-ink">
                      Tenant-isolated PostgreSQL
                    </span>
                  </div>
                  <div className="mt-3 divide-y divide-hairline/70 text-xs">
                    {[
                      { name: 'Essential Tee', ref: 'AYO-001', col: 'First Edition', status: 'Published' },
                      { name: 'Heavyweight Hoodie', ref: 'AYO-002', col: 'First Edition', status: 'Published' },
                      { name: 'Structured Tote', ref: 'AYO-003', col: 'Objects 01', status: 'Published' },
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

      {/* Solutions */}
      <section
        id="solutions"
        className="border-t border-hairline bg-white py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-bronze-dark">
                Multi-Category Ready
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-obsidian sm:text-4xl">
                Built for fashion first—ready for every physical product.
              </h2>
            </div>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 text-sm font-semibold text-obsidian hover:text-bronze-dark"
            >
              Launch your workspace
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'Smart Clothing',
                desc: 'Woven labels, heat-seal tags, and hangtags for contemporary streetwear and luxury houses.',
              },
              {
                title: 'Footwear',
                desc: 'Embedded tags connecting limited-edition sneakers and handcrafted shoes to edition records.',
              },
              {
                title: 'Bags & Accessories',
                desc: 'Discreet leather-embedded chips carrying provenance, care guides, and brand storytelling.',
              },
              {
                title: 'Premium Packaging',
                desc: 'Connected boxes for cosmetics, fragrances, and electronics with real-time scan insights.',
              },
            ].map((s) => (
              <div
                key={s.title}
                className="rounded-2xl border border-hairline bg-ivory/50 p-6 transition hover:border-bronze/60 hover:bg-white"
              >
                <Sparkles className="h-5 w-5 text-bronze-dark" />
                <h3 className="mt-4 font-display text-base font-bold text-obsidian">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-ink">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Honest Hardware Security Tiers */}
      <section
        id="security"
        className="border-t border-hairline bg-obsidian py-20 text-ivory"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-bronze">
              Honest by Design
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Accurate trust claims that match your NFC silicon.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ivory/70">
              We never claim a static URL proves cryptographic authenticity.
              Standard NTAG215 tags confirm database registration; cryptographic
              anti-clone verification activates with NTAG424 DNA hardware.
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
                  'Clear "Registered in product database" status',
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
                  'Hardware-backed authenticity badge',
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

      {/* Transparent Nigerian Pricing */}
      <section id="pricing" className="border-t border-hairline py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-bronze-dark">
              Accessible Pricing
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-obsidian sm:text-4xl">
              Built for Nigerian &amp; global independent brands.
            </h2>
            <p className="mt-3 text-sm text-slate-ink">
              Start free while testing your first physical NTAG215 cards. Paid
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
                    <span className="font-display text-3xl font-extrabold">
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
                  href="/login"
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

      {/* Technical Resources Preview (SEO / AEO / GEO) */}
      <section className="border-t border-hairline bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-sage-deep">
                Technical Guides
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-obsidian">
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
        <div className="mx-auto max-w-4xl px-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-bronze-dark">
            Technical FAQ
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-obsidian">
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

      {/* Final CTA Banner */}
      <section className="border-t border-hairline bg-obsidian py-16 text-ivory">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-bronze">
              Ready for AYO-001?
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Register your first product before your NFC cards arrive.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-xl bg-bronze px-6 py-3.5 text-sm font-bold text-obsidian transition hover:bg-bronze/90"
            >
              Open brand workspace
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3.5 text-sm font-semibold text-ivory transition hover:bg-white/10"
            >
              Explore demo
            </Link>
          </div>
        </div>
      </section>

      {/* Editorial Footer */}
      <footer className="border-t border-hairline bg-ivory py-12">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 text-xs text-slate-ink md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 font-display text-base font-extrabold text-obsidian">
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
                <a href="#how-it-works" className="hover:text-obsidian">
                  How it works
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-obsidian">
                  Pricing
                </a>
              </li>
              <li>
                <Link href="/demo" className="hover:text-obsidian">
                  Interactive Demo
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-obsidian">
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
