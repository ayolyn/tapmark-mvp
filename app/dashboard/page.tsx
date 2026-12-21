import Link from 'next/link';
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Package,
  Plus,
  Smartphone,
  Tag,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { requireWorkspace } from '@/lib/workspace';

export default async function DashboardOverviewPage() {
  const workspace = await requireWorkspace();
  const supabase = await createClient();
  const orgId = workspace.organizationId;
  const displayName =
    workspace.brandProfile?.display_name || workspace.organizationName;

  const [
    { data: products },
    { data: tags },
    { data: events },
    { data: reports },
  ] = await Promise.all([
    supabase
      .from('products')
      .select('id, name, product_ref, category, status, created_at, collections(name)')
      .eq('organization_id', orgId)
      .order('created_at', { ascending: false }),
    supabase
      .from('nfc_tags')
      .select('id, chip_type, status, created_at')
      .eq('organization_id', orgId),
    supabase
      .from('verification_events')
      .select('id, product_id, result, device_category, coarse_region, created_at, products(name, product_ref)')
      .eq('organization_id', orgId)
      .order('created_at', { ascending: false })
      .limit(200),
    supabase
      .from('issue_reports')
      .select('id, status')
      .eq('organization_id', orgId),
  ]);

  const productList = products ?? [];
  const tagList = tags ?? [];
  const eventList = events ?? [];
  const reportList = reports ?? [];

  const publishedCount = productList.filter((p) => p.status === 'published').length;
  const activeTags = tagList.filter((t) => t.status === 'assigned').length;
  const revokedTags = tagList.filter((t) => t.status === 'revoked').length;
  const flaggedTags = tagList.filter((t) => t.status === 'flagged').length;
  const openReports = reportList.filter((r) => r.status === 'open').length;

  // Build 7-day scan series for the smooth area chart
  const today = new Date();
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (6 - i));
    const key = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString('en-US', { weekday: 'short' });
    const count = eventList.filter((e) => e.created_at.slice(0, 10) === key).length;
    return { key, label, count };
  });

  const maxScans = Math.max(...days.map((d) => d.count), 4);
  const chartW = 560;
  const chartH = 160;
  const points = days.map((d, idx) => {
    const x = (idx / (days.length - 1)) * chartW;
    const y = chartH - (d.count / maxScans) * (chartH - 28) - 12;
    return { x, y, ...d };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L ${chartW} ${chartH} L 0 ${chartH} Z`;

  // Device breakdown for top usage panel
  const deviceCounts = [
    { label: 'iOS (iPhone NFC)', key: 'ios' },
    { label: 'Android NFC', key: 'android' },
    { label: 'Desktop Browser', key: 'desktop' },
    { label: 'Other Devices', key: 'other' },
  ].map((d) => ({
    ...d,
    count: eventList.filter((e) => e.device_category === d.key).length,
  }));

  // Donut chart percentages for tag health
  const totalTagsForRing = Math.max(tagList.length, 1);
  const activePct = Math.round((activeTags / totalTagsForRing) * 100);
  const revokedPct = Math.round((revokedTags / totalTagsForRing) * 100);
  const flaggedPct = Math.round((flaggedTags / totalTagsForRing) * 100);

  const circumference = 2 * Math.PI * 44;
  const activeStroke = (activeTags / totalTagsForRing) * circumference;
  const flaggedStroke = (flaggedTags / totalTagsForRing) * circumference;

  return (
    <div className="space-y-6">
      {/* Greeting Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-obsidian sm:text-3xl">
            Good day, {displayName}
          </h1>
          <p className="mt-1 text-sm text-slate-ink">
            Real-time overview of your product registry, NFC tags, and customer scans.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/dashboard/products"
            className="inline-flex items-center gap-1.5 rounded-xl border border-hairline bg-white px-4 py-2.5 text-xs font-semibold text-obsidian transition hover:border-obsidian/30"
          >
            <Plus className="h-4 w-4" />
            Add Product
          </Link>
          <Link
            href="/dashboard/tags"
            className="inline-flex items-center gap-1.5 rounded-xl bg-obsidian px-4 py-2.5 text-xs font-semibold text-ivory shadow-sm transition hover:bg-obsidian-soft"
          >
            <Tag className="h-3.5 w-3.5 text-bronze" />
            Generate Tag URL
          </Link>
        </div>
      </div>

      {/* 4 KPI Cards (Prodexa-inspired) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: 'Registered Products',
            value: productList.length,
            meta: `${publishedCount} published`,
            icon: Package,
            href: '/dashboard/products',
            badgeClass: 'bg-sage/35 text-sage-deep',
          },
          {
            label: 'Active NFC Tags',
            value: activeTags,
            meta: `${tagList.length} total issued`,
            icon: Tag,
            href: '/dashboard/tags',
            badgeClass: 'bg-bronze/20 text-bronze-dark',
          },
          {
            label: 'Verification Scans',
            value: eventList.length,
            meta: 'All recorded taps',
            icon: Activity,
            href: '/dashboard/verification',
            badgeClass: 'bg-sage/35 text-sage-deep',
          },
          {
            label: 'Open Issue Reports',
            value: openReports,
            meta: openReports === 0 ? 'All clear' : 'Needs review',
            icon: AlertTriangle,
            href: '/dashboard/verification',
            badgeClass:
              openReports > 0
                ? 'bg-red-50 text-red-700'
                : 'bg-ivory text-slate-ink',
          },
        ].map((kpi) => (
          <Link
            key={kpi.label}
            href={kpi.href}
            className="group rounded-2xl border border-hairline bg-white p-5 transition hover:border-bronze/60 hover:shadow-md hover:shadow-obsidian/5"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ivory text-obsidian">
                <kpi.icon className="h-5 w-5" />
              </div>
              <span
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${kpi.badgeClass}`}
              >
                {kpi.meta}
              </span>
            </div>
            <p className="mt-4 text-xs font-medium text-slate-ink">{kpi.label}</p>
            <div className="mt-1 flex items-end justify-between">
              <span className="font-display text-3xl font-bold tracking-tight text-obsidian">
                {kpi.value}
              </span>
              <ArrowUpRight className="h-4 w-4 text-slate-ink transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-obsidian" />
            </div>
          </Link>
        ))}
      </div>

      {/* Middle Row: Scan Activity Area Chart + Device Breakdown */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Area Chart Card */}
        <div className="rounded-2xl border border-hairline bg-white p-6 lg:col-span-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-base font-bold text-obsidian">
                Verification Scan Activity
              </h2>
              <p className="text-xs text-slate-ink">
                Daily customer NFC taps across the past 7 days
              </p>
            </div>
            <span className="rounded-lg bg-ivory px-3 py-1 font-mono text-xs font-semibold text-obsidian">
              {days.reduce((sum, d) => sum + d.count, 0)} taps (7d)
            </span>
          </div>

          <div className="mt-6">
            <svg
              viewBox={`0 0 ${chartW} ${chartH}`}
              className="h-44 w-full overflow-visible"
              role="img"
              aria-label="7-day verification scan trend"
            >
              <defs>
                <linearGradient id="tapmarkArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#C5A46D" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#C5A46D" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              {[0.25, 0.5, 0.75, 1].map((ratio) => (
                <line
                  key={ratio}
                  x1={0}
                  x2={chartW}
                  y1={chartH * ratio}
                  y2={chartH * ratio}
                  stroke="#EAE6DC"
                  strokeDasharray="4 4"
                />
              ))}
              <path d={areaPath} fill="url(#tapmarkArea)" />
              <path
                d={linePath}
                fill="none"
                stroke="#9D7F4C"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {points.map((p) => (
                <g key={p.key}>
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="4"
                    fill="#101413"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                </g>
              ))}
            </svg>
            <div className="mt-2 flex justify-between text-[11px] font-medium text-slate-ink">
              {days.map((d) => (
                <span key={d.key}>
                  {d.label} ({d.count})
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Device Category Breakdown */}
        <div className="rounded-2xl border border-hairline bg-white p-6 lg:col-span-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-obsidian">
              Scans by Device
            </h2>
            <Smartphone className="h-4 w-4 text-bronze-dark" />
          </div>
          <p className="mt-0.5 text-xs text-slate-ink">
            Privacy-safe device categories (no fingerprinting)
          </p>

          <div className="mt-5 space-y-3">
            {deviceCounts.map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between rounded-xl border border-hairline/80 bg-ivory/50 px-3.5 py-3 text-xs"
              >
                <span className="font-medium text-obsidian">{item.label}</span>
                <span className="font-mono font-bold text-obsidian">
                  {item.count} scans
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row: Tag Health Donut + Recent Products Table */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Donut Chart */}
        <div className="rounded-2xl border border-hairline bg-white p-6 lg:col-span-4">
          <h2 className="font-display text-base font-bold text-obsidian">
            Tag Registry Health
          </h2>
          <p className="mt-0.5 text-xs text-slate-ink">
            Status distribution of issued NFC tags
          </p>

          <div className="mt-5 flex items-center gap-6">
            <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
              <svg className="h-28 w-28 -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="44"
                  fill="none"
                  stroke="#EAE6DC"
                  strokeWidth="10"
                />
                {tagList.length > 0 && (
                  <>
                    <circle
                      cx="50"
                      cy="50"
                      r="44"
                      fill="none"
                      stroke="#2B4C3F"
                      strokeWidth="10"
                      strokeDasharray={`${activeStroke} ${circumference}`}
                    />
                    {flaggedTags > 0 && (
                      <circle
                        cx="50"
                        cy="50"
                        r="44"
                        fill="none"
                        stroke="#C5A46D"
                        strokeWidth="10"
                        strokeDasharray={`${flaggedStroke} ${circumference}`}
                        strokeDashoffset={-activeStroke}
                      />
                    )}
                  </>
                )}
              </svg>
              <div className="absolute text-center">
                <span className="block font-display text-xl font-bold text-obsidian">
                  {tagList.length}
                </span>
                <span className="text-[10px] font-medium text-slate-ink">
                  Tags
                </span>
              </div>
            </div>

            <div className="flex-1 space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-slate-ink">
                  <span className="h-2.5 w-2.5 rounded-full bg-sage-deep" />
                  Active
                </span>
                <span className="font-mono font-semibold text-obsidian">
                  {tagList.length ? `${activePct}%` : '0%'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-slate-ink">
                  <span className="h-2.5 w-2.5 rounded-full bg-bronze" />
                  Flagged
                </span>
                <span className="font-mono font-semibold text-obsidian">
                  {tagList.length ? `${flaggedPct}%` : '0%'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-slate-ink">
                  <span className="h-2.5 w-2.5 rounded-full bg-obsidian/30" />
                  Revoked
                </span>
                <span className="font-mono font-semibold text-obsidian">
                  {tagList.length ? `${revokedPct}%` : '0%'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Products Table */}
        <div className="rounded-2xl border border-hairline bg-white p-6 lg:col-span-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-base font-bold text-obsidian">
                Product Registry
              </h2>
              <p className="text-xs text-slate-ink">
                Latest items ready for NFC tag assignment
              </p>
            </div>
            <Link
              href="/dashboard/products"
              className="text-xs font-semibold text-bronze-dark hover:text-obsidian"
            >
              Manage all →
            </Link>
          </div>

          {productList.length === 0 ? (
            <div className="mt-5 rounded-2xl border border-dashed border-hairline bg-ivory/60 p-6 text-center">
              <CheckCircle2 className="mx-auto h-7 w-7 text-bronze-dark" />
              <p className="mt-2 font-display text-sm font-bold text-obsidian">
                Ready for your first product (e.g. AYO-001)
              </p>
              <p className="mt-1 text-xs text-slate-ink">
                Add your first garment, generate its unique NTAG215 URL, and test the
                customer verification page immediately.
              </p>
              <Link
                href="/dashboard/products"
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-obsidian px-4 py-2 text-xs font-semibold text-ivory"
              >
                <Plus className="h-3.5 w-3.5 text-bronze" />
                Register first product
              </Link>
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-hairline text-[11px] font-semibold uppercase tracking-wider text-slate-ink">
                    <th className="py-2.5 pr-4">Product</th>
                    <th className="py-2.5 pr-4">Reference</th>
                    <th className="py-2.5 pr-4">Category</th>
                    <th className="py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline/70">
                  {productList.slice(0, 5).map((p) => (
                    <tr key={p.id} className="hover:bg-ivory/40">
                      <td className="py-3 pr-4 font-semibold text-obsidian">
                        {p.name}
                      </td>
                      <td className="py-3 pr-4 font-mono text-obsidian">
                        {p.product_ref}
                      </td>
                      <td className="py-3 pr-4 text-slate-ink">{p.category}</td>
                      <td className="py-3">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                            p.status === 'published'
                              ? 'bg-sage/35 text-sage-deep'
                              : p.status === 'archived'
                                ? 'bg-neutral-100 text-neutral-600'
                                : 'bg-bronze/20 text-bronze-dark'
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
