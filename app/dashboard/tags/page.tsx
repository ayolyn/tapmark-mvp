import { AlertTriangle, Tag } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { requireWorkspace } from '@/lib/workspace';
import TagCreator from './TagCreator';
import { updateTagStatus } from './actions';

export default async function TagsPage() {
  const workspace = await requireWorkspace();
  const supabase = await createClient();

  const [{ data: products }, { data: tags }] = await Promise.all([
    supabase
      .from('products')
      .select('id, name, product_ref, image_url')
      .eq('organization_id', workspace.organizationId)
      .order('created_at', { ascending: false }),
    supabase
      .from('nfc_tags')
      .select(
        'id, tag_label, chip_type, status, revoked_reason, created_at, tag_assignments(product_id, products(name, product_ref, image_url))'
      )
      .eq('organization_id', workspace.organizationId)
      .order('created_at', { ascending: false }),
  ]);

  const productList = products ?? [];
  const tagList = tags ?? [];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-bronze-dark">
          Physical Identity
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-obsidian sm:text-3xl">
          NFC Tags
        </h1>
      </div>

      <TagCreator
        organizationId={workspace.organizationId}
        products={productList}
        brandLinks={workspace.brandProfile}
      />

      <div className="rounded-2xl border border-hairline bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-bold text-obsidian">
            Tag Inventory ({tagList.length})
          </h2>
        </div>

        {tagList.length === 0 ? (
          <div className="mt-5 rounded-2xl border border-dashed border-hairline bg-ivory/50 p-8 text-center">
            <Tag className="mx-auto h-7 w-7 text-slate-ink" />
            <p className="mt-2 text-sm font-semibold text-obsidian">
              No NFC tags issued yet
            </p>
            <p className="mt-1 text-xs text-slate-ink">
              Generate your first verification URL above and test it immediately in
              your browser or write it to an NTAG215 card.
            </p>
          </div>
        ) : (
          <>
            {/* Mobile Stacked Tag Cards */}
            <div className="mt-4 space-y-3 md:hidden">
              {tagList.map((t) => {
                const assignment = Array.isArray(t.tag_assignments)
                  ? t.tag_assignments[0]
                  : null;
                const rawProducts = assignment?.products;
                const p = (
                  Array.isArray(rawProducts) ? rawProducts[0] : rawProducts
                ) as
                  | { name?: string; product_ref?: string; image_url?: string | null }
                  | null
                  | undefined;
                return (
                  <div
                    key={t.id}
                    className="rounded-2xl border border-hairline bg-ivory/40 p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        {p?.image_url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={p.image_url}
                            alt={p.name || 'Garment'}
                            className="h-11 w-11 shrink-0 rounded-xl border border-hairline object-cover"
                          />
                        ) : (
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-slate-ink ring-1 ring-hairline">
                            <Tag className="h-4 w-4" />
                          </div>
                        )}
                        <div>
                          <p className="font-mono text-xs font-bold text-obsidian">
                            {t.tag_label || t.id.slice(0, 8)}
                          </p>
                          <p className="mt-0.5 text-sm font-semibold text-obsidian">
                            {p?.name || 'Unassigned'}{' '}
                            {p?.product_ref && (
                              <span className="font-mono text-[11px] text-slate-ink">
                                ({p.product_ref})
                              </span>
                            )}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold capitalize ${
                          t.status === 'assigned'
                            ? 'bg-sage/35 text-sage-deep'
                            : t.status === 'flagged'
                              ? 'bg-amber-100 text-amber-900'
                              : 'bg-red-50 text-red-700'
                        }`}
                      >
                        {t.status === 'assigned' ? 'Active' : t.status}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-hairline/80 pt-3">
                      <span className="font-mono text-[11px] text-slate-ink">
                        {t.chip_type} · {new Date(t.created_at).toLocaleDateString()}
                      </span>
                      <form action={updateTagStatus} className="inline-flex gap-1.5">
                        <input type="hidden" name="tag_id" value={t.id} />
                        {t.status !== 'assigned' && (
                          <button
                            type="submit"
                            name="status"
                            value="assigned"
                            className="rounded-lg border border-sage bg-sage/20 px-2.5 py-1 text-[11px] font-semibold text-sage-deep"
                          >
                            Reactivate
                          </button>
                        )}
                        {t.status !== 'flagged' && (
                          <button
                            type="submit"
                            name="status"
                            value="flagged"
                            className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800"
                          >
                            Flag
                          </button>
                        )}
                        {t.status !== 'revoked' && (
                          <button
                            type="submit"
                            name="status"
                            value="revoked"
                            className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-700"
                          >
                            Revoke
                          </button>
                        )}
                      </form>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Desktop Tag Table */}
            <div className="mt-4 hidden overflow-x-auto md:block">
              <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-hairline text-[11px] font-semibold uppercase tracking-wider text-slate-ink">
                  <th className="py-3 pr-4">Tag Label</th>
                  <th className="py-3 pr-4">Assigned Product</th>
                  <th className="py-3 pr-4">Chip</th>
                  <th className="py-3 pr-4">Status</th>
                  <th className="py-3 pr-4">Issued</th>
                  <th className="py-3 text-right">Lifecycle</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline/70">
                {tagList.map((t) => {
                  const assignment = Array.isArray(t.tag_assignments)
                    ? t.tag_assignments[0]
                    : null;
                  const rawProducts = assignment?.products;
                  const p = (
                    Array.isArray(rawProducts) ? rawProducts[0] : rawProducts
                  ) as
                    | { name?: string; product_ref?: string; image_url?: string | null }
                    | null
                    | undefined;
                  return (
                    <tr key={t.id} className="hover:bg-ivory/40">
                      <td className="py-3.5 pr-4 font-mono font-semibold text-obsidian">
                        {t.tag_label || t.id.slice(0, 8)}
                      </td>
                      <td className="py-3.5 pr-4 font-medium text-obsidian">
                        <div className="flex items-center gap-2.5">
                          {p?.image_url ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={p.image_url}
                              alt={p.name || 'Garment'}
                              className="h-8 w-8 shrink-0 rounded-lg border border-hairline object-cover"
                            />
                          ) : (
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-ivory text-slate-ink">
                              <Tag className="h-3.5 w-3.5" />
                            </div>
                          )}
                          <span>
                            {p?.name || 'Unassigned'}{' '}
                            {p?.product_ref && (
                              <span className="font-mono text-[11px] text-slate-ink">
                                ({p.product_ref})
                              </span>
                            )}
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 pr-4 font-mono text-slate-ink">
                        {t.chip_type}
                      </td>
                      <td className="py-3.5 pr-4">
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
                      <td className="py-3.5 pr-4 text-slate-ink">
                        {new Date(t.created_at).toLocaleDateString()}
                      </td>
                      <td className="py-3.5 text-right">
                        <form
                          action={updateTagStatus}
                          className="inline-flex flex-wrap justify-end gap-1.5"
                        >
                          <input type="hidden" name="tag_id" value={t.id} />
                          {t.status !== 'assigned' && (
                            <button
                              type="submit"
                              name="status"
                              value="assigned"
                              className="rounded-lg border border-sage bg-sage/20 px-2.5 py-1 text-[11px] font-semibold text-sage-deep hover:bg-sage/35"
                            >
                              Reactivate
                            </button>
                          )}
                          {t.status !== 'flagged' && (
                            <button
                              type="submit"
                              name="status"
                              value="flagged"
                              className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800 hover:bg-amber-100"
                            >
                              Flag
                            </button>
                          )}
                          {t.status !== 'revoked' && (
                            <button
                              type="submit"
                              name="status"
                              value="revoked"
                              className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-700 hover:bg-red-100"
                            >
                              Revoke
                            </button>
                          )}
                        </form>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            </div>
          </>
        )}
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-hairline bg-ivory px-5 py-4 text-xs leading-relaxed text-slate-ink">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-bronze-dark" />
        <p>
          <strong>Hardware security note:</strong> NTAG215 is a standard NFC Forum
          Type 2 chip. Generated URLs are 256-bit random tokens stored as SHA-256
          hashes, confirming database registration. Because a static URL can be
          copied, TAPMARK reports registry status rather than cryptographic proof
          until paired with NTAG424 DNA hardware.
        </p>
      </div>
    </div>
  );
}
