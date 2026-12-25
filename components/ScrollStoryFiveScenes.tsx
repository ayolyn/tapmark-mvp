'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Radio,
  RotateCcw,
  Scissors,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wifi,
} from 'lucide-react';

const SCENES = [
  { id: 'made', num: '01', label: 'Made' },
  { id: 'dropped', num: '02', label: 'Dropped' },
  { id: 'worn', num: '03', label: 'Worn' },
  { id: 'tapped', num: '04', label: 'Tapped' },
  { id: 'remembered', num: '05', label: 'Remembered' },
] as const;

export default function ScrollStoryFiveScenes() {
  const [activeScene, setActiveScene] = useState(0);
  const [seen, setSeen] = useState<Record<number, boolean>>({ 0: true });
  const [countdown, setCountdown] = useState(3);
  const [soldOut, setSoldOut] = useState(false);
  const [tappedNow, setTappedNow] = useState(false);

  const refs = useRef<(HTMLDivElement | null)[]>([]);

  // Observe each of the 5 scenes as the user scrolls
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.getAttribute('data-scene-idx'));
          if (entry.isIntersecting) {
            setActiveScene(idx);
            setSeen((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
          }
        });
      },
      { threshold: 0.35 }
    );

    refs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Scene 02 countdown trigger when scrolled into view
  useEffect(() => {
    if (!seen[1] || soldOut) return;
    if (countdown <= 0) {
      const done = setTimeout(() => setSoldOut(true), 220);
      return () => clearTimeout(done);
    }
    const timer = setTimeout(() => setCountdown((c) => c - 1), 650);
    return () => clearTimeout(timer);
  }, [seen, countdown, soldOut]);

  function replayDrop() {
    setSoldOut(false);
    setCountdown(3);
  }

  function triggerTap() {
    setTappedNow(true);
    setTimeout(() => setTappedNow(false), 1800);
  }

  return (
    <section
      id="story"
      className="film-grain relative border-t border-white/10 bg-obsidian py-20 text-ivory sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Story Intro Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="sticker -rotate-2 rounded-full border border-bronze/40 bg-bronze/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-bronze">
                Edition 01 / 50 · Fictional Demo
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-ivory/60">
                EKO FORM STUDIO · EKO-001
              </span>
            </div>

            <h2 className="font-editorial mt-5 text-3xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-5xl">
              One numbered tee.
              <span className="block text-bronze">Five Lagos moments.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-ivory/70">
            Follow a single heavyweight tee from sewing table to street night—and
            see why every physical drop deserves a living digital record.
          </p>
        </div>

        {/* Sticky Scene Progress Bar (Mobile & Desktop) */}
        <div className="sticky top-16 z-30 -mx-4 mt-10 border-y border-white/10 bg-obsidian/90 px-4 py-3 backdrop-blur-md sm:mx-0 sm:rounded-2xl sm:border">
          <div className="flex items-center justify-between gap-2 overflow-x-auto">
            {SCENES.map((scene, idx) => {
              const active = activeScene === idx;
              return (
                <a
                  key={scene.id}
                  href={`#scene-${scene.id}`}
                  className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-bronze text-obsidian shadow-sm'
                      : 'text-ivory/60 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span className="font-mono text-[10px] font-bold">
                    {scene.num}
                  </span>
                  <span>{scene.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        {/* 5-Scene Vertical Narrative */}
        <div className="mt-12 space-y-12 sm:space-y-16">
          {/* SCENE 01 — MADE */}
          <div
            id="scene-made"
            data-scene-idx={0}
            ref={(el) => {
              refs.current[0] = el;
            }}
            className={`grid grid-cols-1 items-center gap-8 rounded-3xl border border-white/10 bg-obsidian-soft/90 p-6 transition-all duration-700 sm:p-10 lg:grid-cols-12 ${
              seen[0] ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-bold text-bronze">
                  SCENE 01 / MADE
                </span>
                <span className="sticker rotate-2 rounded-md bg-sage/20 px-2 py-0.5 font-mono text-[10px] font-bold text-sage">
                  300GSM HEAVY
                </span>
              </div>
              <h3 className="font-editorial mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                Thread and stitching come together.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ivory/75">
                Before the drop even hits Instagram, an NTAG215 woven label is
                stitched inside the collar and linked to edition{' '}
                <span className="font-mono font-bold text-bronze">01/50</span>{' '}
                inside your TapMark workspace.
              </p>
              <div className="mt-5 flex flex-wrap gap-2 text-[11px] font-mono text-ivory/70">
                <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
                  Ref: EKO-001
                </span>
                <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
                  Chip: NTAG215
                </span>
                <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
                  Status: Registered
                </span>
              </div>
            </div>

            {/* Animated SVG Thread & Collar Stitch Visual */}
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-2xl border border-bronze/25 bg-gradient-to-br from-[#1A201E] via-obsidian to-[#0A0C0B] p-6 sm:p-8">
                <div className="flex items-center justify-between text-[11px] font-mono text-ivory/55">
                  <span className="inline-flex items-center gap-1.5">
                    <Scissors className="h-3.5 w-3.5 text-bronze" />
                    ATELIER STITCH SEQUENCE
                  </span>
                  <span>01 / 50</span>
                </div>

                <svg
                  viewBox="0 0 460 190"
                  className="mt-4 h-44 w-full"
                  role="img"
                  aria-label="Animated thread stitching a woven NFC garment label"
                >
                  {/* Garment weave grid */}
                  <defs>
                    <pattern
                      id="cottonWeave"
                      width="14"
                      height="14"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 14 0 L 0 0 0 14"
                        fill="none"
                        stroke="rgba(255,255,255,0.045)"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect
                    x="10"
                    y="12"
                    width="440"
                    height="166"
                    rx="16"
                    fill="url(#cottonWeave)"
                    stroke="rgba(255,255,255,0.08)"
                  />

                  {/* Animated gold thread lines */}
                  <path
                    d="M 28 46 Q 130 22, 230 46 T 432 46"
                    fill="none"
                    stroke="#C5A46D"
                    strokeWidth="2.2"
                    strokeDasharray="6 5"
                    className={seen[0] ? 'stitch-draw' : ''}
                  />
                  <path
                    d="M 28 148 Q 130 172, 230 148 T 432 148"
                    fill="none"
                    stroke="#B7C6B0"
                    strokeWidth="2"
                    strokeDasharray="6 5"
                    className={seen[0] ? 'stitch-draw' : ''}
                  />

                  {/* Woven NFC Neck Label */}
                  <rect
                    x="130"
                    y="52"
                    width="200"
                    height="86"
                    rx="12"
                    fill="#101413"
                    stroke="#C5A46D"
                    strokeWidth="1.5"
                  />
                  {/* Corner tack stitches */}
                  <line x1="142" y1="64" x2="152" y2="64" stroke="#C5A46D" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="308" y1="64" x2="318" y2="64" stroke="#C5A46D" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="142" y1="126" x2="152" y2="126" stroke="#C5A46D" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="308" y1="126" x2="318" y2="126" stroke="#C5A46D" strokeWidth="2.5" strokeLinecap="round" />

                  <text
                    x="230"
                    y="84"
                    textAnchor="middle"
                    fill="#C5A46D"
                    fontSize="10"
                    fontFamily="monospace"
                    letterSpacing="3"
                  >
                    EKO FORM · LAGOS
                  </text>
                  <text
                    x="230"
                    y="108"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="18"
                    fontWeight="800"
                    fontFamily="sans-serif"
                  >
                    EDITION 01 / 50
                  </text>
                  <text
                    x="230"
                    y="125"
                    textAnchor="middle"
                    fill="#B7C6B0"
                    fontSize="9"
                    fontFamily="monospace"
                  >
                    TAP NECK LABEL · NTAG215
                  </text>
                </svg>
              </div>
            </div>
          </div>

          {/* SCENE 02 — DROPPED */}
          <div
            id="scene-dropped"
            data-scene-idx={1}
            ref={(el) => {
              refs.current[1] = el;
            }}
            className={`grid grid-cols-1 items-center gap-8 rounded-3xl border border-white/10 bg-obsidian-soft/90 p-6 transition-all duration-700 sm:p-10 lg:grid-cols-12 ${
              seen[1] ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <div className="order-2 lg:order-1 lg:col-span-7">
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#191513] via-obsidian to-[#0B0D0C] p-6 sm:p-8">
                <div className="flex items-center justify-between text-[11px] font-mono text-ivory/60">
                  <span>NIGHT SHIFT CAPSULE · 50 UNITS</span>
                  <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px]">
                    DEMO SIMULATION
                  </span>
                </div>

                {/* Countdown display */}
                <div className="mt-6 flex items-center justify-center gap-3 font-mono sm:gap-5">
                  {[
                    { label: 'HRS', val: '00' },
                    { label: 'MIN', val: '00' },
                    { label: 'SEC', val: `0${Math.max(countdown, 0)}` },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="flex min-w-[78px] flex-col items-center rounded-2xl border border-white/10 bg-white/5 px-4 py-4 sm:min-w-[98px]"
                    >
                      <span className="font-editorial text-3xl font-extrabold text-white sm:text-4xl">
                        {unit.val}
                      </span>
                      <span className="mt-1 text-[10px] tracking-[0.2em] text-ivory/50">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Animated SOLD OUT Stamp Slam */}
                {soldOut && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-obsidian/45 backdrop-blur-[1px]">
                    <div className="stamp-slam sticker rounded-2xl border-2 border-ember bg-ember/95 px-7 py-3 text-center text-white shadow-2xl">
                      <p className="font-editorial text-2xl font-extrabold uppercase tracking-[0.18em] sm:text-3xl">
                        SOLD OUT
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-white/90">
                        50 / 50 CLAIMED · DEMO
                      </p>
                    </div>
                  </div>
                )}

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-ivory/60">
                  <span>All 50 tag URLs pre-registered before launch</span>
                  <button
                    type="button"
                    onClick={replayDrop}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[11px] font-semibold text-bronze hover:bg-white/10"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Replay
                  </button>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-bold text-bronze">
                  SCENE 02 / DROPPED
                </span>
                <span className="sticker -rotate-2 rounded-md bg-ember/20 px-2 py-0.5 font-mono text-[10px] font-bold text-ember">
                  LIMITED RUN
                </span>
              </div>
              <h3 className="font-editorial mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                Blink and e don go.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ivory/75">
                Your 50-piece drop sells out in minutes. Every buyer receives a
                numbered physical tee whose digital record is already live—no
                spreadsheets, no manual setup after checkout.
              </p>
            </div>
          </div>

          {/* SCENE 03 — WORN */}
          <div
            id="scene-worn"
            data-scene-idx={2}
            ref={(el) => {
              refs.current[2] = el;
            }}
            className={`rounded-3xl border border-white/10 bg-obsidian-soft/90 p-6 transition-all duration-700 sm:p-10 ${
              seen[2] ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-bold text-bronze">
                    SCENE 03 / WORN
                  </span>
                  <span className="sticker rotate-1 rounded-md bg-bronze/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-bronze">
                    NO BE AUDIO DRIP
                  </span>
                </div>
                <h3 className="font-editorial mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Party. Campus. Street.
                </h3>
              </div>
              <p className="max-w-md text-sm text-ivory/70">
                Tee <span className="font-mono font-bold text-bronze">01/50</span>{' '}
                moves through the city—every room it enters becomes a live touchpoint
                for your brand.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {[
                {
                  time: '10:45 PM',
                  place: 'VI Rooftop Party',
                  vibe: 'Low lights, loud bass. Someone asks where the tee is from.',
                  badge: 'NIGHT 01',
                  gradient: 'from-ember/25 via-obsidian to-obsidian',
                  delay: 'delay-75',
                },
                {
                  time: '01:20 PM',
                  place: 'Campus Walkway',
                  vibe: 'Heavy 300gsm silhouette holds structure under Lagos sun.',
                  badge: 'DAY 02',
                  gradient: 'from-sage/20 via-obsidian to-obsidian',
                  delay: 'delay-150',
                },
                {
                  time: '11:55 PM',
                  place: 'Lekki Street Pop-Up',
                  vibe: 'A quick phone tap turns curiosity into a new follower.',
                  badge: 'NIGHT 03',
                  gradient: 'from-bronze/25 via-obsidian to-obsidian',
                  delay: 'delay-200',
                },
              ].map((stop) => (
                <div
                  key={stop.place}
                  className={`rounded-2xl border border-white/10 bg-gradient-to-b ${stop.gradient} p-5 transition duration-500 hover:-translate-y-1 hover:border-bronze/50 ${stop.delay}`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-bronze">{stop.time}</span>
                    <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] text-ivory/80">
                      {stop.badge}
                    </span>
                  </div>
                  <div className="mt-5 flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-bronze" />
                    <h4 className="font-editorial text-lg font-bold text-white">
                      {stop.place}
                    </h4>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-ivory/70">
                    {stop.vibe}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* SCENE 04 — TAPPED */}
          <div
            id="scene-tapped"
            data-scene-idx={3}
            ref={(el) => {
              refs.current[3] = el;
            }}
            className={`grid grid-cols-1 items-center gap-8 rounded-3xl border border-bronze/30 bg-gradient-to-br from-obsidian-soft via-obsidian to-[#141A17] p-6 transition-all duration-700 sm:p-10 lg:grid-cols-12 ${
              seen[3] ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-bold text-bronze">
                  SCENE 04 / TAPPED
                </span>
                <span className="sticker -rotate-2 rounded-md bg-bronze px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-obsidian">
                  TAP AM
                </span>
              </div>
              <h3 className="font-editorial mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                Phone touches tag. Page opens.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ivory/75">
                No app to download. No QR code to squint at in a dark club. Any
                modern iPhone or Android reads the woven NTAG215 chip and opens
                the digital garment passport in Safari or Chrome.
              </p>
              <button
                type="button"
                onClick={triggerTap}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-bronze px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-obsidian transition hover:bg-bronze/90"
              >
                <Radio className="h-4 w-4" />
                {tappedNow ? 'Signal received!' : 'Tap am now'}
              </button>
            </div>

            <div className="lg:col-span-7">
              <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-obsidian px-6 py-10 text-center">
                {/* Animated Phone Approaching Tag */}
                <div className="phone-tap-glide relative z-20 flex items-center gap-2 rounded-2xl border border-white/20 bg-obsidian-muted px-4 py-2.5 shadow-xl">
                  <Smartphone className="h-5 w-5 text-bronze" />
                  <div className="text-left">
                    <p className="font-mono text-[10px] text-ivory/60">
                      NFC READER ACTIVE
                    </p>
                    <p className="text-xs font-bold text-white">
                      {tappedNow ? 'Opening /p/eko-01…' : 'Hold near neck label'}
                    </p>
                  </div>
                </div>

                {/* Multi-ring NFC Ripple Emitter */}
                <div className="relative my-6 flex h-24 w-24 items-center justify-center">
                  <span className="nfc-ripple pointer-events-none absolute inset-0 rounded-full border-2 border-bronze/75" />
                  <span className="nfc-ripple-delay-1 pointer-events-none absolute inset-0 rounded-full border-2 border-sage/55" />
                  <span className="nfc-ripple-delay-2 pointer-events-none absolute inset-0 rounded-full border border-bronze/40" />
                  <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-bronze text-obsidian shadow-lg">
                    <Wifi className="h-6 w-6 rotate-90" />
                  </div>
                </div>

                {/* Woven Tag Pill */}
                <div className="relative z-20 rounded-xl border border-bronze/40 bg-obsidian-soft px-5 py-2.5 font-mono text-xs text-ivory">
                  EKO FORM · <span className="font-bold text-bronze">01/50</span>{' '}
                  · NTAG215
                </div>

                {tappedNow && (
                  <div className="animate-fade-up mt-4 inline-flex items-center gap-1.5 rounded-full bg-sage/25 px-3.5 py-1.5 text-xs font-semibold text-sage">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Registry link resolved in 0.4s (Demo)
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* SCENE 05 — REMEMBERED */}
          <div
            id="scene-remembered"
            data-scene-idx={4}
            ref={(el) => {
              refs.current[4] = el;
            }}
            className={`grid grid-cols-1 items-center gap-8 rounded-3xl border border-white/10 bg-obsidian-soft/90 p-6 transition-all duration-700 sm:p-10 lg:grid-cols-12 ${
              seen[4] ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-bold text-bronze">
                  SCENE 05 / REMEMBERED
                </span>
                <span className="sticker rotate-2 rounded-md bg-sage/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-sage">
                  ARCHIVE RECORD
                </span>
              </div>
              <h3 className="font-editorial mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                This one get story.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ivory/75">
                Months later, the buyer—or a collector—still taps the tee to read
                the edition number, designer&apos;s note, care instructions, and
                jump straight to your Linktree or next drop.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/demo"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-bold text-obsidian transition hover:bg-ivory"
                >
                  Open full tap page demo
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 rounded-xl border border-bronze/45 bg-bronze/15 px-5 py-3 text-xs font-bold text-bronze transition hover:bg-bronze/25"
                >
                  Create your own
                </Link>
              </div>
            </div>

            {/* Unfolded Passport Preview */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-hairline/20 bg-ivory p-5 text-obsidian shadow-2xl sm:p-6">
                <div className="flex items-center justify-between border-b border-hairline pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-obsidian font-editorial text-xs font-extrabold text-bronze">
                      EF
                    </div>
                    <div>
                      <p className="font-editorial text-sm font-extrabold uppercase tracking-tight">
                        EKO FORM STUDIO
                      </p>
                      <p className="text-[11px] text-slate-ink">
                        Night Shift Capsule · Demo Record
                      </p>
                    </div>
                  </div>
                  <span className="sticker -rotate-2 rounded-lg bg-obsidian px-2.5 py-1 font-mono text-xs font-bold text-bronze">
                    01 / 50
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2 rounded-xl border border-sage bg-sage/30 px-3.5 py-2.5 text-xs font-semibold text-sage-deep">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  Registered in product database (NTAG215 · Demo)
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-hairline bg-white p-3.5">
                    <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-bronze-dark">
                      <Sparkles className="h-3 w-3" />
                      Designer&apos;s Note
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-obsidian/85">
                      &ldquo;Cut for warm Lagos nights and loud rooms. Every
                      stitch on this 50-piece run carries our archive mark.&rdquo;
                    </p>
                  </div>

                  <div className="rounded-xl border border-hairline bg-white p-3.5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-sage-deep">
                      Care Tips
                    </p>
                    <ul className="mt-1.5 space-y-1 text-xs text-obsidian/85">
                      <li>• Cold wash inside-out</li>
                      <li>• Air dry in shade</li>
                      <li>• Do not iron directly over NFC label</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
