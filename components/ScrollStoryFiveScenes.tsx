'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  Radio,
  RotateCcw,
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
  const [tapped, setTapped] = useState(false);

  const refs = useRef<(HTMLElement | null)[]>([]);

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

  useEffect(() => {
    if (!seen[1] || soldOut) return;
    if (countdown <= 0) {
      const done = setTimeout(() => setSoldOut(true), 240);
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
    setTapped(true);
    setTimeout(() => setTapped(false), 2200);
  }

  return (
    <div id="story" className="relative bg-black text-ivory">
      {/* Floating Minimal Scene Rail */}
      <div className="sticky top-16 z-30 border-y border-white/10 bg-black/80 px-4 py-2.5 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 overflow-x-auto">
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-ivory/45 md:inline">
            EKO FORM · 01/50 · DEMO
          </span>
          <div className="flex items-center gap-1.5 sm:gap-2">
            {SCENES.map((scene, idx) => {
              const active = activeScene === idx;
              return (
                <a
                  key={scene.id}
                  href={`#scene-${scene.id}`}
                  className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-all duration-300 ${
                    active
                      ? 'bg-bronze text-obsidian'
                      : 'text-ivory/55 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span>{scene.num}</span>
                  <span>{scene.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* SLIDE 01 — MADE */}
      <section
        id="scene-made"
        data-scene-idx={0}
        ref={(el) => {
          refs.current[0] = el;
        }}
        className="relative flex min-h-[88svh] items-end overflow-hidden border-b border-white/10"
      >
        {/* Full-Bleed Editorial Photo with Slow Expensive Zoom */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/story/01-made.jpg"
          alt="Macro golden thread stitching a matte-black 01/50 NFC collar label onto a heavyweight tee"
          className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1800ms] ease-out ${
            seen[0] ? 'scale-100' : 'scale-108'
          }`}
        />
        <div className="film-grain pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/25" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-14 pt-28 sm:px-8 sm:pb-20">
          <div
            className={`transition-all duration-700 delay-150 ${
              seen[0] ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
          >
            <span className="sticker -rotate-2 inline-block rounded-md bg-bronze px-3 py-1 font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-obsidian">
              01 · MADE
            </span>
          </div>

          <h2
            className={`font-editorial mt-4 max-w-xl text-4xl font-extrabold leading-[0.98] tracking-tight text-white transition-all duration-700 delay-300 sm:text-6xl ${
              seen[0] ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            Thread &amp; stitch.
          </h2>

          {/* Animated SVG Stitch Line — Visual Cue, No Long Text */}
          <div
            className={`mt-6 flex flex-wrap items-center gap-4 transition-all duration-700 delay-500 ${
              seen[0] ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
          >
            <svg viewBox="0 0 180 14" className="h-3.5 w-40" aria-hidden="true">
              <path
                d="M 2 7 Q 45 2, 90 7 T 178 7"
                fill="none"
                stroke="#C5A46D"
                strokeWidth="2.4"
                strokeDasharray="6 5"
                className={seen[0] ? 'stitch-draw' : ''}
              />
            </svg>
            <span className="rounded-full border border-white/20 bg-black/55 px-3.5 py-1.5 font-mono text-[11px] text-ivory backdrop-blur-md">
              300GSM · NTAG215 INSIDE · 01/50
            </span>
          </div>
        </div>
      </section>

      {/* SLIDE 02 — DROPPED */}
      <section
        id="scene-dropped"
        data-scene-idx={1}
        ref={(el) => {
          refs.current[1] = el;
        }}
        className="relative flex min-h-[88svh] items-end overflow-hidden border-b border-white/10"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/story/02-dropped.jpg"
          alt="Stacked matte-black streetwear collector drop boxes in a Lagos night showroom"
          className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1800ms] ease-out ${
            seen[1] ? 'scale-100' : 'scale-108'
          }`}
        />
        <div className="film-grain pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/25" />

        {/* Center-Right Dramatic Countdown -> SOLD OUT Slam */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-4 md:justify-end md:pr-16">
          <div className="relative flex items-center gap-3 rounded-3xl border border-white/15 bg-black/65 p-5 backdrop-blur-md">
            {[
              { label: 'HR', val: '00' },
              { label: 'MIN', val: '00' },
              { label: 'SEC', val: `0${Math.max(countdown, 0)}` },
            ].map((u) => (
              <div
                key={u.label}
                className="flex w-16 flex-col items-center rounded-xl border border-white/10 bg-white/5 py-3 font-mono sm:w-20"
              >
                <span className="font-editorial text-2xl font-extrabold text-white sm:text-3xl">
                  {u.val}
                </span>
                <span className="text-[9px] tracking-[0.2em] text-ivory/55">
                  {u.label}
                </span>
              </div>
            ))}

            {soldOut && (
              <div className="stamp-slam sticker absolute inset-0 flex flex-col items-center justify-center rounded-3xl border-2 border-ember bg-ember/95 text-white">
                <span className="font-editorial text-2xl font-extrabold uppercase tracking-[0.18em] sm:text-3xl">
                  SOLD OUT
                </span>
                <span className="font-mono text-[10px] tracking-widest text-white/90">
                  50 / 50 · DEMO
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-14 pt-28 sm:px-8 sm:pb-20">
          <div
            className={`transition-all duration-700 delay-150 ${
              seen[1] ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
          >
            <span className="sticker rotate-2 inline-block rounded-md bg-ember px-3 py-1 font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-white">
              02 · DROPPED
            </span>
          </div>

          <h2
            className={`font-editorial mt-4 max-w-xl text-4xl font-extrabold leading-[0.98] tracking-tight text-white transition-all duration-700 delay-300 sm:text-6xl ${
              seen[1] ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            Blink. E don go.
          </h2>

          <div
            className={`mt-5 flex items-center gap-3 transition-all duration-700 delay-500 ${
              seen[1] ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
          >
            <span className="rounded-full border border-white/20 bg-black/55 px-3.5 py-1.5 font-mono text-[11px] text-ivory backdrop-blur-md">
              50 PIECES · DEMO SIMULATION
            </span>
            <button
              type="button"
              onClick={replayDrop}
              className="inline-flex items-center gap-1.5 rounded-full border border-bronze/40 bg-black/60 px-3.5 py-1.5 font-mono text-[11px] font-bold text-bronze backdrop-blur-md transition hover:bg-bronze hover:text-obsidian"
            >
              <RotateCcw className="h-3 w-3" />
              Replay
            </button>
          </div>
        </div>
      </section>

      {/* SLIDE 03 — WORN */}
      <section
        id="scene-worn"
        data-scene-idx={2}
        ref={(el) => {
          refs.current[2] = el;
        }}
        className="relative flex min-h-[88svh] items-end overflow-hidden border-b border-white/10"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/story/03-worn.jpg"
          alt="Nigerian Alté creative wearing an oversized heavyweight black streetwear tee in Lagos at night"
          className={`absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[1800ms] ease-out ${
            seen[2] ? 'scale-100' : 'scale-108'
          }`}
        />
        <div className="film-grain pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-14 pt-28 sm:px-8 sm:pb-20">
          <div
            className={`transition-all duration-700 delay-150 ${
              seen[2] ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
          >
            <span className="sticker -rotate-2 inline-block rounded-md bg-white px-3 py-1 font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-obsidian">
              03 · WORN
            </span>
          </div>

          <h2
            className={`font-editorial mt-4 max-w-xl text-4xl font-extrabold leading-[0.98] tracking-tight text-white transition-all duration-700 delay-300 sm:text-6xl ${
              seen[2] ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            No be audio drip.
          </h2>

          {/* Staggered Lagos Route Pills */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            {[
              { label: 'VI Rooftop Party', time: '10:45 PM', delay: 'delay-[450ms]' },
              { label: 'Campus Walkway', time: '01:20 PM', delay: 'delay-[600ms]' },
              { label: 'Lekki Street', time: '11:55 PM', delay: 'delay-[750ms]' },
            ].map((stop) => (
              <div
                key={stop.label}
                className={`inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/60 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition-all duration-700 ${stop.delay} ${
                  seen[2]
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-6 opacity-0'
                }`}
              >
                <MapPin className="h-3.5 w-3.5 text-bronze" />
                <span>{stop.label}</span>
                <span className="font-mono text-[10px] text-ivory/55">
                  {stop.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SLIDE 04 — TAPPED */}
      <section
        id="scene-tapped"
        data-scene-idx={3}
        ref={(el) => {
          refs.current[3] = el;
        }}
        className="relative flex min-h-[88svh] items-end overflow-hidden border-b border-white/10"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/story/04-tapped.jpg"
          alt="Smartphone tapping directly against a woven NFC clothing tag with a warm bronze glow"
          className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1800ms] ease-out ${
            seen[3] ? 'scale-100' : 'scale-108'
          }`}
        />
        <div className="film-grain pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/20" />

        {/* Live Pulsing NFC Ripple Target */}
        <div className="absolute right-8 top-1/3 z-20 sm:right-20 sm:top-1/2 sm:-translate-y-1/2">
          <button
            type="button"
            onClick={triggerTap}
            aria-label="Simulate NFC tap ripple"
            className="group relative flex h-24 w-24 items-center justify-center rounded-full focus:outline-none sm:h-28 sm:w-28"
          >
            <span className="nfc-ripple pointer-events-none absolute inset-0 rounded-full border-2 border-bronze" />
            <span className="nfc-ripple-delay-1 pointer-events-none absolute inset-0 rounded-full border-2 border-sage/75" />
            <span className="nfc-ripple-delay-2 pointer-events-none absolute inset-0 rounded-full border border-bronze/50" />
            <span className="relative flex h-16 w-16 flex-col items-center justify-center rounded-full bg-bronze text-obsidian shadow-2xl transition group-hover:scale-105 sm:h-18 sm:w-18">
              <Wifi className="h-5 w-5 rotate-90" />
              <span className="mt-0.5 font-mono text-[9px] font-extrabold uppercase">
                TAP AM
              </span>
            </span>
          </button>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-14 pt-28 sm:px-8 sm:pb-20">
          <div
            className={`transition-all duration-700 delay-150 ${
              seen[3] ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
          >
            <span className="sticker rotate-2 inline-block rounded-md bg-bronze px-3 py-1 font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-obsidian">
              04 · TAPPED
            </span>
          </div>

          <h2
            className={`font-editorial mt-4 max-w-xl text-4xl font-extrabold leading-[0.98] tracking-tight text-white transition-all duration-700 delay-300 sm:text-6xl ${
              seen[3] ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            Tap am. No app.
          </h2>

          <div
            className={`mt-5 flex flex-wrap items-center gap-3 transition-all duration-700 delay-500 ${
              seen[3] ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
          >
            <button
              type="button"
              onClick={triggerTap}
              className="inline-flex items-center gap-2 rounded-full bg-bronze px-4 py-2 font-mono text-xs font-extrabold uppercase tracking-wider text-obsidian transition hover:bg-bronze/90"
            >
              <Radio className="h-3.5 w-3.5" />
              {tapped ? 'Page opened · /p/eko-01' : 'Tap to ripple'}
            </button>
            {tapped && (
              <span className="animate-fade-up inline-flex items-center gap-1.5 rounded-full bg-sage/25 px-3.5 py-2 font-mono text-xs font-semibold text-sage backdrop-blur-md">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Registered (Demo)
              </span>
            )}
          </div>
        </div>
      </section>

      {/* SLIDE 05 — REMEMBERED */}
      <section
        id="scene-remembered"
        data-scene-idx={4}
        ref={(el) => {
          refs.current[4] = el;
        }}
        className="relative flex min-h-[90svh] items-end overflow-hidden border-b border-white/10"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/story/05-remembered.jpg"
          alt="Folded 01/50 streetwear tee on dark stone beside smartphone showing its digital garment passport"
          className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1800ms] ease-out ${
            seen[4] ? 'scale-100' : 'scale-108'
          }`}
        />
        <div className="film-grain pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/25" />

        <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-end gap-8 px-5 pb-14 pt-28 sm:px-8 sm:pb-20 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div
              className={`transition-all duration-700 delay-150 ${
                seen[4] ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              <span className="sticker -rotate-2 inline-block rounded-md bg-sage px-3 py-1 font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-obsidian">
                05 · REMEMBERED
              </span>
            </div>

            <h2
              className={`font-editorial mt-4 text-4xl font-extrabold leading-[0.98] tracking-tight text-white transition-all duration-700 delay-300 sm:text-6xl ${
                seen[4] ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
            >
              This one get story.
            </h2>

            <div
              className={`mt-6 flex flex-wrap gap-3 transition-all duration-700 delay-500 ${
                seen[4] ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              <Link
                href="/demo"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-obsidian transition hover:bg-ivory"
              >
                Open live tap page
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-full border border-bronze/60 bg-black/55 px-5 py-2.5 text-xs font-bold text-bronze backdrop-blur-md transition hover:bg-bronze hover:text-obsidian"
              >
                Tag your drop
              </Link>
            </div>
          </div>

          {/* Minimal Floating Passport Card (Edition, Designer's Note, Care Tips) */}
          <div
            className={`transition-all duration-700 delay-[600ms] lg:col-span-6 ${
              seen[4] ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            <div className="rounded-3xl border border-white/15 bg-black/75 p-5 text-ivory backdrop-blur-xl sm:p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-bronze font-editorial text-xs font-extrabold text-obsidian">
                    EF
                  </span>
                  <div>
                    <p className="font-editorial text-sm font-extrabold text-white">
                      EKO FORM · NIGHT SHIFT
                    </p>
                    <p className="font-mono text-[10px] text-ivory/55">
                      EKO-001 · DEMO RECORD
                    </p>
                  </div>
                </div>
                <span className="rounded-lg bg-white/10 px-2.5 py-1 font-mono text-xs font-bold text-bronze">
                  01 / 50
                </span>
              </div>

              <div className="mt-4">
                <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-bronze">
                  <Sparkles className="h-3 w-3" />
                  Designer&apos;s Note
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ivory/90">
                  &ldquo;Cut for warm Lagos nights and loud rooms.&rdquo;
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-4 font-mono text-[10px] text-ivory/80">
                <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1">
                  Cold wash inside-out
                </span>
                <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1">
                  Air dry in shade
                </span>
                <span className="rounded-full border border-bronze/35 bg-bronze/15 px-3 py-1 text-bronze">
                  Don&apos;t iron NFC chip
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
