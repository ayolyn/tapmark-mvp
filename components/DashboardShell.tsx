'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Activity,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Palette,
  Radio,
  ShieldCheck,
  Smartphone,
  Tag,
  X,
} from 'lucide-react';
import { BRAND } from '@/lib/brand';

const mainNav = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/products', label: 'Products', icon: Package },
  { href: '/dashboard/collections', label: 'Collections', icon: FolderKanban },
  { href: '/dashboard/tags', label: 'NFC Tags', icon: Tag },
  { href: '/dashboard/verification', label: 'Verification', icon: Activity },
];

const workspaceNav = [
  { href: '/dashboard/brand', label: 'Brand Profile', icon: Palette },
  { href: '/demo', label: 'Tap Preview', icon: Smartphone },
];

export default function DashboardShell({
  brandName,
  userEmail,
  isPlatformAdmin = false,
  children,
}: {
  brandName: string;
  userEmail: string;
  isPlatformAdmin?: boolean;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const initials = brandName
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('') || 'TM';

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between bg-obsidian px-4 py-6 text-ivory">
      <div>
        <div className="flex items-center justify-between px-2 pb-7">
          <Link
            href="/"
            className="flex items-center gap-2.5 font-display text-base font-extrabold tracking-tight text-ivory"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-bronze text-obsidian">
              <Radio className="h-4 w-4" />
            </span>
            <span>
              {BRAND.name}
              <span className="text-bronze">.</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1 text-ivory/60 hover:text-ivory lg:hidden"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ivory/40">
          Main Menu
        </p>
        <nav className="space-y-1">
          {mainNav.map((item) => {
            const active =
              item.href === '/dashboard'
                ? pathname === '/dashboard'
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? 'bg-gradient-to-r from-bronze/25 to-bronze/5 text-white ring-1 ring-bronze/30'
                    : 'text-ivory/65 hover:bg-white/5 hover:text-ivory'
                }`}
              >
                <item.icon
                  className={`h-4 w-4 ${active ? 'text-bronze' : 'text-ivory/50'}`}
                />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <p className="mt-7 px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ivory/40">
          Brand &amp; Tools
        </p>
        <nav className="space-y-1">
          {workspaceNav.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? 'bg-gradient-to-r from-bronze/25 to-bronze/5 text-white ring-1 ring-bronze/30'
                    : 'text-ivory/65 hover:bg-white/5 hover:text-ivory'
                }`}
              >
                <item.icon
                  className={`h-4 w-4 ${active ? 'text-bronze' : 'text-ivory/50'}`}
                />
                {item.label}
              </Link>
            );
          })}
          {isPlatformAdmin && (
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex items-center gap-3 rounded-xl border border-bronze/35 bg-bronze/15 px-3 py-2.5 text-sm font-semibold text-bronze transition hover:bg-bronze/25"
            >
              <ShieldCheck className="h-4 w-4" />
              Platform Admin
            </Link>
          )}
        </nav>
      </div>

      {/* Bottom Hardware Status Card (Prodexa-inspired dark promo card) */}
      <div className="space-y-3">
        <div className="rounded-2xl border border-bronze/25 bg-gradient-to-br from-bronze/20 via-obsidian-soft to-obsidian-muted p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-bronze">
            <ShieldCheck className="h-4 w-4" />
            NTAG215 Ready
          </div>
          <p className="mt-1.5 text-[11px] leading-relaxed text-ivory/70">
            Generate a unique URL token and write it to any NTAG215 label with NFC
            Tools.
          </p>
          <Link
            href="/dashboard/tags"
            onClick={() => setMobileOpen(false)}
            className="mt-3 flex w-full items-center justify-center rounded-xl bg-bronze px-3 py-2 text-xs font-bold text-obsidian transition hover:bg-bronze/90"
          >
            Generate Tag URL
          </Link>
        </div>

        <form action="/auth/signout" method="post">
          <button
            type="submit"
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-xs font-medium text-ivory/55 transition hover:bg-white/5 hover:text-ivory"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F8F7F3] text-obsidian">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="sticky top-0 h-screen">{SidebarContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-64 shrink-0 shadow-2xl">{SidebarContent}</div>
          <div
            className="flex-1 bg-obsidian/50 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-hairline bg-white/90 px-5 backdrop-blur-md lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg border border-hairline p-2 text-obsidian lg:hidden"
              aria-label="Open navigation"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="font-display text-sm font-bold text-obsidian">
              {brandName}
            </span>
            <span className="hidden rounded-full bg-sage/35 px-2.5 py-0.5 text-[11px] font-semibold text-sage-deep sm:inline-flex">
              Active Workspace
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-xs font-semibold text-obsidian">{brandName}</p>
              <p className="text-[11px] text-slate-ink">{userEmail}</p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-obsidian font-display text-xs font-bold text-bronze">
              {initials}
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-7 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
