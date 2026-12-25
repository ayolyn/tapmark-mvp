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
  Wifi,
  XCircle,
} from 'lucide-react';
import { BRAND } from '@/lib/brand';

type DemoState = 'registered' | 'revoked' | 'suspicious' | 'unknown';

const stateConfig: Record<
  DemoState,
  {
    label: string;
    badge: string;
    sticker: string;
    headline: string;
    detail: string;
    tone: string;
    stickerTone: string;
    icon: typeof CheckCircle2;
  }
> = {
  registered: {
    label: 'Registered tag',
    badge: 'Registered in product database',
    sticker: '01 / 50 · DEMO',
    headline: 'This tag is registered to this product in our database.',
    detail:
      'NTAG215 standard registry lookup. This confirms the URL is linked to the official product record. Standard NFC URLs can be copied and do not prevent counterfeiting on their own.',
    tone: 'bg-sage/35 text-sage-deep border-sage',
    stickerTone: 'bg-bronze text-obsidian',
    icon: CheckCircle2,
  },
  revoked: {
    label: 'Revoked tag',
    badge: 'Tag deactivated',
    sticker: 'REVOKED',
    headline: 'This product tag has been deactivated by the brand.',
    detail:
      'The brand has revoked this NFC tag (for example, due to replacement, return, or suspected duplication). Contact the brand directly if you recently purchased this item.',
    tone: 'bg-red-50 text-red-800 border-red-200',
    stickerTone: 'bg-red-600 text-white',
    icon: XCircle,
  },
  suspicious: {
    label: 'Suspicious activity',
    badge: 'Unusual scan activity',
    sticker: 'FLAGGED',
    headline: 'This tag has unusual scan activity. Please contact the brand.',
    detail:
      'Our monitoring flagged abnormal scan patterns on this tag. Please verify your purchase receipt with the brand.',
    tone: 'bg-amber-50 text-amber-900 border-amber-200',
    stickerTone: 'bg-amber-500 text-obsidian',
    icon: ShieldAlert,
  },
  unknown: {
    label: 'Unknown tag',
    badge: 'Not found in registry',
    sticker: 'UNKNOWN',
    headline: "We couldn't find this tag in the product registry.",
    detail:
      'This URL does not match any active product record on TapMark. It may be invalid, unpublished, or unofficial.',
    tone: 'bg-neutral-100 text-neutral-700 border-neutral-300',
    stickerTone: 'bg-neutral-700 text-white',
    icon: HelpCircle,
  },
};

export default function DemoPage() {
  const [state, setState] = useState<DemoState>('registered');
  const [customLinkLabel, setCustomLinkLabel] = useState(
    'Visit Our Linktree / Next Drop'
  );
  const [customLinkUrl, setCustomLinkUrl] = useState(
    'https://linktr.ee/ekoformstudio'
  );
  const active = stateConfig[state];
  const StatusIcon = active.icon;

  return (
    <div className="film-grain relative min-h-screen overflow-hidden bg-obsidian px-4 py-8 text-ivory">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-80 -translate-x-1/2 rounded-full bg-bronze/20 blur-3xl" />

      <div className="relative mx-auto max-w-lg">
        <div className="mb-5 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-ivory/75 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to {BRAND.name}
          </Link>
          <span
            className={`sticker -rotate-2 inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider ${active.stickerTone}`}
          >
            {active.sticker}
          </span>
        </div>

        {/* Interactive Demo Controls */}
        <div className="mb-5 rounded-2xl border border-white/15 bg-obsidian-soft p-3.5">
          <div className="mb-2 flex items-center justify-between px-1">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-bronze">
              Simulate tap state (Fictional Demo)
            </p>
            <span className="font-mono text-[10px] text-ivory/50">
              DEMO DATA
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {(Object.keys(stateConfig) as DemoState[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setState(key)}
                className={`rounded-xl px-2.5 py-2 text-xs font-semibold transition ${
                  state === key
                    ? 'bg-bronze text-obsidian shadow-sm'
                    : 'bg-white/5 text-ivory/75 hover:bg-white/10 hover:text-white'
                }`}
              >
                {stateConfig[key].label}
              </button>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-1 gap-2 border-t border-white/10 pt-3 sm:grid-cols-2">
            <input
              type="text"
              value={customLinkLabel}
              onChange={(e) => setCustomLinkLabel(e.target.value)}
              placeholder="Button label (e.g. Our Linktree)"
              className="rounded-xl border border-white/15 bg-obsidian px-3 py-2 text-xs text-white placeholder:text-ivory/40 outline-none focus:border-bronze"
            />
            <input
              type="url"
              value={customLinkUrl}
              onChange={(e) => setCustomLinkUrl(e.target.value)}
              placeholder="https://linktr.ee/yourbrand"
              className="rounded-xl border border-white/15 bg-obsidian px-3 py-2 text-xs text-white placeholder:text-ivory/40 outline-none focus:border-bronze"
            />
          </div>
        </div>

        {/* Customer Tap Passport Card */}
        <div className="overflow-hidden rounded-[2rem] border border-white/15 bg-ivory text-obsidian shadow-2xl shadow-black/50">
          {/* Dark Brand Header */}
          <div className="flex items-center justify-between bg-obsidian-soft px-6 py-5 text-ivory">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-bronze/40 bg-obsidian font-editorial text-sm font-extrabold text-bronze">
                EF
              </div>
              <div>
                <p className="font-editorial text-sm font-extrabold uppercase tracking-tight text-white">
                  EKO FORM STUDIO
                </p>
                <p className="text-[11px] text-ivory/60">
                  Fictional Streetwear Demo
                </p>
              </div>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-bronze/40 bg-bronze/15 text-bronze">
              <Wifi className="h-4 w-4 rotate-90" />
            </div>
          </div>

          <div className="p-5 sm:p-6">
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
                <div className="mt-5 flex h-44 flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-obsidian via-obsidian-soft to-obsidian-muted p-6 text-center text-ivory">
                  <span className="inline-flex items-center gap-1 rounded-full border border-bronze/40 bg-bronze/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-bronze">
                    <Sparkles className="h-3 w-3" />
                    Night Shift · Edition 01 / 50
                  </span>
                  <h1 className="font-editorial mt-3 text-3xl font-extrabold tracking-tight">
                    Night Shift Tee
                  </h1>
                  <p className="mt-1 text-xs text-ivory/70">
                    Heavyweight 300gsm box-fit silhouette · Lagos
                  </p>
                </div>

                {/* Metadata Grid */}
                <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-hairline bg-white p-4 text-xs">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-ink">
                      Product Reference
                    </p>
                    <p className="mt-1 font-mono text-sm font-bold text-obsidian">
                      EKO-001
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-ink">
                      Edition Number
                    </p>
                    <p className="mt-1 font-mono text-sm font-bold text-bronze-dark">
                      01 / 50 (Demo)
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
                      Sample Taps
                    </p>
                    <p className="mt-1 font-mono font-semibold text-obsidian">
                      14 (Demo)
                    </p>
                  </div>
                </div>

                {/* Designer's Note & Care Tips */}
                <div className="mt-5 space-y-3 text-sm">
                  <div className="rounded-2xl border border-hairline bg-white p-4">
                    <h2 className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-bronze-dark">
                      <Sparkles className="h-3.5 w-3.5" />
                      Designer&apos;s Note
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-obsidian/85">
                      &ldquo;Cut for warm Lagos nights and loud rooms. Every
                      stitch on this 50-piece run carries our archive mark.&rdquo;
                    </p>
                  </div>

                  <div className="rounded-2xl border border-hairline bg-white p-4">
                    <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider text-sage-deep">
                      Material &amp; Care Tips
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-obsidian/85">
                      100% 300gsm organic combed cotton. Machine wash cold
                      inside-out. Air dry in shade. Do not iron directly over the
                      woven NFC neck label.
                    </p>
                  </div>

                  {/* Interactive Brand Profile & Linktree Buttons */}
                  <div className="space-y-2 border-t border-hairline pt-4">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-ink">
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
                        className="flex items-center justify-between rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-xs font-semibold text-obsidian hover:bg-ivory"
                      >
                        <span>Instagram</span>
                        <ExternalLink className="h-3.5 w-3.5 text-bronze-dark" />
                      </a>
                      <a
                        href="https://tiktok.com"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-xs font-semibold text-obsidian hover:bg-ivory"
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
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-hairline bg-white px-4 py-3 text-xs leading-relaxed text-slate-ink">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-bronze-dark" />
              <p>{active.detail}</p>
            </div>

            <div className="mt-6 border-t border-hairline pt-5">
              <Link
                href="/dashboard"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-obsidian px-4 py-3 text-xs font-semibold text-ivory transition hover:bg-obsidian-soft"
              >
                Create this for your brand
                <ExternalLink className="h-3.5 w-3.5 text-bronze" />
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-6 flex items-center justify-center gap-1.5 text-center text-xs text-ivory/65">
          <Radio className="h-3.5 w-3.5 text-bronze" />
          Powered by <strong className="text-white">{BRAND.name}</strong>
        </p>
      </div>
    </div>
  );
}
