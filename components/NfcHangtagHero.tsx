'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Radio,
  ShieldAlert,
  Wifi,
  XCircle,
} from 'lucide-react';

type TapState = 'idle' | 'scanning' | 'registered' | 'flagged' | 'revoked';

export default function NfcHangtagHero() {
  const [state, setState] = useState<TapState>('registered');
  const [tilt, setTilt] = useState({ rx: 4, ry: -8, gx: 50, gy: 35 });

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 18,
      ry: (x - 0.5) * 22,
      gx: Math.round(x * 100),
      gy: Math.round(y * 100),
    });
  }

  function handlePointerLeave() {
    setTilt({ rx: 4, ry: -8, gx: 50, gy: 35 });
  }

  function triggerTap() {
    setState('scanning');
    setTimeout(() => {
      setState('registered');
    }, 750);
  }

  return (
    <section className="relative flex min-h-[92svh] items-center overflow-hidden bg-[#090B0A] text-ivory">
      {/* Subtle architectural dark-studio radial light */}
      <div className="pointer-events-none absolute -right-24 top-1/4 h-[520px] w-[520px] rounded-full bg-bronze/12 blur-[120px]" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-[360px] w-[360px] rounded-full bg-sage/8 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:py-20">
        {/* Left: Ultra-minimal luxury-editorial typography with staggered delays */}
        <div className="lg:col-span-6">
          <p className="animate-fade-up font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-bronze">
            Physical Products · Digital Identity
          </p>

          <h1
            className="font-editorial animate-fade-up mt-5 text-4xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-[4.1rem]"
            style={{ animationDelay: '120ms' }}
          >
            One tap.
            <span className="block text-ivory/55">Verified identity.</span>
          </h1>

          <p
            className="animate-fade-up mt-6 max-w-md text-base leading-relaxed text-ivory/65"
            style={{ animationDelay: '240ms' }}
          >
            Smart NFC tags for fashion and physical products. Instant mobile
            verification—no app required.
          </p>

          <div
            className="animate-fade-up mt-9 flex flex-wrap items-center gap-3.5"
            style={{ animationDelay: '360ms' }}
          >
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-full bg-bronze px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-obsidian shadow-lg shadow-bronze/15 transition hover:bg-bronze/90"
            >
              Start free
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/10"
            >
              Interactive demo
            </Link>
          </div>
        </div>

        {/* Right: Interactive 3D Physical NFC Garment Hangtag -> Phone Tap */}
        <div
          className="animate-fade-up lg:col-span-6"
          style={{ animationDelay: '220ms' }}
        >
          <div className="relative mx-auto flex max-w-md flex-col items-center">
            {/* Hangtag Cord & Brass Grommet */}
            <div className="h-8 w-[1.5px] bg-gradient-to-b from-transparent via-bronze/60 to-bronze/90" />

            {/* 3D Tilt Matte-Obsidian Garment Hangtag */}
            <div
              className="card-float relative z-20 w-[84%] sm:w-[78%]"
              style={{ perspective: '1200px' }}
            >
              <div
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                onClick={triggerTap}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    triggerTap();
                  }
                }}
                aria-label="Interactive 3D NFC garment hangtag — click to simulate phone tap"
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  transition:
                    tilt.rx === 4 && tilt.ry === -8
                      ? 'transform 600ms cubic-bezier(0.16, 1, 0.3, 1)'
                      : 'transform 70ms linear',
                }}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-bronze/40 bg-gradient-to-br from-[#1C2220] via-[#101413] to-[#080A09] p-5 text-ivory shadow-[0_30px_70px_rgba(0,0,0,0.65)] select-none"
              >
                {/* Brass eyelet hole */}
                <div className="mx-auto mb-4 flex h-4 w-4 items-center justify-center rounded-full border border-bronze/70 bg-[#090B0A] shadow-inner" />

                {/* Pointer-tracked metallic reflection */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(197, 164, 109, 0.25), transparent 55%)`,
                  }}
                />
                {/* Diagonal metallic sheen */}
                <div className="metallic-shimmer pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-bronze/20 to-transparent" />

                <div className="relative flex items-start justify-between">
                  <div>
                    <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.24em] text-bronze">
                      SMART GARMENT TAG
                    </p>
                    <p className="font-editorial mt-1 text-base font-extrabold tracking-tight text-white">
                      ATELIER 01
                    </p>
                  </div>

                  {/* Concentric NFC wave ripples */}
                  <div className="relative flex h-10 w-10 items-center justify-center">
                    <span className="nfc-ripple pointer-events-none absolute inset-0 rounded-full border border-bronze/65" />
                    <span className="nfc-ripple-delay-1 pointer-events-none absolute inset-0 rounded-full border border-sage/45" />
                    <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-bronze/20 text-bronze ring-1 ring-bronze/50">
                      <Wifi className="h-3.5 w-3.5 rotate-90" />
                    </span>
                  </div>
                </div>

                <div className="relative mt-5 flex items-center justify-between border-t border-white/10 pt-3.5">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-9 items-center justify-center rounded border border-bronze/45 bg-bronze/15">
                      <Cpu className="h-3.5 w-3.5 text-bronze" />
                    </span>
                    <span className="font-mono text-[11px] font-bold text-white">
                      NTAG215 · 01/50
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-bronze px-2.5 py-1 font-mono text-[9px] font-extrabold uppercase tracking-wider text-obsidian transition group-hover:scale-105">
                    <Radio className="h-2.5 w-2.5" />
                    Tap Tag
                  </span>
                </div>
              </div>
            </div>

            {/* Connected Mobile Verification Card Below */}
            <div className="relative z-10 -mt-5 w-full rounded-3xl border border-white/12 bg-[#131816] px-5 pb-5 pt-9 shadow-2xl">
              {state === 'scanning' ? (
                <div className="relative flex h-44 flex-col items-center justify-center overflow-hidden rounded-2xl bg-black/50 text-center">
                  <div className="scan-beam pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-transparent via-bronze/35 to-transparent" />
                  <Wifi className="h-6 w-6 rotate-90 text-bronze" />
                  <p className="mt-3 font-mono text-xs text-ivory/80">
                    Reading NFC tag…
                  </p>
                </div>
              ) : (
                <div
                  key={state}
                  className="animate-fade-up rounded-2xl bg-ivory p-4 text-obsidian"
                >
                  <div
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold ${
                      state === 'revoked'
                        ? 'border-red-200 bg-red-50 text-red-800'
                        : state === 'flagged'
                          ? 'border-amber-200 bg-amber-50 text-amber-900'
                          : 'border-sage bg-sage/35 text-sage-deep'
                    }`}
                  >
                    {state === 'revoked' ? (
                      <XCircle className="h-4 w-4 shrink-0" />
                    ) : state === 'flagged' ? (
                      <ShieldAlert className="h-4 w-4 shrink-0" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                    )}
                    <span>
                      {state === 'revoked'
                        ? 'Tag deactivated by brand'
                        : state === 'flagged'
                          ? 'Unusual scan activity flagged'
                          : 'Registered in product database'}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div>
                      <p className="font-editorial text-lg font-extrabold text-obsidian">
                        Heavyweight Tee
                      </p>
                      <p className="font-mono text-[11px] text-slate-ink">
                        REF AT-001 · EDITION 01/50 · DEMO
                      </p>
                    </div>
                    <Link
                      href="/demo"
                      className="inline-flex items-center gap-1 rounded-lg bg-obsidian px-3 py-1.5 text-[11px] font-semibold text-ivory hover:bg-obsidian-soft"
                    >
                      Open
                      <ExternalLink className="h-3 w-3 text-bronze" />
                    </Link>
                  </div>
                </div>
              )}

              {/* Subtle state toggle */}
              <div className="mt-3.5 flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-1.5">
                  {(
                    [
                      { id: 'registered', label: 'Registered' },
                      { id: 'flagged', label: 'Flagged' },
                      { id: 'revoked', label: 'Revoked' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setState(opt.id)}
                      className={`rounded-lg px-2.5 py-1 font-medium transition ${
                        state === opt.id
                          ? 'bg-white text-obsidian'
                          : 'bg-white/5 text-ivory/60 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-[10px] text-ivory/40">
                  SAMPLE
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
