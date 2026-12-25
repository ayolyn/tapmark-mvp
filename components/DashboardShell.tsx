'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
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
  Users,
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
  { href: '/dashboard/team', label: 'Team & Admin', icon: Users },
  { href: '/demo', label: 'Tap Preview', icon: Smartphone },
];

const mobileBottomTabs = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/products', label: 'Products', icon: Package },
  { href: '/dashboard/tags', label: 'Tags', icon: Tag },
  { href: '/dashboard/verification', label: 'Scans', icon: Activity },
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

  const initials =
    brandName
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('') || 'TM';

  const currentSection =
    [...mainNav, ...workspaceNav].find((item) =>
      item.href === '/dashboard'
        ? pathname === '/dashboard'
        : pathname.startsWith(item.href)
    )?.label || 'Workspace';

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between overflow-y-auto bg-[#0D1110] px-4 py-5 text-ivory">
      <div>
        <div className="flex items-center justify-between px-2 pb-6">
          <Link
            href="/"
            className="flex items-center gap-2.5 font-editorial text-base font-extrabold tracking-tight text-white"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-bronze text-obsidian shadow-sm">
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
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-ivory/75 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close navigation"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="px-3 pb-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ivory/40">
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
                className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium transition lg:py-2.5 ${
                  active
                    ? 'bg-gradient-to-r from-bronze/25 to-bronze/5 text-white ring-1 ring-bronze/35'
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

        <p className="mt-6 px-3 pb-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ivory/40">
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
                className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium transition lg:py-2.5 ${
                  active
                    ? 'bg-gradient-to-r from-bronze/25 to-bronze/5 text-white ring-1 ring-bronze/35'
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
              className="mt-2 flex items-center justify-between rounded-xl border border-bronze/40 bg-bronze/15 px-3.5 py-3 text-sm font-semibold text-bronze transition hover:bg-bronze/25 lg:py-2.5"
            >
              <span className="flex items-center gap-3">
                <ShieldCheck className="h-4 w-4" />
                Super Admin
              </span>
              <span className="rounded bg-bronze/20 px-1.5 py-0.5 font-mono text-[9px] uppercase">
                Owner
              </span>
            </Link>
          )}
        </nav>
      </div>

      {/* Bottom NTAG215 Quick Action & Account Card */}
      <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
        <div className="rounded-2xl border border-bronze/25 bg-gradient-to-br from-bronze/20 via-[#151A18] to-[#101413] p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-bronze">
            <ShieldCheck className="h-4 w-4" />
            NTAG215 Ready
          </div>
          <p className="mt-1 text-[11px] leading-relaxed text-ivory/65">
            Generate a unique URL token and encode it to your collar tag.
          </p>
          <Link
            href="/dashboard/tags"
            onClick={() => setMobileOpen(false)}
            className="mt-3 flex w-full items-center justify-center rounded-xl bg-bronze px-3 py-2 text-xs font-extrabold text-obsidian transition hover:bg-bronze/90"
          >
            Generate Tag URL
          </Link>
        </div>

        <div className="flex items-center justify-between rounded-xl bg-white/[0.04] px-3 py-2.5">
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-white">
              {brandName}
            </p>
            <p className="truncate text-[10px] text-ivory/50">{userEmail}</p>
          </div>
          <form action="/auth/signout" method="post">
            <button
              type="submit"
              title="Sign out"
              aria-label="Sign out"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-ivory/60 transition hover:bg-white/10 hover:text-white"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F6F5F0] text-obsidian">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="sticky top-0 h-screen">{SidebarContent}</div>
      </aside>

      {/* Smooth Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 h-full w-[82%] max-w-[300px] shadow-2xl"
            >
              {SidebarContent}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-15 items-center justify-between border-b border-hairline bg-white/90 px-4 backdrop-blur-md sm:h-16 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-hairline bg-ivory/60 text-obsidian transition hover:bg-ivory lg:hidden"
              aria-label="Open navigation"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <p className="truncate font-editorial text-sm font-extrabold text-obsidian">
                {currentSection}
              </p>
              <p className="truncate text-[11px] text-slate-ink lg:hidden">
                {brandName}
              </p>
            </div>
            <span className="hidden rounded-full bg-sage/35 px-2.5 py-0.5 text-[11px] font-semibold text-sage-deep sm:inline-flex">
              {brandName}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/dashboard/tags"
              className="hidden items-center gap-1.5 rounded-xl bg-obsidian px-3.5 py-2 text-xs font-semibold text-ivory transition hover:bg-obsidian-soft sm:inline-flex"
            >
              <Tag className="h-3.5 w-3.5 text-bronze" />
              New Tag
            </Link>
            <Link
              href="/dashboard/brand"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-obsidian font-editorial text-xs font-extrabold text-bronze ring-2 ring-ivory"
              title="Brand Profile"
            >
              {initials}
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 pb-24 pt-6 sm:px-6 lg:px-8 lg:pb-10 lg:pt-7">
          {children}
        </main>
      </div>

      {/* Native-Style Mobile Bottom Tab Bar */}
      <nav
        aria-label="Mobile dashboard navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-white/95 px-2 pb-[env(safe-area-inset-bottom)] pt-1.5 backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-5">
          {mobileBottomTabs.map((tab) => {
            const active =
              tab.href === '/dashboard'
                ? pathname === '/dashboard'
                : pathname.startsWith(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[10px] font-semibold transition ${
                  active ? 'text-obsidian' : 'text-slate-ink'
                }`}
              >
                <span
                  className={`flex h-7 w-10 items-center justify-center rounded-full transition ${
                    active ? 'bg-obsidian text-bronze' : 'bg-transparent'
                  }`}
                >
                  <tab.icon className="h-4 w-4" />
                </span>
                <span>{tab.label}</span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[10px] font-semibold text-slate-ink"
          >
            <span className="flex h-7 w-10 items-center justify-center rounded-full">
              <Menu className="h-4 w-4" />
            </span>
            <span>More</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
