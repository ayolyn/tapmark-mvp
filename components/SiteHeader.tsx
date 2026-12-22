'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Menu, Radio, X } from 'lucide-react';
import { BRAND } from '@/lib/brand';

const navLinks = [
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/#platform', label: 'Platform' },
  { href: '/#solutions', label: 'Solutions' },
  { href: '/#pricing', label: 'Pricing' },
  { href: '/resources', label: 'Resources' },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-ivory/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-18 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-obsidian"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-obsidian text-bronze shadow-sm">
            <Radio className="h-4 w-4" />
          </span>
          <span>
            {BRAND.name}
            <span className="text-bronze">.</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-ink md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-obsidian"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="hidden rounded-lg px-3.5 py-2 text-sm font-medium text-obsidian transition hover:bg-ivory-deep sm:inline-flex"
          >
            Sign in
          </Link>
          <Link
            href="/dashboard"
            className="hidden items-center gap-2 rounded-xl bg-obsidian px-4 py-2.5 text-sm font-semibold text-ivory transition hover:bg-obsidian-soft sm:inline-flex"
          >
            Open workspace
            <ArrowRight className="h-4 w-4 text-bronze" />
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-hairline bg-white text-obsidian transition hover:bg-ivory-deep md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {open && (
        <div className="animate-fade-up border-t border-hairline bg-white px-5 py-5 shadow-xl md:hidden">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-obsidian transition hover:bg-ivory"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-hairline pt-4">
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center rounded-xl border border-hairline py-2.5 text-xs font-semibold text-obsidian"
            >
              Sign in
            </Link>
            <Link
              href="/dashboard"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-obsidian py-2.5 text-xs font-semibold text-ivory"
            >
              Open workspace
              <ArrowRight className="h-3.5 w-3.5 text-bronze" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
