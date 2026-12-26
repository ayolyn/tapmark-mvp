'use client';

import { useActionState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  Plus,
  ShieldAlert,
} from 'lucide-react';
import ImageUploadField from '@/components/ImageUploadField';
import { createProductAction, type ProductActionState } from './actions';

const initial: ProductActionState = {};

export default function ProductCreator({
  organizationId,
  collections,
}: {
  organizationId: string;
  collections: { id: string; name: string }[];
}) {
  const [state, action, pending] = useActionState(createProductAction, initial);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
    }
  }, [state.success]);

  return (
    <div className="rounded-2xl border border-hairline bg-white p-5 sm:p-6">
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ivory text-obsidian">
          <Plus className="h-4 w-4" />
        </div>
        <div>
          <h2 className="font-display text-base font-bold text-obsidian">
            Register a new product
          </h2>
          <p className="text-xs text-slate-ink">
            Add your garment details and cloth photo, then link an NFC tag.
          </p>
        </div>
      </div>

      {state.error && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
          <ShieldAlert className="h-4 w-4 shrink-0" />
          {state.error}
        </div>
      )}

      {state.success && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-sage bg-sage/25 px-4 py-3 text-xs text-sage-deep">
          <span className="inline-flex items-center gap-2 font-semibold">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            Registered <strong>{state.success.name}</strong> (
            <span className="font-mono">{state.success.productRef}</span>) —
            saved to your catalogue below.
          </span>
          <Link
            href="/dashboard/tags"
            className="inline-flex items-center gap-1 rounded-lg bg-obsidian px-3 py-1.5 font-semibold text-ivory hover:bg-obsidian-soft"
          >
            Generate NFC Tag
            <ArrowRight className="h-3.5 w-3.5 text-bronze" />
          </Link>
        </div>
      )}

      <form
        ref={formRef}
        action={action}
        className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"
      >
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-obsidian">
            Product Name *
          </label>
          <input
            name="name"
            required
            maxLength={120}
            placeholder="Essential Tee"
            className="w-full rounded-xl border border-hairline bg-ivory/40 px-3.5 py-2.5 text-sm outline-none focus:border-obsidian focus:bg-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-obsidian">
            Product Reference *
          </label>
          <input
            name="product_ref"
            required
            maxLength={40}
            placeholder="AT-001"
            className="w-full rounded-xl border border-hairline bg-ivory/40 px-3.5 py-2.5 font-mono text-sm uppercase outline-none focus:border-obsidian focus:bg-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-obsidian">
            Category
          </label>
          <select
            name="category"
            defaultValue="Apparel"
            className="w-full rounded-xl border border-hairline bg-ivory/40 px-3.5 py-2.5 text-sm outline-none focus:border-obsidian focus:bg-white"
          >
            <option value="Apparel">Apparel</option>
            <option value="Footwear">Footwear</option>
            <option value="Bags & Accessories">Bags &amp; Accessories</option>
            <option value="Packaging">Packaging</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-obsidian">
            Collection
          </label>
          <select
            name="collection_id"
            defaultValue=""
            className="w-full rounded-xl border border-hairline bg-ivory/40 px-3.5 py-2.5 text-sm outline-none focus:border-obsidian focus:bg-white"
          >
            <option value="">No collection</option>
            {collections.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="mb-1.5 block text-xs font-semibold text-obsidian">
            Description / Designer&apos;s Note
          </label>
          <input
            name="description"
            maxLength={1000}
            placeholder="Heavyweight 300gsm organic combed cotton tee."
            className="w-full rounded-xl border border-hairline bg-ivory/40 px-3.5 py-2.5 text-sm outline-none focus:border-obsidian focus:bg-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-obsidian">
            Material &amp; Composition
          </label>
          <input
            name="material_info"
            maxLength={500}
            placeholder="100% Organic Cotton · 300gsm"
            className="w-full rounded-xl border border-hairline bg-ivory/40 px-3.5 py-2.5 text-sm outline-none focus:border-obsidian focus:bg-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-obsidian">
            Care Instructions
          </label>
          <input
            name="care_instructions"
            maxLength={500}
            placeholder="Wash cold inside-out. Do not iron NFC label."
            className="w-full rounded-xl border border-hairline bg-ivory/40 px-3.5 py-2.5 text-sm outline-none focus:border-obsidian focus:bg-white"
          />
        </div>

        <div className="md:col-span-2 lg:col-span-2">
          <ImageUploadField
            key={state.success?.productRef || 'new'}
            name="image_url"
            label="Cloth / Garment Photo (upload or paste URL)"
            organizationId={organizationId}
            folder="products"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-obsidian">
            Product / Shop Link (optional)
          </label>
          <input
            name="product_url"
            type="url"
            placeholder="https://yourstore.com/product"
            className="w-full rounded-xl border border-hairline bg-ivory/40 px-3.5 py-2.5 text-sm outline-none focus:border-obsidian focus:bg-white"
          />
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            disabled={pending}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-obsidian px-4 py-2.5 text-sm font-semibold text-ivory transition hover:bg-obsidian-soft disabled:opacity-65"
          >
            {pending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin text-bronze" />
                Saving…
              </>
            ) : (
              'Add Product'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
