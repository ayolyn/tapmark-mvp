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
  Sparkles,
  Wifi,
  XCircle,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { BRAND } from '@/lib/brand';
import ReportIssueForm from './ReportIssueForm';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Product Identity Passport',
  robots: { index: false, follow: false },
};

function detectDeviceCategory(
  ua: string
): 'ios' | 'android' | 'desktop' | 'other' {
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
      <main className="film-grain flex min-h-screen flex-col items-center justify-center bg-obsidian px-4 py-10 text-ivory">
        <div className="animate-fade-up w-full max-w-md rounded-3xl border border-white/15 bg-obsidian-soft p-7 text-center shadow-2xl">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-ivory/80">
            <HelpCircle className="h-6 w-6" />
          </div>
          <p className="mt-4 font-mono text-xs font-bold uppercase tracking-[0.18em] text-bronze">
            Unknown Tag
          </p>
          <h1 className="font-editorial mt-2 text-2xl font-extrabold tracking-tight text-white">
            Not found in product registry
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ivory/70">
            We couldn&apos;t find this tag in our product database. The link may be
            invalid, unpublished, or not issued through {BRAND.name}.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-bronze px-5 py-2.5 text-xs font-extrabold text-obsidian transition hover:bg-bronze/90"
          >
            Explore {BRAND.name}
          </Link>
        </div>
      </main>
    );
  }

  const statusMeta =
    product.status === 'revoked'
      ? {
          badge: 'Tag Deactivated',
          sticker: 'REVOKED',
          headline: 'This product tag has been deactivated by the brand.',
          tone: 'border-red-200 bg-red-50 text-red-800',
          stickerTone: 'bg-red-600 text-white',
          icon: XCircle,
        }
      : product.status === 'suspicious'
        ? {
            badge: 'Unusual Scan Activity',
            sticker: 'FLAGGED',
            headline: 'This tag has unusual scan activity. Contact the brand.',
            tone: 'border-amber-200 bg-amber-50 text-amber-900',
            stickerTone: 'bg-amber-500 text-obsidian',
            icon: ShieldAlert,
          }
        : {
            badge: 'Registered in Product Database',
            sticker: 'THIS ONE GET STORY',
            headline: 'This tag is registered to this product in our database.',
            tone: 'border-sage bg-sage/30 text-sage-deep',
            stickerTone: 'bg-bronze text-obsidian',
            icon: CheckCircle2,
          };

  const StatusIcon = statusMeta.icon;
  const initials =
    product.brand_name
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('') || 'TM';

  return (
    <main className="film-grain relative min-h-screen overflow-hidden bg-obsidian px-4 py-7 text-ivory sm:py-10">
      {/* Subtle Lagos night glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-80 -translate-x-1/2 rounded-full bg-bronze/20 blur-3xl" />

      <div className="animate-fade-up relative mx-auto max-w-lg">
        {/* Top NFC Tap Confirmation Bar */}
        <div className="mb-4 flex items-center justify-between px-1">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold text-ivory/75">
            <span className="relative flex h-2.5 w-2.5">
              <span className="tap-pulse absolute inline-flex h-full w-full rounded-full bg-bronze" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-bronze" />
            </span>
            NFC TAP DETECTED · {product.chip_type}
          </div>
          <span
            className={`sticker -rotate-2 rounded-md px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider ${statusMeta.stickerTone}`}
          >
            {statusMeta.sticker}
          </span>
        </div>

        {/* Main Garment Passport Card */}
        <div className="overflow-hidden rounded-[2rem] border border-white/15 bg-ivory text-obsidian shadow-2xl shadow-black/50">
          {/* Dark Brand Header Band */}
          <div className="flex items-center justify-between bg-obsidian-soft px-6 py-5 text-ivory">
            <div className="flex items-center gap-3">
              {product.brand_logo_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={product.brand_logo_url}
                  alt={product.brand_name}
                  className="h-11 w-11 rounded-xl border border-white/15 object-cover"
                />
              ) : (
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-bronze/40 bg-obsidian font-editorial text-sm font-extrabold text-bronze">
                  {initials}
                </div>
              )}
              <div>
                <p className="font-editorial text-sm font-extrabold uppercase tracking-tight text-white">
                  {product.brand_name}
                </p>
                <p className="text-[11px] text-ivory/60">
                  Digital Garment Passport
                </p>
              </div>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-bronze/40 bg-bronze/15 text-bronze">
              <Wifi className="h-4 w-4 rotate-90" />
            </div>
          </div>

          <div className="p-5 sm:p-6">
            {/* Verification Status Banner */}
            <div className={`rounded-2xl border p-4 ${statusMeta.tone}`}>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                <StatusIcon className="h-4 w-4 shrink-0" />
                {statusMeta.badge}
              </div>
              <p className="mt-1.5 text-sm font-semibold">
                {statusMeta.headline}
              </p>
            </div>

            {/* Product Hero */}
            {product.product_image_url ? (
              <div className="mt-5 overflow-hidden rounded-2xl border border-hairline bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.product_image_url}
                  alt={product.product_name}
                  className="h-60 w-full object-cover"
                />
              </div>
            ) : (
              <div className="mt-5 flex h-44 flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-obsidian via-obsidian-soft to-obsidian-muted p-6 text-center text-ivory">
                <span className="inline-flex items-center gap-1 rounded-full border border-bronze/40 bg-bronze/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-bronze">
                  <Sparkles className="h-3 w-3" />
                  {product.collection_name
                    ? `${product.collection_name} · ${product.product_category}`
                    : product.product_category}
                </span>
                <h1 className="font-editorial mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
                  {product.product_name}
                </h1>
              </div>
            )}

            {product.product_image_url && (
              <div className="mt-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-bronze-dark">
                  {product.collection_name || product.product_category}
                </p>
                <h1 className="font-editorial mt-1 text-2xl font-extrabold tracking-tight text-obsidian">
                  {product.product_name}
                </h1>
              </div>
            )}

            {/* Metadata Grid */}
            <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-hairline bg-white p-4 text-xs">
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
                  Recorded Taps
                </p>
                <p className="mt-1 font-mono font-semibold text-obsidian">
                  {product.scan_count}
                </p>
              </div>
            </div>

            {/* Designer's Note, Story, Material & Care */}
            {(product.product_description ||
              product.material_info ||
              product.care_instructions ||
              product.brand_story) && (
              <div className="mt-5 space-y-3 text-sm">
                {(product.product_description || product.brand_story) && (
                  <div className="rounded-2xl border border-hairline bg-white p-4">
                    <h2 className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-bronze-dark">
                      <Sparkles className="h-3.5 w-3.5" />
                      Designer&apos;s Note &amp; Story
                    </h2>
                    {product.product_description && (
                      <p className="mt-2 text-sm leading-relaxed text-obsidian/90">
                        {product.product_description}
                      </p>
                    )}
                    {product.brand_story && (
                      <p className="mt-2 text-xs leading-relaxed text-slate-ink">
                        {product.brand_story}
                      </p>
                    )}
                  </div>
                )}

                {(product.material_info || product.care_instructions) && (
                  <div className="rounded-2xl border border-hairline bg-white p-4">
                    <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider text-sage-deep">
                      Material &amp; Care Tips
                    </h2>
                    {product.material_info && (
                      <p className="mt-2 text-sm font-semibold text-obsidian">
                        {product.material_info}
                      </p>
                    )}
                    {product.care_instructions && (
                      <p className="mt-1 text-xs leading-relaxed text-obsidian/80">
                        {product.care_instructions}
                      </p>
                    )}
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
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-ink">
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
                      className="flex items-center justify-between rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-xs font-semibold text-obsidian hover:bg-ivory"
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
                      className="flex items-center justify-between rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-xs font-semibold text-obsidian hover:bg-ivory"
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
                      className="flex items-center justify-between rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-xs font-semibold text-obsidian hover:bg-ivory"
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
                      className="flex items-center justify-between rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-xs font-semibold text-obsidian hover:bg-ivory"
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
                      className="flex items-center justify-between rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-xs font-semibold text-obsidian hover:bg-ivory"
                    >
                      <span>X / Twitter</span>
                      <ExternalLink className="h-3.5 w-3.5 text-bronze-dark" />
                    </a>
                  )}
                  {product.brand_support_email && (
                    <a
                      href={`mailto:${product.brand_support_email}`}
                      className="flex items-center justify-between rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-xs font-semibold text-obsidian hover:bg-ivory"
                    >
                      <span>Email Brand</span>
                      <Mail className="h-3.5 w-3.5 text-bronze-dark" />
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Honest NTAG215 Hardware Disclosure (Clear Technical English) */}
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-hairline bg-white px-4 py-3 text-xs leading-relaxed text-slate-ink">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-bronze-dark" />
              <p>
                This tag is linked to a product record in the {BRAND.name}{' '}
                database. Standard NFC URLs (such as NTAG215) can be copied and do
                not prevent counterfeiting on their own; cryptographic
                authentication requires secure chips like NTAG424 DNA.
              </p>
            </div>

            {/* Report Issue */}
            <div className="mt-5 border-t border-hairline pt-5">
              <ReportIssueForm token={token} />
            </div>
          </div>
        </div>

        <p className="mt-6 flex items-center justify-center gap-1.5 text-center text-xs text-ivory/65">
          <Radio className="h-3.5 w-3.5 text-bronze" />
          Digital product identity powered by{' '}
          <Link href="/" className="font-semibold text-white hover:underline">
            {BRAND.name}
          </Link>
        </p>
      </div>
    </main>
  );
}
