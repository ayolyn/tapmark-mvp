'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Wifi,
} from 'lucide-react';

const STEPS = [
  {
    num: '01',
    label: 'Register & Encode',
    title: 'Attach a digital identity to every piece.',
    caption: 'Create a product record and write its unique NFC URL to any tag.',
    image: '/story/01-made.jpg',
    alt: 'Close-up of a woven NFC tag stitched onto a heavyweight garment collar',
    badge: '256-BIT HASHED TOKEN · NTAG215',
  },
  {
    num: '02',
    label: 'Customer Taps',
    title: 'One tap. No app required.',
    caption: 'iPhone and Android read the tag natively and open the browser.',
    image: '/story/04-tapped.jpg',
    alt: 'Smartphone tapping directly against an NFC garment tag',
    badge: 'NATIVE IOS & ANDROID NFC',
  },
  {
    num: '03',
    label: 'Verified Page & Links',
    title: 'Registry status, care, and your brand links.',
    caption: 'Show product details, care instructions, website, and Linktree in one view.',
    image: '/story/05-remembered.jpg',
    alt: 'Folded garment beside a smartphone displaying its digital product verification card',
    badge: 'INSTANT MOBILE EXPERIENCE',
  },
] as const;

export default function VisualThreeStepFlow() {
  const [seen, setSeen] = useState<Record<number, boolean>>({ 0: true });
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.getAttribute('data-step-idx'));
          if (entry.isIntersecting) {
            setSeen((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
          }
        });
      },
      { threshold: 0.25 }
    );

    refs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="how-it-works" className="bg-[#090B0A] text-ivory">
      <div className="mx-auto max-w-6xl space-y-8 px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-bronze">
              How It Works
            </p>
            <h2 className="font-editorial mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              Three steps from physical tag to live page.
            </h2>
          </div>
          <Link
            href="/demo"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-ivory/65 transition hover:text-bronze"
          >
            Try live demo
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="space-y-6">
          {STEPS.map((step, idx) => {
            const visible = Boolean(seen[idx]);
            return (
              <article
                key={step.num}
                data-step-idx={idx}
                ref={(el) => {
                  refs.current[idx] = el;
                }}
                className="relative flex min-h-[460px] items-end overflow-hidden rounded-3xl border border-white/10 sm:min-h-[540px]"
              >
                {/* Full-bleed editorial photograph with slow smooth zoom */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={step.image}
                  alt={step.alt}
                  className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1800ms] ease-out ${
                    visible ? 'scale-100' : 'scale-108'
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15" />

                {/* Step 02 subtle NFC ripple visual cue */}
                {idx === 1 && (
                  <div className="pointer-events-none absolute right-8 top-10 hidden sm:flex sm:h-20 sm:w-20 sm:items-center sm:justify-center">
                    <span className="nfc-ripple absolute inset-0 rounded-full border border-bronze/75" />
                    <span className="nfc-ripple-delay-1 absolute inset-0 rounded-full border border-sage/55" />
                    <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-bronze/20 text-bronze backdrop-blur-md ring-1 ring-bronze/50">
                      <Wifi className="h-5 w-5 rotate-90" />
                    </span>
                  </div>
                )}

                <div className="relative z-10 grid w-full grid-cols-1 items-end gap-6 p-6 sm:p-10 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <div
                      className={`inline-flex items-center gap-2.5 transition-all duration-700 delay-100 ${
                        visible
                          ? 'translate-y-0 opacity-100'
                          : 'translate-y-5 opacity-0'
                      }`}
                    >
                      <span className="rounded-full bg-bronze px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-obsidian">
                        {step.num}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ivory/75">
                        {step.label}
                      </span>
                    </div>

                    <h3
                      className={`font-editorial mt-3.5 text-2xl font-extrabold leading-tight tracking-tight text-white transition-all duration-700 delay-200 sm:text-4xl ${
                        visible
                          ? 'translate-y-0 opacity-100'
                          : 'translate-y-6 opacity-0'
                      }`}
                    >
                      {step.title}
                    </h3>

                    <p
                      className={`mt-2.5 max-w-lg text-sm text-ivory/75 transition-all duration-700 delay-300 ${
                        visible
                          ? 'translate-y-0 opacity-100'
                          : 'translate-y-5 opacity-0'
                      }`}
                    >
                      {step.caption}
                    </p>
                  </div>

                  {/* Step 03 minimal floating link hub preview */}
                  <div
                    className={`flex lg:col-span-5 lg:justify-end transition-all duration-700 delay-400 ${
                      visible
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-6 opacity-0'
                    }`}
                  >
                    {idx === 2 ? (
                      <div className="w-full max-w-xs space-y-2 rounded-2xl border border-white/15 bg-black/70 p-4 backdrop-blur-xl">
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
                            01/50
                          </span>
                        </div>
                      </div>
                    ) : (
                      <span className="rounded-full border border-white/15 bg-black/55 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] text-ivory/75 backdrop-blur-md">
                        {step.badge}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
