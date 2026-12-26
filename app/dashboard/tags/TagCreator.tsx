'use client';

import { useActionState, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Link2,
  Loader2,
  Package,
  Radio,
  ShieldAlert,
} from 'lucide-react';
import ImageUploadField from '@/components/ImageUploadField';
import { createTagAction, type TagActionState } from './actions';

const initial: TagActionState = {};

type ProductOption = {
  id: string;
  name: string;
  product_ref: string;
  image_url: string | null;
};

type BrandLinks = {
  website_url?: string | null;
  linktree_url?: string | null;
  instagram_url?: string | null;
  tiktok_url?: string | null;
};

export default function TagCreator({
  organizationId,
  products,
  brandLinks,
}: {
  organizationId: string;
  products: ProductOption[];
  brandLinks?: BrandLinks | null;
}) {
  const [state, action, pending] = useActionState(createTagAction, initial);
  const [selectedId, setSelectedId] = useState('');
  const [copied, setCopied] = useState(false);

  const selectedProduct = products.find((p) => p.id === selectedId) ?? null;

  async function handleCopy(url: string) {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  return (
    <div className="rounded-2xl border border-hairline bg-white p-5 sm:p-6">
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-obsidian text-bronze">
          <Radio className="h-4 w-4" />
        </div>
        <div>
          <h2 className="font-display text-base font-bold text-obsidian">
            Generate an NFC Tag URL
          </h2>
          <p className="text-xs text-slate-ink">
            Pick a garment, optionally attach or update its photo, and generate a
            256-bit verification link for your NTAG215 collar tag.
          </p>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-hairline bg-ivory/60 px-4 py-4 text-xs text-slate-ink">
          Register at least one product in the Products tab before generating an
          NFC tag link.
        </div>
      ) : (
        <form action={action} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
            <div className="md:col-span-5">
              <label className="mb-1.5 block text-xs font-semibold text-obsidian">
                Garment / Product *
              </label>
              <select
                name="product_id"
                required
                value={selectedId}
                onChange={(e) => setSelectedId(e.target.value)}
                className="w-full rounded-xl border border-hairline bg-ivory/40 px-3.5 py-2.5 text-sm outline-none focus:border-obsidian focus:bg-white"
              >
                <option value="" disabled>
                  Select product to assign
                </option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.product_ref})
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <label className="mb-1.5 block text-xs font-semibold text-obsidian">
                Chip Type
              </label>
              <select
                name="chip_type"
                defaultValue="NTAG215"
                className="w-full rounded-xl border border-hairline bg-ivory/40 px-3.5 py-2.5 text-sm outline-none focus:border-obsidian focus:bg-white"
              >
                <option value="NTAG215">NTAG215 (Standard)</option>
                <option value="NTAG213">NTAG213</option>
                <option value="NTAG216">NTAG216</option>
                <option value="NTAG424_DNA">NTAG424 DNA</option>
                <option value="unknown">Unknown</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold text-obsidian">
                Tag Label
              </label>
              <input
                name="tag_label"
                maxLength={60}
                placeholder="Collar #01"
                className="w-full rounded-xl border border-hairline bg-ivory/40 px-3.5 py-2.5 text-sm outline-none focus:border-obsidian focus:bg-white"
              />
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={pending}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-obsidian px-4 py-2.5 text-sm font-semibold text-ivory transition hover:bg-obsidian-soft disabled:opacity-60"
              >
                {pending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-bronze" />
                    Creating…
                  </>
                ) : (
                  'Generate URL'
                )}
              </button>
            </div>
          </div>

          {/* Garment Image Upload / Preview Right Inside Tag Flow */}
          <div className="rounded-2xl border border-hairline bg-ivory/45 p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              {selectedProduct && (
                <div className="flex shrink-0 items-center gap-2.5 pr-2">
                  {selectedProduct.image_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={selectedProduct.image_url}
                      alt={selectedProduct.name}
                      className="h-12 w-12 rounded-xl border border-hairline object-cover"
                    />
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-slate-ink ring-1 ring-hairline">
                      <Package className="h-4 w-4" />
                    </div>
                  )}
                  <div className="text-xs">
                    <p className="font-semibold text-obsidian">
                      {selectedProduct.name}
                    </p>
                    <p className="font-mono text-[10px] text-slate-ink">
                      {selectedProduct.image_url
                        ? 'Current cloth photo'
                        : 'No photo yet'}
                    </p>
                  </div>
                </div>
              )}

              <div className="flex-1">
                <ImageUploadField
                  key={selectedId || 'default'}
                  name="image_url"
                  label="Cloth / Garment Photo (optional — saves to this product)"
                  organizationId={organizationId}
                  folder="products"
                  defaultValue={selectedProduct?.image_url || ''}
                />
              </div>
            </div>
          </div>

          {/* Brand Website, Linktree, Instagram & TikTok Links */}
          <div className="rounded-2xl border border-hairline bg-ivory/45 p-4">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold text-obsidian">
              <Link2 className="h-4 w-4 text-bronze-dark" />
              Brand Links Shown When Customer Taps This Tag (optional)
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-obsidian">
                  Website URL
                </label>
                <input
                  name="website_url"
                  type="url"
                  defaultValue={brandLinks?.website_url || ''}
                  placeholder="https://yourbrand.com"
                  className="w-full rounded-xl border border-hairline bg-white px-3 py-2 text-xs outline-none focus:border-obsidian"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-obsidian">
                  Linktree / Bio Link
                </label>
                <input
                  name="linktree_url"
                  type="url"
                  defaultValue={brandLinks?.linktree_url || ''}
                  placeholder="https://linktr.ee/brand"
                  className="w-full rounded-xl border border-hairline bg-white px-3 py-2 text-xs outline-none focus:border-obsidian"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-obsidian">
                  Instagram URL
                </label>
                <input
                  name="instagram_url"
                  type="url"
                  defaultValue={brandLinks?.instagram_url || ''}
                  placeholder="https://instagram.com/brand"
                  className="w-full rounded-xl border border-hairline bg-white px-3 py-2 text-xs outline-none focus:border-obsidian"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-obsidian">
                  TikTok URL
                </label>
                <input
                  name="tiktok_url"
                  type="url"
                  defaultValue={brandLinks?.tiktok_url || ''}
                  placeholder="https://tiktok.com/@brand"
                  className="w-full rounded-xl border border-hairline bg-white px-3 py-2 text-xs outline-none focus:border-obsidian"
                />
              </div>
            </div>
          </div>
        </form>
      )}

      {state.error && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
          <ShieldAlert className="h-4 w-4 shrink-0" />
          {state.error}
        </div>
      )}

      {state.publicUrl && (
        <div className="mt-5 rounded-2xl border border-sage bg-sage/20 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-sage-deep">
                One-time Tag URL Created
              </p>
              <p className="mt-0.5 text-sm font-bold text-obsidian">
                {state.productName}{' '}
                <span className="font-mono text-xs text-slate-ink">
                  ({state.productRef})
                </span>
              </p>
            </div>
            <span className="rounded-full bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-obsidian">
              {state.chipType}
            </span>
          </div>

          <div className="mt-3 rounded-xl border border-hairline bg-white px-3.5 py-3 font-mono text-xs break-all text-obsidian">
            {state.publicUrl}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleCopy(state.publicUrl!)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-obsidian px-4 py-2 text-xs font-semibold text-ivory transition hover:bg-obsidian-soft"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-sage" />
                  Copied to clipboard
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-bronze" />
                  Copy URL
                </>
              )}
            </button>

            <a
              href={state.publicUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-hairline bg-white px-4 py-2 text-xs font-semibold text-obsidian transition hover:border-obsidian/40"
            >
              Test verification page
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <p className="mt-3 text-[11px] leading-relaxed text-sage-deep">
            <strong>Important:</strong> Copy this URL now. For security, only its
            SHA-256 hash is saved in the database, so this raw link cannot be
            shown again. Write it as a URI record to your NTAG215 tag using NFC
            Tools.
          </p>
        </div>
      )}
    </div>
  );
}
