import { FolderKanban, Plus } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { requireWorkspace } from '@/lib/workspace';
import { createCollection } from './actions';

export default async function CollectionsPage() {
  const workspace = await requireWorkspace();
  const supabase = await createClient();

  const { data: collections } = await supabase
    .from('collections')
    .select('id, name, season, description, created_at, products(id)')
    .eq('organization_id', workspace.organizationId)
    .order('created_at', { ascending: false });

  const list = collections ?? [];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-bronze-dark">
          Releases
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-obsidian sm:text-3xl">
          Collections
        </h1>
      </div>

      <div className="rounded-2xl border border-hairline bg-white p-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ivory text-obsidian">
            <Plus className="h-4 w-4" />
          </div>
          <div>
            <h2 className="font-display text-base font-bold text-obsidian">
              Create a collection
            </h2>
            <p className="text-xs text-slate-ink">
              Group garments by drop, capsule, or season (e.g. First Edition).
            </p>
          </div>
        </div>

        <form
          action={createCollection}
          className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-4"
        >
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-obsidian">
              Collection Name *
            </label>
            <input
              name="name"
              required
              maxLength={80}
              placeholder="First Edition"
              className="w-full rounded-xl border border-hairline bg-ivory/40 px-3.5 py-2.5 text-sm outline-none focus:border-obsidian focus:bg-white"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-obsidian">
              Season / Drop
            </label>
            <input
              name="season"
              maxLength={40}
              placeholder="AW 2026"
              className="w-full rounded-xl border border-hairline bg-ivory/40 px-3.5 py-2.5 text-sm outline-none focus:border-obsidian focus:bg-white"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-obsidian">
              Short Note
            </label>
            <input
              name="description"
              maxLength={400}
              placeholder="Launch capsule of 50 tagged pieces"
              className="w-full rounded-xl border border-hairline bg-ivory/40 px-3.5 py-2.5 text-sm outline-none focus:border-obsidian focus:bg-white"
            />
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              className="w-full rounded-xl bg-obsidian px-4 py-2.5 text-sm font-semibold text-ivory transition hover:bg-obsidian-soft"
            >
              Add Collection
            </button>
          </div>
        </form>
      </div>

      {list.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-hairline bg-white p-10 text-center">
          <FolderKanban className="mx-auto h-7 w-7 text-slate-ink" />
          <p className="mt-2 text-sm font-semibold text-obsidian">
            No collections yet
          </p>
          <p className="mt-1 text-xs text-slate-ink">
            Create your first capsule above to organise your product registry.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {list.map((c) => {
            const count = Array.isArray(c.products) ? c.products.length : 0;
            return (
              <div
                key={c.id}
                className="rounded-2xl border border-hairline bg-white p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-ivory px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-ink">
                    {c.season || 'Capsule'}
                  </span>
                  <span className="text-xs font-semibold text-sage-deep">
                    {count} {count === 1 ? 'product' : 'products'}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-obsidian">
                  {c.name}
                </h3>
                {c.description && (
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-ink">
                    {c.description}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
