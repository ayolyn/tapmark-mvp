'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Radio,
  ShieldAlert,
  Smartphone,
  Wifi,
  XCircle,
} from 'lucide-react';

type TapState = 'scanning' | 'registered' | 'flagged' | 'revoked';

const EASE = [0.16, 1, 0.3, 1] as const;

export default function NfcHangtagHero() {
  const [state, setState] = useState<TapState>('registered');
  const [rippleKey, setRippleKey] = useState(0);

  // Automatic living NFC tap loop so animation is unmistakably alive on mobile & desktop
  useEffect(() => {
    const interval = setInterval(() => {
      setState((prev) => {
        if (prev === 'flagged' || prev === 'revoked') return prev;
        setRippleKey((k) => k + 1);
        return 'scanning';
      });
    }, 5200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (state !== 'scanning') return;
    const t = setTimeout(() => setState('registered'), 1100);
    return () => clearTimeout(t);
  }, [state]);

  function triggerTap() {
    setRippleKey((k) => k + 1);
    setState('scanning');
  }

  return (
    <section className="relative flex min-h-[92svh] items-center overflow-hidden bg-[#090B0A] text-ivory">
      {/* Subtle architectural dark-studio glow */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.35, 0.65, 0.35], scale: [1, 1.08, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -right-24 top-1/4 h-[480px] w-[480px] rounded-full bg-bronze/15 blur-[120px]"
      />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-[340px] w-[340px] rounded-full bg-sage/10 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:py-20">
        {/* Left: Staggered Framer Motion editorial typography */}
        <div className="lg:col-span-6">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-bronze"
          >
            Physical Products · Digital Identity
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
            className="font-editorial mt-5 text-4xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-[4.1rem]"
          >
            One tap at the collar.
            <span className="block text-ivory/50">Verified identity.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: EASE }}
            className="mt-6 max-w-md text-base leading-relaxed text-ivory/65"
          >
            Smart NFC hang tags and woven collar labels. Customers tap with any
            phone—no app required.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.36, ease: EASE }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-full bg-bronze px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-obsidian shadow-lg shadow-bronze/20 transition hover:bg-bronze/90"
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
          </motion.div>
        </div>

        {/* Right: Collar-Mounted NFC Tag + Auto-Animated Phone Tap Choreography */}
        <motion.div
          initial={{ opacity: 0, y: 34, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
          className="lg:col-span-6"
        >
          <div className="relative mx-auto max-w-md overflow-hidden rounded-[2rem] border border-white/12 bg-[#121614] shadow-[0_32px_90px_rgba(0,0,0,0.7)]">
            {/* Top Collar Visual Band (Real Photography Backdrop + Swinging Collar Tag) */}
            <div className="relative h-64 overflow-hidden border-b border-white/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/photos/collar-tag.jpg"
                alt="Real garment collar fabric with branding tag"
                className="h-full w-full object-cover opacity-55"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-[#121614]" />

              {/* Sewn Collar Neckline Label Pill */}
              <div className="absolute left-1/2 top-4 -translate-x-1/2 rounded-md border border-white/20 bg-black/75 px-3.5 py-1 font-mono text-[10px] font-bold tracking-[0.24em] text-ivory/85 backdrop-blur-md">
                COLLAR LABEL · NFC INSIDE
              </div>

              {/* Swinging Hang Tag Suspended from the Collar */}
              <div className="absolute left-1/2 top-11 flex -translate-x-1/2 flex-col items-center">
                <div className="h-5 w-[1.5px] bg-bronze/80" />
                <motion.button
                  type="button"
                  onClick={triggerTap}
                  animate={{ rotate: [-2.5, 2.5, -2.5] }}
                  transition={{
                    duration: 4.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  whileTap={{ scale: 0.96 }}
                  style={{ transformOrigin: 'top center' }}
                  className="group relative w-56 cursor-pointer overflow-hidden rounded-2xl border border-bronze/50 bg-gradient-to-br from-[#1C2220] via-[#101413] to-[#080A09] p-4 text-left text-ivory shadow-2xl"
                >
                  <div className="metallic-shimmer pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-bronze/25 to-transparent" />

                  <div className="relative flex items-center justify-between">
                    <div>
                      <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-bronze">
                        COLLAR HANG TAG
                      </p>
                      <p className="font-editorial mt-0.5 text-sm font-extrabold text-white">
                        ATELIER 01
                      </p>
                    </div>
                    <div className="relative flex h-9 w-9 items-center justify-center">
                      <motion.span
                        key={`r1-${rippleKey}`}
                        initial={{ scale: 0.6, opacity: 0.85 }}
                        animate={{ scale: 2.4, opacity: 0 }}
                        transition={{ duration: 1.4, ease: 'easeOut' }}
                        className="pointer-events-none absolute inset-0 rounded-full border border-bronze"
                      />
                      <motion.span
                        key={`r2-${rippleKey}`}
                        initial={{ scale: 0.6, opacity: 0.7 }}
                        animate={{ scale: 2.8, opacity: 0 }}
                        transition={{
                          duration: 1.6,
                          delay: 0.2,
                          ease: 'easeOut',
                        }}
                        className="pointer-events-none absolute inset-0 rounded-full border border-sage/80"
                      />
                      <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-bronze/20 text-bronze ring-1 ring-bronze/50">
                        <Wifi className="h-3.5 w-3.5 rotate-90" />
                      </span>
                    </div>
                  </div>

                  <div className="relative mt-3.5 flex items-center justify-between border-t border-white/10 pt-2.5">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-ivory/80">
                      <Cpu className="h-3 w-3 text-bronze" />
                      NTAG215 · AT-001
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-bronze px-2 py-0.5 font-mono text-[9px] font-extrabold text-obsidian">
                      <Radio className="h-2.5 w-2.5" />
                      TAP
                    </span>
                  </div>
                </motion.button>
              </div>

              {/* Gliding Smartphone Indicator when Scanning */}
              <AnimatePresence>
                {state === 'scanning' && (
                  <motion.div
                    initial={{ x: 64, y: 24, opacity: 0, rotate: 8 }}
                    animate={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
                    exit={{ x: 40, opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="absolute bottom-3 right-4 z-20 inline-flex items-center gap-2 rounded-xl border border-bronze/50 bg-obsidian/95 px-3 py-2 text-[11px] font-semibold text-white shadow-xl"
                  >
                    <Smartphone className="h-4 w-4 text-bronze" />
                    <span>Reading collar tag…</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Live Verified Passport Output */}
            <div className="p-5">
              <AnimatePresence mode="wait">
                {state === 'scanning' ? (
                  <motion.div
                    key="scanning"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="relative flex h-[116px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black/50 text-center"
                  >
                    <div className="scan-beam pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-transparent via-bronze/35 to-transparent" />
                    <Wifi className="h-5 w-5 rotate-90 text-bronze" />
                    <p className="mt-2 font-mono text-xs text-ivory/80">
                      Verifying SHA-256 tag token…
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key={state}
                    initial={{ opacity: 0, y: 14, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="rounded-2xl bg-ivory p-4 text-obsidian"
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

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <div>
                        <p className="font-editorial text-base font-extrabold text-obsidian">
                          Heavyweight Tee
                        </p>
                        <p className="font-mono text-[10px] text-slate-ink">
                          REF AT-001 · EDITION 01/50 · DEMO
                        </p>
                      </div>
                      <Link
                        href="/demo"
                        className="inline-flex items-center gap-1 rounded-lg bg-obsidian px-3 py-1.5 text-[11px] font-semibold text-ivory hover:bg-obsidian-soft"
                      >
                        Preview
                        <ExternalLink className="h-3 w-3 text-bronze" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* State Switcher */}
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
                <button
                  type="button"
                  onClick={triggerTap}
                  className="font-mono text-[10px] font-semibold text-bronze hover:underline"
                >
                  Replay tap
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
