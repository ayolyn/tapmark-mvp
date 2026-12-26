import Link from 'next/link';
import { Package, Search, Tag } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { requireWorkspace } from '@/lib/workspace';
import ProductCreator from './ProductCreator';
import { updateProductStatus } from './actions';

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = '' } = await searchParams;
  const query = q.trim().toLowerCase();
  const workspace = await requireWorkspace();
  const supabase = await createClient();

  const [{ data: products }, { data: collections }] = await Promise.all([
    supabase
      .from('products')
      .select(
        'id, name, product_ref, category, image_url, status, created_at, collections(name)'
      )
      .eq('organization_id', workspace.organizationId)
      .order('created_at', { ascending: false }),
    supabase
      .from('collections')
      .select('id, name')
      .eq('organization_id', workspace.organizationId)
      .order('name', { ascending: true }),
  ]);

  const allProducts = products ?? [];
  const productList = query
    ? allProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.product_ref.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      )
    : allProducts;
  const collectionList = collections ?? [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-bronze-dark">
            Catalogue
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-obsidian sm:text-3xl">
            Products
          </h1>
        </div>
        <Link
          href="/dashboard/tags"
          className="inline-flex items-center gap-2 rounded-xl bg-obsidian px-4 py-2.5 text-xs font-semibold text-ivory transition hover:bg-obsidian-soft"
        >
          <Tag className="h-3.5 w-3.5 text-bronze" />
          Assign NFC Tags
        </Link>
      </div>

      {/* Add Product Card with live loading & feedback */}
      <ProductCreator
        organizationId={workspace.organizationId}
        collections={collectionList}
      />

      {/* Product Registry Table */}
      <div className="rounded-2xl border border-hairline bg-white p-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <h2 className="font-display text-base font-bold text-obsidian">
            Registered Products ({productList.length})
          </h2>

          <form method="get" className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-ink" />
            <input
              name="q"
              defaultValue={q}
              placeholder="Search name or ref (AYO-001)…"
              className="w-full rounded-xl border border-hairline bg-ivory/50 py-2 pl-8 pr-3 text-xs outline-none focus:border-obsidian focus:bg-white"
            />
          </form>
        </div>

        {productList.length === 0 ? (
          <div className="mt-5 rounded-2xl border border-dashed border-hairline bg-ivory/50 p-8 text-center">
            <Package className="mx-auto h-7 w-7 text-slate-ink" />
            <p className="mt-2 text-sm font-semibold text-obsidian">
              {query ? 'No matching products found' : 'No products registered yet'}
            </p>
            <p className="mt-1 text-xs text-slate-ink">
              {query
                ? 'Try clearing your search filter.'
                : 'Use the form above to add your first garment (e.g. AYO-001).'}
            </p>
          </div>
        ) : (
          <>
            {/* Mobile Stacked Product Cards */}
            <div className="mt-4 space-y-3 md:hidden">
              {productList.map((p) => {
                const col =
                  p.collections && !Array.isArray(p.collections)
                    ? (p.collections as { name: string }).name
                    : null;
                return (
                  <div
                    key={p.id}
                    className="rounded-2xl border border-hairline bg-ivory/40 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        {p.image_url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={p.image_url}
                            alt={p.name}
                            className="h-11 w-11 shrink-0 rounded-xl border border-hairline object-cover"
                          />
                        ) : (
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-slate-ink ring-1 ring-hairline">
                            <Package className="h-4 w-4" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-obsidian">
                            {p.name}
                          </p>
                          <p className="font-mono text-[11px] font-semibold text-slate-ink">
                            {p.product_ref} · {p.category}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold capitalize ${
                          p.status === 'published'
                            ? 'bg-sage/35 text-sage-deep'
                            : p.status === 'archived'
                              ? 'bg-neutral-100 text-neutral-600'
                              : 'bg-bronze/20 text-bronze-dark'
                        }`}
                      >
                        {p.status}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-hairline/80 pt-3">
                      <span className="text-[11px] text-slate-ink">
                        {col || 'No collection'}
                      </span>
                      <form action={updateProductStatus}>
                        <input type="hidden" name="product_id" value={p.id} />
                        {p.status !== 'published' ? (
                          <button
                            type="submit"
                            name="status"
                            value="published"
                            className="rounded-lg border border-sage bg-sage/20 px-3 py-1.5 text-[11px] font-semibold text-sage-deep"
                          >
                            Publish
                          </button>
                        ) : (
                          <button
                            type="submit"
                            name="status"
                            value="archived"
                            className="rounded-lg border border-hairline bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-ink"
                          >
                            Archive
                          </button>
                        )}
                      </form>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Desktop Product Table */}
            <div className="mt-4 hidden overflow-x-auto md:block">
              <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-hairline text-[11px] font-semibold uppercase tracking-wider text-slate-ink">
                  <th className="py-3 pr-4">Product</th>
                  <th className="py-3 pr-4">Reference</th>
                  <th className="py-3 pr-4">Collection</th>
                  <th className="py-3 pr-4">Category</th>
                  <th className="py-3 pr-4">Status</th>
                  <th className="py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline/70">
                {productList.map((p) => {
                  const col =
                    p.collections && !Array.isArray(p.collections)
                      ? (p.collections as { name: string }).name
                      : '—';
                  return (
                    <tr key={p.id} className="hover:bg-ivory/40">
                      <td className="py-3.5 pr-4">
                        <div className="flex items-center gap-3">
                          {p.image_url ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={p.image_url}
                              alt={p.name}
                              className="h-9 w-9 rounded-lg border border-hairline object-cover"
                            />
                          ) : (
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-ivory text-slate-ink">
                              <Package className="h-4 w-4" />
                            </div>
                          )}
                          <span className="font-semibold text-obsidian">
                            {p.name}
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 pr-4 font-mono font-semibold text-obsidian">
                        {p.product_ref}
                      </td>
                      <td className="py-3.5 pr-4 text-slate-ink">{col}</td>
                      <td className="py-3.5 pr-4 text-slate-ink">{p.category}</td>
                      <td className="py-3.5 pr-4">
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
                      <td className="py-3.5 text-right">
                        <form
                          action={updateProductStatus}
                          className="inline-flex gap-1.5"
                        >
                          <input type="hidden" name="product_id" value={p.id} />
                          {p.status !== 'published' ? (
                            <button
                              type="submit"
                              name="status"
                              value="published"
                              className="rounded-lg border border-sage bg-sage/20 px-2.5 py-1 text-[11px] font-semibold text-sage-deep hover:bg-sage/35"
                            >
                              Publish
                            </button>
                          ) : (
                            <button
                              type="submit"
                              name="status"
                              value="archived"
                              className="rounded-lg border border-hairline px-2.5 py-1 text-[11px] font-semibold text-slate-ink hover:bg-ivory"
                            >
                              Archive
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
    </div>
  );
}
