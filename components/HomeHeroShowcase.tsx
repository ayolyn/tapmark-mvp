'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Radio,
  ShieldAlert,
  Smartphone,
  Sparkles,
  Wifi,
  XCircle,
} from 'lucide-react';

type SimState = 'tapping' | 'registered' | 'revoked' | 'suspicious';

export default function HomeHeroShowcase() {
  const [state, setState] = useState<SimState>('registered');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 14,
      ry: (x - 0.5) * 16,
      gx: Math.round(x * 100),
      gy: Math.round(y * 100),
    });
  }

  function handlePointerLeave() {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  }

  function simulateTap() {
    setState('tapping');
    setTimeout(() => {
      setState('registered');
    }, 850);
  }

  return (
    <div className="relative mx-auto w-full max-w-xl">
      {/* Lagos night bronze & ember ambient glow */}
      <div className="pointer-events-none absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-bronze/25 via-ember/15 to-sage/20 blur-2xl" />

      {/* 1. Floating 3D Matte-Obsidian Physical NFC Smart Card */}
      <div
        className="card-float relative z-20 mx-auto -mb-10 w-[92%] sm:w-[86%]"
        style={{ perspective: '1100px' }}
      >
        {/* Tilted Sticker Pill */}
        <span className="sticker pointer-events-none absolute -right-2 -top-3 z-30 rotate-6 rounded-lg bg-ember px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-white">
          01 / 50 · DEMO
        </span>

        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onClick={simulateTap}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              simulateTap();
            }
          }}
          aria-label="Interactive 3D NFC smart tag card — click to simulate tap"
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transition:
              tilt.rx === 0 && tilt.ry === 0
                ? 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)'
                : 'transform 80ms linear',
          }}
          className="group relative cursor-pointer overflow-hidden rounded-2xl border border-bronze/45 bg-gradient-to-br from-[#1C2320] via-obsidian to-[#090B0A] p-5 text-ivory shadow-2xl shadow-black/50 select-none sm:p-6"
        >
          {/* Pointer spotlight */}
          <div
            className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(197, 164, 109, 0.28), transparent 55%)`,
            }}
          />

          {/* Metallic shimmer sweep */}
          <div className="metallic-shimmer pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-bronze/25 to-transparent" />

          <div className="relative flex items-start justify-between">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-bronze">
                TAPMARK · WOVEN NFC TAG
              </p>
              <p className="font-editorial mt-1 text-lg font-extrabold tracking-tight text-white">
                EKO FORM STUDIO
              </p>
            </div>

            <div className="relative flex h-11 w-11 items-center justify-center">
              <span className="nfc-ripple pointer-events-none absolute inset-0 rounded-full border border-bronze/65" />
              <span className="nfc-ripple-delay-1 pointer-events-none absolute inset-0 rounded-full border border-sage/45" />
              <span className="nfc-ripple-delay-2 pointer-events-none absolute inset-0 rounded-full border border-bronze/25" />
              <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-bronze/20 text-bronze ring-1 ring-bronze/50">
                <Wifi className="h-4 w-4 rotate-90" />
              </span>
            </div>
          </div>

          <div className="relative mt-6 flex items-end justify-between border-t border-white/10 pt-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-10 items-center justify-center rounded-md border border-bronze/50 bg-gradient-to-br from-bronze/35 to-bronze/10">
                <Cpu className="h-4 w-4 text-bronze" />
              </div>
              <div>
                <p className="font-mono text-[10px] text-ivory/55">CHIP · REF</p>
                <p className="font-mono text-xs font-bold text-white">
                  NTAG215 · EKO-001
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1 rounded-full bg-bronze px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-obsidian shadow-sm transition group-hover:scale-105">
              <Radio className="h-3 w-3" />
              Tap Am
            </span>
          </div>
        </div>
      </div>

      {/* 2. Sleek Smartphone Verification Receiver Frame */}
      <div className="relative z-10 rounded-[2rem] border border-white/15 bg-obsidian-soft px-4 pb-5 pt-14 text-ivory shadow-2xl shadow-black/50 sm:px-6 sm:pb-6 sm:pt-15">
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-ivory text-obsidian shadow-inner">
          {state === 'tapping' ? (
            <div className="relative flex h-[280px] flex-col items-center justify-center overflow-hidden bg-obsidian p-6 text-center text-ivory">
              <div className="scan-beam pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-bronze/35 to-transparent" />

              <div className="relative flex h-18 w-18 items-center justify-center">
                <span className="nfc-ripple absolute inset-0 rounded-full border-2 border-bronze" />
                <span className="nfc-ripple-delay-1 absolute inset-0 rounded-full border-2 border-sage/60" />
                <span className="flex h-13 w-13 items-center justify-center rounded-full bg-bronze text-obsidian shadow-lg">
                  <Wifi className="h-6 w-6 rotate-90" />
                </span>
              </div>
              <p className="font-editorial mt-5 text-base font-bold">
                Reading NTAG215 signal…
              </p>
              <p className="mt-1 font-mono text-[11px] text-ivory/65">
                Matching 256-bit SHA-256 registry token
              </p>
            </div>
          ) : (
            <div key={state} className="animate-fade-up p-4 sm:p-5">
              <div
                className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${
                  state === 'revoked'
                    ? 'border-red-200 bg-red-50 text-red-800'
                    : state === 'suspicious'
                      ? 'border-amber-200 bg-amber-50 text-amber-900'
                      : 'border-sage bg-sage/35 text-sage-deep'
                }`}
              >
                {state === 'revoked' ? (
                  <XCircle className="h-4 w-4 shrink-0" />
                ) : state === 'suspicious' ? (
                  <ShieldAlert className="h-4 w-4 shrink-0" />
                ) : (
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                )}
                <span>
                  {state === 'revoked'
                    ? 'Tag deactivated by brand'
                    : state === 'suspicious'
                      ? 'Unusual scan activity flagged'
                      : 'Registered in product database'}
                </span>
              </div>

              <div className="mt-3.5 flex items-center justify-between gap-3 rounded-xl bg-gradient-to-br from-obsidian via-obsidian-soft to-obsidian-muted p-4 text-ivory">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-bronze/40 bg-bronze/15 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-bronze">
                    <Sparkles className="h-2.5 w-2.5" />
                    Night Shift Drop
                  </span>
                  <p className="font-editorial mt-2 text-xl font-extrabold tracking-tight">
                    Night Shift Tee
                  </p>
                  <p className="text-[11px] text-ivory/65">
                    300gsm Heavy Cotton · Fictional Demo
                  </p>
                </div>
                <div className="shrink-0 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-right font-mono">
                  <p className="text-[9px] uppercase text-ivory/50">EDITION</p>
                  <p className="text-xs font-bold text-bronze">01 / 50</p>
                </div>
              </div>

              <div className="mt-3.5 grid grid-cols-3 gap-2 rounded-xl bg-white p-3 text-xs ring-1 ring-hairline">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-wider text-slate-ink">
                    Ref
                  </p>
                  <p className="mt-0.5 font-mono font-bold text-obsidian">
                    EKO-001
                  </p>
                </div>
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-wider text-slate-ink">
                    Status
                  </p>
                  <p className="mt-0.5 font-semibold text-sage-deep">Registry</p>
                </div>
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-wider text-slate-ink">
                    Demo
                  </p>
                  <p className="mt-0.5 font-mono font-semibold text-obsidian">
                    Sample
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'registered', label: 'Registered' },
                { id: 'suspicious', label: 'Flagged' },
                { id: 'revoked', label: 'Revoked' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setState(opt.id)}
                className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition ${
                  state === opt.id
                    ? 'bg-white text-obsidian shadow-sm'
                    : 'bg-white/10 text-ivory/75 hover:bg-white/15 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <Link
            href="/demo"
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-bronze hover:underline"
          >
            <Smartphone className="h-3.5 w-3.5" />
            Full tap page
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
