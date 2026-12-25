'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Menu, Radio, X } from 'lucide-react';
import { BRAND } from '@/lib/brand';

const navLinks = [
  { href: '/#story', label: '01/50 Story' },
  { href: '/#platform', label: 'Platform' },
  { href: '/#security', label: 'Honest Tech' },
  { href: '/#pricing', label: 'Pricing' },
  { href: '/resources', label: 'Resources' },
];

export default function SiteHeader({ dark = false }: { dark?: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md ${
        dark
          ? 'border-white/10 bg-obsidian/85 text-ivory'
          : 'border-hairline bg-ivory/90 text-obsidian'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-18 sm:px-6">
        <Link
          href="/"
          className={`flex items-center gap-2.5 font-editorial text-lg font-extrabold tracking-tight ${
            dark ? 'text-white' : 'text-obsidian'
          }`}
        >
          <span
            className={`flex h-8 w-8 items-center justify-center rounded-lg shadow-sm ${
              dark ? 'bg-bronze text-obsidian' : 'bg-obsidian text-bronze'
            }`}
          >
            <Radio className="h-4 w-4" />
          </span>
          <span>
            {BRAND.name}
            <span className="text-bronze">.</span>
          </span>
        </Link>

        <nav
          className={`hidden items-center gap-7 text-sm font-medium md:flex ${
            dark ? 'text-ivory/70' : 'text-slate-ink'
          }`}
        >
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`transition ${
                dark ? 'hover:text-white' : 'hover:text-obsidian'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/demo"
            className={`hidden rounded-lg px-3.5 py-2 text-sm font-medium transition sm:inline-flex ${
              dark
                ? 'text-ivory/80 hover:bg-white/10 hover:text-white'
                : 'text-obsidian hover:bg-ivory-deep'
            }`}
          >
            Tap demo
          </Link>
          <Link
            href="/dashboard"
            className={`hidden items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition sm:inline-flex ${
              dark
                ? 'bg-bronze text-obsidian hover:bg-bronze/90'
                : 'bg-obsidian text-ivory hover:bg-obsidian-soft'
            }`}
          >
            Open workspace
            <ArrowRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition md:hidden ${
              dark
                ? 'border-white/15 bg-white/5 text-white hover:bg-white/10'
                : 'border-hairline bg-white text-obsidian hover:bg-ivory-deep'
            }`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {open && (
        <div
          className={`animate-fade-up border-t px-5 py-5 shadow-2xl md:hidden ${
            dark
              ? 'border-white/10 bg-obsidian-soft text-ivory'
              : 'border-hairline bg-white text-obsidian'
          }`}
        >
          <nav className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                  dark ? 'hover:bg-white/10' : 'hover:bg-ivory'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div
            className={`mt-4 grid grid-cols-2 gap-2.5 border-t pt-4 ${
              dark ? 'border-white/10' : 'border-hairline'
            }`}
          >
            <Link
              href="/demo"
              onClick={() => setOpen(false)}
              className={`flex items-center justify-center rounded-xl border py-2.5 text-xs font-semibold ${
                dark
                  ? 'border-white/15 text-ivory'
                  : 'border-hairline text-obsidian'
              }`}
            >
              Tap demo
            </Link>
            <Link
              href="/dashboard"
              onClick={() => setOpen(false)}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-semibold ${
                dark
                  ? 'bg-bronze text-obsidian'
                  : 'bg-obsidian text-ivory'
              }`}
            >
              Workspace
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
