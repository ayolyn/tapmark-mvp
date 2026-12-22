import { headers } from 'next/headers';
import Link from 'next/link';
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  Mail,
  Radio,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { BRAND } from '@/lib/brand';
import ReportIssueForm from './ReportIssueForm';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Product Verification',
  robots: { index: false, follow: false },
};

function detectDeviceCategory(ua: string): 'ios' | 'android' | 'desktop' | 'other' {
  const lower = ua.toLowerCase();
  if (/iphone|ipad|ipod/.test(lower)) return 'ios';
  if (/android/.test(lower)) return 'android';
  if (/windows|macintosh|linux/.test(lower)) return 'desktop';
  return 'other';
}

type PublicProductRecord = {
  product_name: string;
  product_ref: string;
  product_description: string | null;
  material_info: string | null;
  care_instructions: string | null;
  product_image_url: string | null;
  product_url: string | null;
  product_category: string;
  registered_at: string;
  brand_name: string;
  brand_logo_url: string | null;
  brand_story: string | null;
  brand_website_url: string | null;
  brand_linktree_url: string | null;
  brand_instagram_url: string | null;
  brand_tiktok_url: string | null;
  brand_whatsapp_url: string | null;
  brand_twitter_url: string | null;
  brand_support_email: string | null;
  collection_name: string | null;
  chip_type: string;
  status: 'registered' | 'revoked' | 'suspicious';
  scan_count: number;
};

export default async function ProductVerificationPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const hdrs = await headers();
  const ua = hdrs.get('user-agent') || '';
  const deviceCategory = detectDeviceCategory(ua);
  const coarseRegion = hdrs.get('x-vercel-ip-country') || null;

  const supabase = await createClient();
  const { data, error } = await supabase.rpc('lookup_public_product', {
    p_token: token,
    p_device_category: deviceCategory,
    p_coarse_region: coarseRegion,
  });

  const product =
    !error && Array.isArray(data) && data.length > 0
      ? (data[0] as PublicProductRecord)
      : null;

  // Unknown / invalid tag screen (never falsely authenticate)
  if (!product) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-ivory px-4 py-10 text-obsidian">
        <div className="w-full max-w-md rounded-3xl border border-hairline bg-white p-7 text-center shadow-xl shadow-obsidian/5">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-neutral-100 text-neutral-700">
            <HelpCircle className="h-6 w-6" />
          </div>
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-slate-ink">
            Unknown Tag
          </p>
          <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-obsidian">
            Not found in product registry
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-ink">
            We couldn&apos;t find this tag in our product database. The link may be
            invalid, unpublished, or not issued through {BRAND.name}.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-obsidian px-5 py-2.5 text-xs font-semibold text-ivory transition hover:bg-obsidian-soft"
          >
            Learn about {BRAND.name}
          </Link>
        </div>
      </main>
    );
  }

  const statusMeta =
    product.status === 'revoked'
      ? {
          badge: 'Tag Deactivated',
          headline: 'This product tag has been deactivated.',
          tone: 'border-red-200 bg-red-50 text-red-800',
          icon: XCircle,
        }
      : product.status === 'suspicious'
        ? {
            badge: 'Unusual Scan Activity',
            headline: 'This tag has unusual scan activity. Contact the brand.',
            tone: 'border-amber-200 bg-amber-50 text-amber-900',
            icon: ShieldAlert,
          }
        : {
            badge: 'Registered in Product Database',
            headline: 'This tag is registered to this product in our database.',
            tone: 'border-sage bg-sage/30 text-sage-deep',
            icon: CheckCircle2,
          };

  const StatusIcon = statusMeta.icon;
  const initials = product.brand_name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('') || 'TM';

  return (
    <main className="min-h-screen bg-ivory px-4 py-8 text-obsidian">
      <div className="mx-auto max-w-lg">
        <div className="overflow-hidden rounded-3xl border border-hairline bg-white shadow-xl shadow-obsidian/5">
          {/* Brand Header */}
          <div className="flex items-center justify-between border-b border-hairline px-6 py-5">
            <div className="flex items-center gap-3">
              {product.brand_logo_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={product.brand_logo_url}
                  alt={product.brand_name}
                  className="h-10 w-10 rounded-xl object-cover"
                />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-obsidian font-display text-sm font-extrabold text-bronze">
                  {initials}
                </div>
              )}
              <div>
                <p className="font-display text-sm font-extrabold tracking-tight text-obsidian">
                  {product.brand_name}
                </p>
                <p className="text-[11px] text-slate-ink">
                  Digital Product Identity
                </p>
              </div>
            </div>
            <span className="rounded-full bg-ivory px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-ink">
              {product.chip_type}
            </span>
          </div>

          <div className="p-6">
            {/* Verification Status Banner */}
            <div className={`rounded-2xl border p-4 ${statusMeta.tone}`}>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                <StatusIcon className="h-4 w-4 shrink-0" />
                {statusMeta.badge}
              </div>
              <p className="mt-1.5 text-sm font-semibold">{statusMeta.headline}</p>
            </div>

            {/* Product Hero */}
            {product.product_image_url ? (
              <div className="mt-5 overflow-hidden rounded-2xl border border-hairline bg-ivory">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.product_image_url}
                  alt={product.product_name}
                  className="h-56 w-full object-cover"
                />
              </div>
            ) : (
              <div className="mt-5 flex h-44 flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-obsidian via-obsidian-soft to-obsidian-muted p-6 text-center text-ivory">
                <span className="rounded-full border border-bronze/40 bg-bronze/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-bronze">
                  {product.collection_name
                    ? `${product.collection_name} · ${product.product_category}`
                    : product.product_category}
                </span>
                <h1 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  {product.product_name}
                </h1>
              </div>
            )}

            {product.product_image_url && (
              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-bronze-dark">
                  {product.collection_name || product.product_category}
                </p>
                <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-obsidian">
                  {product.product_name}
                </h1>
              </div>
            )}

            {/* Metadata Grid */}
            <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-ivory p-4 text-xs">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-ink">
                  Product Reference
                </p>
                <p className="mt-1 font-mono text-sm font-bold text-obsidian">
                  {product.product_ref}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-ink">
                  Registered Date
                </p>
                <p className="mt-1 font-semibold text-obsidian">
                  {new Date(product.registered_at).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-ink">
                  Collection
                </p>
                <p className="mt-1 font-semibold text-obsidian">
                  {product.collection_name || 'Core Release'}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-ink">
                  Recorded Scans
                </p>
                <p className="mt-1 font-mono font-semibold text-obsidian">
                  {product.scan_count}
                </p>
              </div>
            </div>

            {/* Product Details, Material, Care, Brand Story */}
            {(product.product_description ||
              product.material_info ||
              product.care_instructions ||
              product.brand_story) && (
              <div className="mt-5 space-y-4 border-t border-hairline pt-5 text-sm">
                {product.product_description && (
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-ink">
                      About this piece
                    </h2>
                    <p className="mt-1.5 leading-relaxed text-obsidian/85">
                      {product.product_description}
                    </p>
                  </div>
                )}

                {(product.material_info || product.care_instructions) && (
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-ink">
                      Material &amp; Care
                    </h2>
                    {product.material_info && (
                      <p className="mt-1.5 font-medium text-obsidian">
                        {product.material_info}
                      </p>
                    )}
                    {product.care_instructions && (
                      <p className="mt-1 leading-relaxed text-obsidian/80">
                        {product.care_instructions}
                      </p>
                    )}
                  </div>
                )}

                {product.brand_story && (
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-ink">
                      Brand Story
                    </h2>
                    <p className="mt-1.5 leading-relaxed text-obsidian/85">
                      {product.brand_story}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Official Brand Profile & Linktree Hub */}
            {(product.product_url ||
              product.brand_linktree_url ||
              product.brand_website_url ||
              product.brand_instagram_url ||
              product.brand_tiktok_url ||
              product.brand_whatsapp_url ||
              product.brand_twitter_url ||
              product.brand_support_email) && (
              <div className="mt-5 space-y-2.5 border-t border-hairline pt-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-ink">
                  Connect with {product.brand_name}
                </p>

                {product.product_url && (
                  <a
                    href={product.product_url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full items-center justify-between rounded-xl bg-obsidian px-4 py-3 text-xs font-semibold text-ivory transition hover:bg-obsidian-soft"
                  >
                    <span>Shop / View Official Product Page</span>
                    <ExternalLink className="h-3.5 w-3.5 text-bronze" />
                  </a>
                )}

                {product.brand_linktree_url && (
                  <a
                    href={product.brand_linktree_url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full items-center justify-between rounded-xl border border-bronze/50 bg-bronze/15 px-4 py-3 text-xs font-semibold text-obsidian transition hover:bg-bronze/25"
                  >
                    <span>All Brand Links (Linktree)</span>
                    <ExternalLink className="h-3.5 w-3.5 text-bronze-dark" />
                  </a>
                )}

                <div className="grid grid-cols-2 gap-2">
                  {product.brand_website_url && (
                    <a
                      href={product.brand_website_url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-xl border border-hairline bg-ivory/70 px-3.5 py-2.5 text-xs font-semibold text-obsidian hover:bg-ivory"
                    >
                      <span>Website</span>
                      <ExternalLink className="h-3.5 w-3.5 text-bronze-dark" />
                    </a>
                  )}
                  {product.brand_instagram_url && (
                    <a
                      href={product.brand_instagram_url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-xl border border-hairline bg-ivory/70 px-3.5 py-2.5 text-xs font-semibold text-obsidian hover:bg-ivory"
                    >
                      <span>Instagram</span>
                      <ExternalLink className="h-3.5 w-3.5 text-bronze-dark" />
                    </a>
                  )}
                  {product.brand_tiktok_url && (
                    <a
                      href={product.brand_tiktok_url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-xl border border-hairline bg-ivory/70 px-3.5 py-2.5 text-xs font-semibold text-obsidian hover:bg-ivory"
                    >
                      <span>TikTok</span>
                      <ExternalLink className="h-3.5 w-3.5 text-bronze-dark" />
                    </a>
                  )}
                  {product.brand_whatsapp_url && (
                    <a
                      href={product.brand_whatsapp_url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-xl border border-hairline bg-ivory/70 px-3.5 py-2.5 text-xs font-semibold text-obsidian hover:bg-ivory"
                    >
                      <span>WhatsApp</span>
                      <ExternalLink className="h-3.5 w-3.5 text-bronze-dark" />
                    </a>
                  )}
                  {product.brand_twitter_url && (
                    <a
                      href={product.brand_twitter_url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-xl border border-hairline bg-ivory/70 px-3.5 py-2.5 text-xs font-semibold text-obsidian hover:bg-ivory"
                    >
                      <span>X / Twitter</span>
                      <ExternalLink className="h-3.5 w-3.5 text-bronze-dark" />
                    </a>
                  )}
                  {product.brand_support_email && (
                    <a
                      href={`mailto:${product.brand_support_email}`}
                      className="flex items-center justify-between rounded-xl border border-hairline bg-ivory/70 px-3.5 py-2.5 text-xs font-semibold text-obsidian hover:bg-ivory"
                    >
                      <span>Email Brand</span>
                      <Mail className="h-3.5 w-3.5 text-bronze-dark" />
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Honest NTAG215 Hardware Disclosure */}
            <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-ivory px-4 py-3 text-xs leading-relaxed text-slate-ink">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-bronze-dark" />
              <p>
                This tag is linked to a product record in the {BRAND.name} database.
                Standard NFC URLs (such as NTAG215) can be copied, so database
                registration alone is not cryptographic proof of physical
                authenticity.
              </p>
            </div>

            {/* Report Issue */}
            <div className="mt-5 border-t border-hairline pt-5">
              <ReportIssueForm token={token} />
            </div>
          </div>
        </div>

        <p className="mt-6 flex items-center justify-center gap-1.5 text-center text-xs text-slate-ink">
          <Radio className="h-3.5 w-3.5 text-bronze-dark" />
          Digital product identity powered by{' '}
          <Link href="/" className="font-semibold text-obsidian hover:underline">
            {BRAND.name}
          </Link>
        </p>
      </div>
    </main>
  );
}
