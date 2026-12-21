'use client';

import { useActionState, useState } from 'react';
import { Check, Copy, ExternalLink, Radio, ShieldAlert } from 'lucide-react';
import { createTagAction, type TagActionState } from './actions';

const initial: TagActionState = {};

export default function TagCreator({
  products,
}: {
  products: { id: string; name: string; product_ref: string }[];
}) {
  const [state, action, pending] = useActionState(createTagAction, initial);
  const [copied, setCopied] = useState(false);

  async function handleCopy(url: string) {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  return (
    <div className="rounded-2xl border border-hairline bg-white p-6">
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-obsidian text-bronze">
          <Radio className="h-4 w-4" />
        </div>
        <div>
          <h2 className="font-display text-base font-bold text-obsidian">
            Generate an NFC Tag URL
          </h2>
          <p className="text-xs text-slate-ink">
            Creates a 256-bit high-entropy verification URL stored only as a SHA-256
            hash. Copy it immediately to write onto your NTAG215 card.
          </p>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-hairline bg-ivory/60 px-4 py-4 text-xs text-slate-ink">
          Register at least one product (e.g. <strong>AYO-001</strong>) in the
          Products tab before generating an NFC tag link.
        </div>
      ) : (
        <form
          action={action}
          className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end"
        >
          <div className="md:col-span-5">
            <label className="mb-1.5 block text-xs font-semibold text-obsidian">
              Product *
            </label>
            <select
              name="product_id"
              required
              defaultValue=""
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
              Label (optional)
            </label>
            <input
              name="tag_label"
              maxLength={60}
              placeholder="Card #01"
              className="w-full rounded-xl border border-hairline bg-ivory/40 px-3.5 py-2.5 text-sm outline-none focus:border-obsidian focus:bg-white"
            />
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={pending}
              className="w-full rounded-xl bg-obsidian px-4 py-2.5 text-sm font-semibold text-ivory transition hover:bg-obsidian-soft disabled:opacity-60"
            >
              {pending ? 'Generating…' : 'Generate URL'}
            </button>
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
            SHA-256 hash is saved in the database, so this raw link cannot be shown
            again. Write it as a URI record to your NTAG215 card using NFC Tools.
          </p>
        </div>
      )}
    </div>
  );
}
