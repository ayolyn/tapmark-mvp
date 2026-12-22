import Link from 'next/link';
import { redirect } from 'next/navigation';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  Building2,
  Package,
  Radio,
  ShieldCheck,
  Tag,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { requireWorkspace } from '@/lib/workspace';
import { BRAND } from '@/lib/brand';
import { adminUpdateBrandAction, adminUpdateTagAction } from './actions';

export const dynamic = 'force-dynamic';

type OverviewData = {
  total_brands: number;
  active_brands: number;
  total_products: number;
  total_tags: number;
  total_scans: number;
  open_reports: number;
};

type BrandRow = {
  id: string;
  name: string;
  status: 'active' | 'suspended';
  plan: 'pilot' | 'growth' | 'atelier';
  created_at: string;
  product_count: number;
  tag_count: number;
  scan_count: number;
};

type GlobalTagRow = {
  tag_id: string;
  tag_label: string | null;
  chip_type: string;
  status: 'assigned' | 'revoked' | 'flagged';
  created_at: string;
  brand_name: string;
  product_name: string | null;
  product_ref: string | null;
};

export default async function AdminPortalPage() {
  const workspace = await requireWorkspace();
  if (!workspace.isPlatformAdmin) {
    redirect('/dashboard');
  }

  const supabase = await createClient();

  const [{ data: overviewRaw }, { data: brandsRaw }, { data: tagsRaw }] =
    await Promise.all([
      supabase.rpc('admin_get_overview'),
      supabase.rpc('admin_list_brands'),
      supabase.rpc('admin_list_recent_tags'),
    ]);

  const overview: OverviewData = (overviewRaw as OverviewData) || {
    total_brands: 0,
    active_brands: 0,
    total_products: 0,
    total_tags: 0,
    total_scans: 0,
    open_reports: 0,
  };

  const brands = (brandsRaw as BrandRow[]) || [];
  const tags = (tagsRaw as GlobalTagRow[]) || [];

  return (
    <div className="min-h-screen bg-[#F8F7F3] text-obsidian">
      {/* Super-Admin Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-obsidian text-ivory">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-bronze text-obsidian">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <div>
              <p className="font-display text-sm font-extrabold tracking-tight">
                {BRAND.name} <span className="text-bronze">Super-Admin</span>
              </p>
              <p className="text-[11px] text-ivory/60">
                Platform Owner Control Centre
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden rounded-full border border-bronze/40 bg-bronze/15 px-3 py-1 font-mono text-[11px] font-semibold text-bronze sm:inline-flex">
              {workspace.user.email}
            </span>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-ivory transition hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Brand Dashboard
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-bronze-dark">
            Global Operations
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-obsidian sm:text-3xl">
            Platform Overview
          </h1>
          <p className="mt-1 text-sm text-slate-ink">
            Monitor all registered brand workspaces, manage plans, suspend accounts,
            and control NFC tags platform-wide.
          </p>
        </div>

        {/* Platform KPIs */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
          {[
            {
              label: 'Registered Brands',
              value: overview.total_brands,
              note: `${overview.active_brands} active`,
              icon: Building2,
            },
            {
              label: 'Total Products',
              value: overview.total_products,
              note: 'Across all brands',
              icon: Package,
            },
            {
              label: 'Issued NFC Tags',
              value: overview.total_tags,
              note: 'Global inventory',
              icon: Tag,
            },
            {
              label: 'Total Scans',
              value: overview.total_scans,
              note: 'All verifications',
              icon: Activity,
            },
            {
              label: 'Open Reports',
              value: overview.open_reports,
              note: overview.open_reports > 0 ? 'Needs attention' : 'All clear',
              icon: AlertTriangle,
            },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-2xl border border-hairline bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <kpi.icon className="h-4 w-4 text-bronze-dark" />
                <span className="rounded-full bg-ivory px-2 py-0.5 text-[10px] font-semibold text-slate-ink">
                  {kpi.note}
                </span>
              </div>
              <p className="mt-3 text-xs text-slate-ink">{kpi.label}</p>
              <p className="mt-1 font-display text-2xl font-bold text-obsidian">
                {kpi.value}
              </p>
            </div>
          ))}
        </div>

        {/* All Brands Management Table */}
        <div className="rounded-2xl border border-hairline bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-base font-bold text-obsidian">
                All Registered Brands ({brands.length})
              </h2>
              <p className="text-xs text-slate-ink">
                Suspending a brand immediately deactivates its public NFC tag pages.
              </p>
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-hairline text-[11px] font-semibold uppercase tracking-wider text-slate-ink">
                  <th className="py-3 pr-4">Brand</th>
                  <th className="py-3 pr-4">Status</th>
                  <th className="py-3 pr-4">Plan</th>
                  <th className="py-3 pr-4">Products</th>
                  <th className="py-3 pr-4">Tags</th>
                  <th className="py-3 pr-4">Scans</th>
                  <th className="py-3 text-right">Controls</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline/70">
                {brands.map((b) => (
                  <tr key={b.id} className="hover:bg-ivory/40">
                    <td className="py-3.5 pr-4">
                      <p className="font-semibold text-obsidian">{b.name}</p>
                      <p className="font-mono text-[10px] text-slate-ink">
                        Joined {new Date(b.created_at).toLocaleDateString()}
                      </p>
                    </td>
                    <td className="py-3.5 pr-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                          b.status === 'active'
                            ? 'bg-sage/35 text-sage-deep'
                            : 'bg-red-50 text-red-700'
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                    <td className="py-3.5 pr-4">
                      <form
                        action={adminUpdateBrandAction}
                        className="inline-flex items-center gap-1.5"
                      >
                        <input type="hidden" name="org_id" value={b.id} />
                        <select
                          name="plan"
                          defaultValue={b.plan}
                          className="rounded-lg border border-hairline bg-ivory/60 px-2 py-1 text-[11px] font-semibold capitalize outline-none focus:border-obsidian"
                        >
                          <option value="pilot">Pilot</option>
                          <option value="growth">Growth</option>
                          <option value="atelier">Atelier</option>
                        </select>
                        <button
                          type="submit"
                          className="rounded-lg border border-hairline bg-white px-2 py-1 text-[10px] font-semibold text-obsidian hover:bg-ivory"
                        >
                          Save
                        </button>
                      </form>
                    </td>
                    <td className="py-3.5 pr-4 font-mono">{b.product_count}</td>
                    <td className="py-3.5 pr-4 font-mono">{b.tag_count}</td>
                    <td className="py-3.5 pr-4 font-mono">{b.scan_count}</td>
                    <td className="py-3.5 text-right">
                      <form action={adminUpdateBrandAction} className="inline">
                        <input type="hidden" name="org_id" value={b.id} />
                        {b.status === 'active' ? (
                          <button
                            type="submit"
                            name="status"
                            value="suspended"
                            className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-700 hover:bg-red-100"
                          >
                            Suspend
                          </button>
                        ) : (
                          <button
                            type="submit"
                            name="status"
                            value="active"
                            className="rounded-lg border border-sage bg-sage/25 px-2.5 py-1 text-[11px] font-semibold text-sage-deep hover:bg-sage/40"
                          >
                            Approve / Activate
                          </button>
                        )}
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Global Tag Inventory Control */}
        <div className="rounded-2xl border border-hairline bg-white p-6">
          <div className="flex items-center gap-2.5">
            <Radio className="h-4 w-4 text-bronze-dark" />
            <div>
              <h2 className="font-display text-base font-bold text-obsidian">
                Global NFC Tag Monitor ({tags.length})
              </h2>
              <p className="text-xs text-slate-ink">
                Inspect and moderate recently issued NFC tags across every brand.
              </p>
            </div>
          </div>

          {tags.length === 0 ? (
            <p className="mt-4 rounded-xl bg-ivory/60 px-4 py-4 text-xs text-slate-ink">
              No tags have been issued on the platform yet.
            </p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-hairline text-[11px] font-semibold uppercase tracking-wider text-slate-ink">
                    <th className="py-3 pr-4">Tag</th>
                    <th className="py-3 pr-4">Brand</th>
                    <th className="py-3 pr-4">Product</th>
                    <th className="py-3 pr-4">Chip</th>
                    <th className="py-3 pr-4">Status</th>
                    <th className="py-3 text-right">Admin Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline/70">
                  {tags.map((t) => (
                    <tr key={t.tag_id} className="hover:bg-ivory/40">
                      <td className="py-3 pr-4 font-mono font-semibold text-obsidian">
                        {t.tag_label || t.tag_id.slice(0, 8)}
                      </td>
                      <td className="py-3 pr-4 font-medium text-obsidian">
                        {t.brand_name}
                      </td>
                      <td className="py-3 pr-4 text-slate-ink">
                        {t.product_name || 'Unassigned'}{' '}
                        {t.product_ref && (
                          <span className="font-mono text-[11px]">
                            ({t.product_ref})
                          </span>
                        )}
                      </td>
                      <td className="py-3 pr-4 font-mono text-slate-ink">
                        {t.chip_type}
                      </td>
                      <td className="py-3 pr-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                            t.status === 'assigned'
                              ? 'bg-sage/35 text-sage-deep'
                              : t.status === 'flagged'
                                ? 'bg-amber-100 text-amber-900'
                                : 'bg-red-50 text-red-700'
                          }`}
                        >
                          {t.status === 'assigned' ? 'Active' : t.status}
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <form
                          action={adminUpdateTagAction}
                          className="inline-flex gap-1.5"
                        >
                          <input type="hidden" name="tag_id" value={t.tag_id} />
                          {t.status !== 'assigned' && (
                            <button
                              type="submit"
                              name="status"
                              value="assigned"
                              className="rounded-lg border border-sage bg-sage/20 px-2 py-1 text-[11px] font-semibold text-sage-deep"
                            >
                              Activate
                            </button>
                          )}
                          {t.status !== 'flagged' && (
                            <button
                              type="submit"
                              name="status"
                              value="flagged"
                              className="rounded-lg border border-amber-200 bg-amber-50 px-2 py-1 text-[11px] font-semibold text-amber-800"
                            >
                              Flag
                            </button>
                          )}
                          {t.status !== 'revoked' && (
                            <button
                              type="submit"
                              name="status"
                              value="revoked"
                              className="rounded-lg border border-red-200 bg-red-50 px-2 py-1 text-[11px] font-semibold text-red-700"
                            >
                              Revoke
                            </button>
                          )}
                        </form>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
