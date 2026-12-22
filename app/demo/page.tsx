'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  Radio,
  ShieldAlert,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { BRAND } from '@/lib/brand';

type DemoState = 'registered' | 'revoked' | 'suspicious' | 'unknown';

const stateConfig: Record<
  DemoState,
  {
    label: string;
    badge: string;
    headline: string;
    detail: string;
    tone: string;
    icon: typeof CheckCircle2;
  }
> = {
  registered: {
    label: 'Registered tag',
    badge: 'Registered in product database',
    headline: 'This tag is registered to this product in our database.',
    detail:
      'NTAG215 standard registry lookup. This confirms the URL is linked to AYO Clothing’s official record. Because standard NFC URLs can be copied, this is a registry check rather than cryptographic proof.',
    tone: 'bg-sage/35 text-sage-deep border-sage',
    icon: CheckCircle2,
  },
  revoked: {
    label: 'Revoked tag',
    badge: 'Tag deactivated',
    headline: 'This product tag has been deactivated by the brand.',
    detail:
      'The brand has revoked this NFC tag (for example, due to replacement, return, or suspected duplication). Contact the brand directly if you recently purchased this item.',
    tone: 'bg-red-50 text-red-800 border-red-200',
    icon: XCircle,
  },
  suspicious: {
    label: 'Suspicious activity',
    badge: 'Unusual scan activity',
    headline: 'This tag has unusual scan activity. Please contact the brand.',
    detail:
      'Our monitoring flagged abnormal scan patterns on this tag. Please verify your purchase receipt with AYO Clothing support.',
    tone: 'bg-amber-50 text-amber-900 border-amber-200',
    icon: ShieldAlert,
  },
  unknown: {
    label: 'Unknown tag',
    badge: 'Not found in registry',
    headline: "We couldn't find this tag in the product registry.",
    detail:
      'This URL does not match any active product record on TAPMARK. It may be invalid, expired, or unofficial.',
    tone: 'bg-neutral-100 text-neutral-700 border-neutral-300',
    icon: HelpCircle,
  },
};

export default function DemoPage() {
  const [state, setState] = useState<DemoState>('registered');
  const [customLinkLabel, setCustomLinkLabel] = useState('Visit Our Linktree / Shop');
  const [customLinkUrl, setCustomLinkUrl] = useState('https://linktr.ee/ayoclothing');
  const active = stateConfig[state];
  const StatusIcon = active.icon;

  return (
    <div className="min-h-screen bg-ivory px-4 py-8 text-obsidian">
      <div className="mx-auto max-w-lg">
        <div className="mb-5 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-ink hover:text-obsidian"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to {BRAND.name}
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-obsidian px-3 py-1 text-[11px] font-semibold text-bronze">
            <Sparkles className="h-3 w-3" />
            Interactive Tap Preview
          </span>
        </div>

        {/* State Switcher for Demo */}
        <div className="mb-5 rounded-2xl border border-hairline bg-white p-3">
          <p className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-wider text-slate-ink">
            Simulate verification state
          </p>
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {(Object.keys(stateConfig) as DemoState[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setState(key)}
                className={`rounded-xl px-2.5 py-2 text-xs font-semibold transition ${
                  state === key
                    ? 'bg-obsidian text-ivory'
                    : 'bg-ivory text-slate-ink hover:bg-ivory-deep hover:text-obsidian'
                }`}
              >
                {stateConfig[key].label}
              </button>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-1 gap-2 border-t border-hairline pt-3 sm:grid-cols-2">
            <input
              type="text"
              value={customLinkLabel}
              onChange={(e) => setCustomLinkLabel(e.target.value)}
              placeholder="Button label (e.g. Our Linktree)"
              className="rounded-xl border border-hairline bg-ivory/50 px-3 py-2 text-xs outline-none focus:border-obsidian focus:bg-white"
            />
            <input
              type="url"
              value={customLinkUrl}
              onChange={(e) => setCustomLinkUrl(e.target.value)}
              placeholder="https://linktr.ee/yourbrand"
              className="rounded-xl border border-hairline bg-ivory/50 px-3 py-2 text-xs outline-none focus:border-obsidian focus:bg-white"
            />
          </div>
        </div>

        {/* Customer Verification Card */}
        <div className="overflow-hidden rounded-3xl border border-hairline bg-white shadow-xl shadow-obsidian/5">
          {/* Brand Bar */}
          <div className="flex items-center justify-between border-b border-hairline px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-obsidian font-display text-sm font-extrabold text-bronze">
                AYO
              </div>
              <div>
                <p className="font-display text-sm font-extrabold tracking-tight text-obsidian">
                  AYO Clothing
                </p>
                <p className="text-[11px] text-slate-ink">
                  Verified Brand Workspace
                </p>
              </div>
            </div>
            <span className="font-mono text-[11px] font-semibold text-slate-ink">
              NTAG215
            </span>
          </div>

          <div className="p-6">
            {/* Status Banner */}
            <div className={`rounded-2xl border p-4 ${active.tone}`}>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                <StatusIcon className="h-4 w-4 shrink-0" />
                {active.badge}
              </div>
              <p className="mt-1.5 text-sm font-semibold">{active.headline}</p>
            </div>

            {state !== 'unknown' && (
              <>
                {/* Product Hero */}
                <div className="mt-5 flex h-48 flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-obsidian via-obsidian-soft to-obsidian-muted p-6 text-center text-ivory">
                  <span className="rounded-full border border-bronze/40 bg-bronze/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-bronze">
                    First Edition · Apparel
                  </span>
                  <h1 className="mt-3 font-display text-3xl font-bold tracking-tight">
                    Essential Tee
                  </h1>
                  <p className="mt-1 text-xs text-ivory/70">
                    Tailored heavyweight box-fit silhouette · Lagos, NG
                  </p>
                </div>

                {/* Metadata Grid */}
                <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-ivory p-4 text-xs">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-ink">
                      Product Reference
                    </p>
                    <p className="mt-1 font-mono text-sm font-bold text-obsidian">
                      AYO-001
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-ink">
                      Collection
                    </p>
                    <p className="mt-1 text-sm font-semibold text-obsidian">
                      First Edition
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-ink">
                      Registered On
                    </p>
                    <p className="mt-1 font-medium text-obsidian">Dec 2026</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-ink">
                      Total Scans
                    </p>
                    <p className="mt-1 font-mono font-semibold text-obsidian">
                      14 scans
                    </p>
                  </div>
                </div>

                {/* Material & Care */}
                <div className="mt-5 space-y-4 border-t border-hairline pt-5 text-sm">
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-ink">
                      Material &amp; Care
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-obsidian/85">
                      100% 280gsm organic combed cotton. Machine wash cold
                      inside-out. Do not iron directly over the woven NFC neck
                      label.
                    </p>
                  </div>
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-ink">
                      Brand Story
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-obsidian/85">
                      AYO Clothing crafts limited-run contemporary essentials
                      designed in Lagos. Each garment carries a dedicated digital
                      identity record on {BRAND.name}.
                    </p>
                  </div>

                  {/* Interactive Brand Profile & Linktree Buttons */}
                  <div className="space-y-2 border-t border-hairline pt-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-ink">
                      Official Brand Links
                    </p>
                    {customLinkUrl.trim() && (
                      <a
                        href={customLinkUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex w-full items-center justify-between rounded-xl border border-bronze/50 bg-bronze/15 px-4 py-3 text-xs font-semibold text-obsidian transition hover:bg-bronze/25"
                      >
                        <span>{customLinkLabel || 'Visit Brand Link'}</span>
                        <ExternalLink className="h-3.5 w-3.5 text-bronze-dark" />
                      </a>
                    )}
                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href="https://instagram.com"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between rounded-xl border border-hairline bg-ivory/70 px-3.5 py-2.5 text-xs font-semibold text-obsidian hover:bg-ivory"
                      >
                        <span>Instagram</span>
                        <ExternalLink className="h-3.5 w-3.5 text-bronze-dark" />
                      </a>
                      <a
                        href="https://tiktok.com"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between rounded-xl border border-hairline bg-ivory/70 px-3.5 py-2.5 text-xs font-semibold text-obsidian hover:bg-ivory"
                      >
                        <span>TikTok</span>
                        <ExternalLink className="h-3.5 w-3.5 text-bronze-dark" />
                      </a>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Honest Hardware Disclosure */}
            <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-ivory px-4 py-3 text-xs leading-relaxed text-slate-ink">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-bronze-dark" />
              <p>{active.detail}</p>
            </div>

            {/* Footer CTA */}
            <div className="mt-6 flex flex-col gap-2.5 border-t border-hairline pt-5 sm:flex-row">
              <Link
                href="/login"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-obsidian px-4 py-3 text-xs font-semibold text-ivory transition hover:bg-obsidian-soft"
              >
                Create this for your brand
                <ExternalLink className="h-3.5 w-3.5 text-bronze" />
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-6 flex items-center justify-center gap-1.5 text-center text-xs text-slate-ink">
          <Radio className="h-3.5 w-3.5 text-bronze-dark" />
          Powered by <strong className="text-obsidian">{BRAND.name}</strong>
        </p>
      </div>
    </div>
  );
}
