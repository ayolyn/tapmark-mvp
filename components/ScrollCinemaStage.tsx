'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Sparkles,
  Wifi,
} from 'lucide-react';

/**
 * Scroll-scrubbed pinned cinema stage (Blender/Apple-style product film).
 * Every pixel of vertical scroll drives the 3D collar tag, approaching phone,
 * concentric NFC ripple burst, and unfolding verification passport smoothly.
 */
export default function ScrollCinemaStage() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Buttery spring damping so mouse-wheel ticks and phone flicks feel like a 60fps video
  const progress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.35,
  });

  // --- Scene 1 → 3: Physical 3D NFC Collar Tag transforms ---
  const tagScale = useTransform(progress, [0, 0.25, 0.55, 0.82], [1.08, 1.0, 0.94, 0.78]);
  const tagX = useTransform(progress, [0, 0.28, 0.55, 0.82], ['0%', '-24%', '-34%', '-48%']);
  const tagY = useTransform(progress, [0, 0.28, 0.55, 0.85], ['-4%', '0%', '2%', '-8%']);
  const tagRotateY = useTransform(progress, [0, 0.28, 0.55, 0.85], [-18, 4, 22, 32]);
  const tagRotateX = useTransform(progress, [0, 0.28, 0.55], [12, 4, 0]);
  const tagRotateZ = useTransform(progress, [0, 0.3, 0.55], [-4, 0, -5]);
  const tagOpacity = useTransform(progress, [0, 0.62, 0.82], [1, 1, 0.18]);
  const tagSheenX = useTransform(progress, [0, 0.6], ['-120%', '220%']);

  // --- Scene 2 → 3: Approaching Matte-Black Smartphone transforms ---
  const phoneX = useTransform(progress, [0.16, 0.44, 0.68, 0.88], ['95%', '18%', '0%', '0%']);
  const phoneY = useTransform(progress, [0.16, 0.44, 0.68, 0.9], ['18%', '2%', '0%', '-2%']);
  const phoneScale = useTransform(progress, [0.16, 0.46, 0.72, 0.95], [0.82, 0.94, 1.04, 1.08]);
  const phoneRotateZ = useTransform(progress, [0.16, 0.44, 0.68], [11, -3, 0]);
  const phoneRotateY = useTransform(progress, [0.16, 0.46, 0.72], [-22, -8, 0]);
  const phoneOpacity = useTransform(progress, [0.15, 0.3, 0.95], [0, 1, 1]);

  // --- Scene 2: Concentric NFC Contact Ripple Burst (peaks right around 0.46–0.58) ---
  const ripple1Scale = useTransform(progress, [0.38, 0.62], [0.4, 3.2]);
  const ripple1Opacity = useTransform(progress, [0.38, 0.48, 0.62], [0, 0.9, 0]);
  const ripple2Scale = useTransform(progress, [0.42, 0.66], [0.4, 3.6]);
  const ripple2Opacity = useTransform(progress, [0.42, 0.52, 0.66], [0, 0.7, 0]);

  // --- Scene 3: Unfolding Verification Screen inside the Smartphone ---
  const screenIdleOpacity = useTransform(progress, [0.3, 0.5, 0.58], [1, 1, 0]);
  const screenVerifiedOpacity = useTransform(progress, [0.54, 0.66], [0, 1]);
  const screenVerifiedY = useTransform(progress, [0.54, 0.68], [24, 0]);
  const screenLinksOpacity = useTransform(progress, [0.68, 0.8], [0, 1]);
  const screenLinksY = useTransform(progress, [0.68, 0.8], [18, 0]);

  // --- Scene Captions Crossfades ---
  const cap1Opacity = useTransform(progress, [0, 0.2, 0.3], [1, 1, 0]);
  const cap1Y = useTransform(progress, [0, 0.2, 0.3], [0, 0, -24]);

  const cap2Opacity = useTransform(progress, [0.28, 0.38, 0.54, 0.64], [0, 1, 1, 0]);
  const cap2Y = useTransform(progress, [0.28, 0.38, 0.54, 0.64], [24, 0, 0, -24]);

  const cap3Opacity = useTransform(progress, [0.62, 0.74, 1], [0, 1, 1]);
  const cap3Y = useTransform(progress, [0.62, 0.74], [24, 0]);

  // Ambient spotlight following the action
  const glowX = useTransform(progress, [0, 0.5, 1], ['35%', '52%', '50%']);
  const glowScale = useTransform(progress, [0, 0.5, 1], [1, 1.35, 1.1]);

  return (
    <section
      ref={containerRef}
      className="relative h-[300vh] bg-[#070908] text-ivory"
      aria-label="Scroll-driven NFC collar tag to smartphone verification sequence"
    >
      {/* Sticky Full-Viewport Cinema Stage */}
      <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden pt-16">
        {/* Dynamic Studio Light */}
        <motion.div
          aria-hidden="true"
          style={{ left: glowX, scale: glowScale }}
          className="pointer-events-none absolute top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-bronze/15 blur-[130px]"
        />

        {/* Subtle Architectural Grid Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />

        {/* Center 3D Choreography Stage */}
        <div
          className="relative mx-auto flex w-full max-w-6xl flex-1 items-center justify-center px-5"
          style={{ perspective: '1400px' }}
        >
          {/* 1. 3D Physical Matte-Obsidian Collar Hang Tag */}
          <motion.div
            style={{
              x: tagX,
              y: tagY,
              scale: tagScale,
              rotateY: tagRotateY,
              rotateX: tagRotateX,
              rotateZ: tagRotateZ,
              opacity: tagOpacity,
              transformStyle: 'preserve-3d',
            }}
            className="relative z-10 flex flex-col items-center"
          >
            {/* Woven Collar Cord Loop */}
            <div className="h-10 w-[2px] rounded-full bg-gradient-to-b from-transparent via-bronze/75 to-bronze" />

            <div className="relative w-56 overflow-hidden rounded-[1.4rem] border border-bronze/50 bg-gradient-to-br from-[#202623] via-[#101413] to-[#080A09] p-6 shadow-[0_40px_100px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.12)] sm:w-64 sm:p-7">
              {/* Scroll-driven metallic light sweep */}
              <motion.div
                style={{ x: tagSheenX }}
                className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-bronze/25 to-transparent"
              />

              {/* Brass Grommet Eyelet */}
              <div className="mx-auto mb-5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-bronze/85 bg-[#070908] shadow-inner" />

              <div className="flex items-center justify-between">
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.26em] text-bronze">
                  TAPMARK · SMART TAG
                </p>
                <span className="font-mono text-[9px] text-ivory/45">
                  01/50
                </span>
              </div>
              <p className="font-editorial mt-2 text-2xl font-extrabold tracking-tight text-white">
                ATELIER 01
              </p>
              <p className="mt-1 font-mono text-[10px] text-ivory/55">
                TAP PHONE TO VERIFY
              </p>

              {/* Embedded NFC Chip Mark */}
              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-4">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-10 items-center justify-center rounded-lg border border-bronze/50 bg-bronze/15">
                    <Cpu className="h-4 w-4 text-bronze" />
                  </span>
                  <span className="font-mono text-[10px] font-bold text-ivory/85">
                    NTAG215
                  </span>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-bronze/45 bg-bronze/15 text-bronze">
                  <Wifi className="h-4 w-4 rotate-90" />
                </span>
              </div>
            </div>
          </motion.div>

          {/* 2. Scroll-Scrubbed Concentric NFC Ripple Burst at Contact Point */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
            <motion.div
              style={{ scale: ripple1Scale, opacity: ripple1Opacity }}
              className="h-32 w-32 rounded-full border-2 border-bronze shadow-[0_0_40px_rgba(197,164,109,0.5)]"
            />
            <motion.div
              style={{ scale: ripple2Scale, opacity: ripple2Opacity }}
              className="absolute inset-0 h-32 w-32 rounded-full border-2 border-sage/80"
            />
          </div>

          {/* 3. Approaching Sleek Matte-Black Smartphone */}
          <motion.div
            style={{
              x: phoneX,
              y: phoneY,
              scale: phoneScale,
              rotateZ: phoneRotateZ,
              rotateY: phoneRotateY,
              opacity: phoneOpacity,
              transformStyle: 'preserve-3d',
            }}
            className="absolute z-30 w-[250px] overflow-hidden rounded-[2.6rem] border-[6px] border-[#262D2A] bg-[#0B0E0D] shadow-[0_40px_110px_rgba(0,0,0,0.9)] sm:w-[278px]"
          >
            {/* Dynamic Island */}
            <div className="mx-auto mt-3 h-5 w-20 rounded-full bg-black" />

            {/* Phone Screen Canvas */}
            <div className="relative h-[400px] p-4 sm:h-[430px]">
              {/* State A: NFC Contact Prompt (before tap completes) */}
              <motion.div
                style={{ opacity: screenIdleOpacity }}
                className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-bronze/50 bg-bronze/15 text-bronze">
                  <Wifi className="h-7 w-7 rotate-90" />
                </div>
                <p className="font-editorial mt-5 text-base font-bold text-white">
                  Hold near collar tag
                </p>
                <p className="mt-1 font-mono text-[10px] text-ivory/50">
                  READING NTAG215…
                </p>
              </motion.div>

              {/* State B: Verified TAPMARK Garment Passport (unfolds on scroll!) */}
              <motion.div
                style={{ opacity: screenVerifiedOpacity, y: screenVerifiedY }}
                className="relative flex h-full flex-col justify-between rounded-2xl bg-ivory p-4 text-obsidian"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-hairline pb-3">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-obsidian font-editorial text-[10px] font-extrabold text-bronze">
                        A1
                      </span>
                      <span className="font-editorial text-xs font-extrabold uppercase tracking-tight">
                        ATELIER 01
                      </span>
                    </div>
                    <span className="font-mono text-[10px] font-bold text-bronze-dark">
                      01/50
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-2 rounded-xl border border-sage bg-sage/35 px-3 py-2 text-[11px] font-semibold text-sage-deep">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    Registered in database
                  </div>

                  {/* Real Garment Thumbnail */}
                  <div className="relative mt-3 h-28 overflow-hidden rounded-xl bg-obsidian">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/photos/black-tees.jpg"
                      alt="Heavyweight Cotton Tee"
                      className="h-full w-full object-cover opacity-85"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute bottom-2.5 left-3 text-white">
                      <p className="font-editorial text-sm font-extrabold">
                        Heavyweight Tee
                      </p>
                      <p className="font-mono text-[9px] text-bronze">
                        REF AT-001 · DEMO
                      </p>
                    </div>
                  </div>
                </div>

                {/* Staggered Brand Links & Care Reveal */}
                <motion.div
                  style={{ opacity: screenLinksOpacity, y: screenLinksY }}
                  className="mt-3 space-y-1.5"
                >
                  <div className="flex items-center justify-between rounded-xl bg-obsidian px-3 py-2 text-[11px] font-semibold text-ivory">
                    <span>Brand Linktree / Store</span>
                    <ExternalLink className="h-3 w-3 text-bronze" />
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-hairline bg-white px-3 py-2 text-[11px] font-medium text-obsidian">
                    <span className="inline-flex items-center gap-1">
                      <Sparkles className="h-3 w-3 text-bronze-dark" />
                      Care &amp; Brand Story
                    </span>
                    <span className="font-mono text-[9px] text-slate-ink">
                      VIEW
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Synchronized Editorial Captions + Scroll Progress Bar */}
        <div className="relative z-40 mx-auto w-full max-w-6xl px-5 pb-7 sm:px-8 sm:pb-9">
          <div className="relative flex min-h-[108px] flex-col justify-end sm:flex-row sm:items-end sm:justify-between">
            {/* Crossfading Scene Headlines */}
            <div className="relative min-h-[108px] w-full max-w-xl sm:min-h-[124px]">
              <motion.div
                style={{ opacity: cap1Opacity, y: cap1Y }}
                className="absolute inset-x-0 bottom-0 pb-1"
              >
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-bronze">
                  01 · COLLAR TAG
                </p>
                <h1 className="font-editorial mt-1.5 text-2xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[2.85rem]">
                  One tap at the collar.
                </h1>
              </motion.div>

              <motion.div
                style={{ opacity: cap2Opacity, y: cap2Y }}
                className="pointer-events-none absolute inset-x-0 bottom-0 pb-1"
              >
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-bronze">
                  02 · INSTANT NFC
                </p>
                <h2 className="font-editorial mt-1.5 text-2xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[2.85rem]">
                  Phone meets tag. Zero app.
                </h2>
              </motion.div>

              <motion.div
                style={{ opacity: cap3Opacity, y: cap3Y }}
                className="pointer-events-none absolute inset-x-0 bottom-0 pb-1"
              >
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-sage">
                  03 · DIGITAL IDENTITY
                </p>
                <h2 className="font-editorial mt-1.5 text-2xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[2.85rem]">
                  Verified page &amp; brand links.
                </h2>
              </motion.div>
            </div>

            {/* Persistent Clean CTAs */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:mt-0">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-full bg-bronze px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-obsidian transition hover:bg-bronze/90"
              >
                Start free
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/demo"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/10"
              >
                Interactive demo
              </Link>
            </div>
          </div>

          {/* Sleek Scrubbed Progress Track */}
          <div className="mt-5 flex items-center gap-3">
            <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/15">
              <motion.div
                style={{ scaleX: progress, transformOrigin: 'left' }}
                className="h-full w-full bg-bronze"
              />
            </div>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/50">
              Scroll
              <ArrowDown className="h-3 w-3 text-bronze" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
