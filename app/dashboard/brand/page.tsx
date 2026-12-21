import { Palette } from 'lucide-react';
import { requireWorkspace } from '@/lib/workspace';
import ImageUploadField from '@/components/ImageUploadField';
import { updateBrandProfile } from './actions';

export default async function BrandProfilePage() {
  const workspace = await requireWorkspace();
  const bp = workspace.brandProfile;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-bronze-dark">
          Identity
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-obsidian sm:text-3xl">
          Brand Profile
        </h1>
        <p className="mt-1 text-sm text-slate-ink">
          This information appears on every customer product verification page when
          your NFC tags are tapped.
        </p>
      </div>

      <div className="max-w-3xl rounded-2xl border border-hairline bg-white p-6">
        <div className="flex items-center gap-2.5 border-b border-hairline pb-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ivory text-obsidian">
            <Palette className="h-4 w-4" />
          </div>
          <div>
            <h2 className="font-display text-base font-bold text-obsidian">
              Public Brand Details
            </h2>
            <p className="text-xs text-slate-ink">
              Customise your brand name, story, logo, and official customer links.
            </p>
          </div>
        </div>

        <form action={updateBrandProfile} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-obsidian">
                Brand Display Name *
              </label>
              <input
                name="display_name"
                required
                maxLength={120}
                defaultValue={bp?.display_name || workspace.organizationName}
                placeholder="AYO Clothing"
                className="w-full rounded-xl border border-hairline bg-ivory/40 px-3.5 py-2.5 text-sm outline-none focus:border-obsidian focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-obsidian">
                Support Email
              </label>
              <input
                name="support_email"
                type="email"
                defaultValue={bp?.support_email || ''}
                placeholder="support@ayoclothing.com"
                className="w-full rounded-xl border border-hairline bg-ivory/40 px-3.5 py-2.5 text-sm outline-none focus:border-obsidian focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-obsidian">
              Tagline / Short Description
            </label>
            <input
              name="description"
              maxLength={400}
              defaultValue={bp?.description || ''}
              placeholder="Contemporary heavyweight essentials crafted in Lagos."
              className="w-full rounded-xl border border-hairline bg-ivory/40 px-3.5 py-2.5 text-sm outline-none focus:border-obsidian focus:bg-white"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-obsidian">
              Brand Story (shown on verification pages)
            </label>
            <textarea
              name="brand_story"
              rows={4}
              maxLength={1500}
              defaultValue={bp?.brand_story || ''}
              placeholder="Tell customers about your craftsmanship, limited editions, and authenticity commitment."
              className="w-full rounded-xl border border-hairline bg-ivory/40 px-3.5 py-2.5 text-sm outline-none focus:border-obsidian focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-obsidian">
                Official Website URL
              </label>
              <input
                name="website_url"
                type="url"
                defaultValue={bp?.website_url || ''}
                placeholder="https://ayoclothing.com"
                className="w-full rounded-xl border border-hairline bg-ivory/40 px-3.5 py-2.5 text-sm outline-none focus:border-obsidian focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-obsidian">
                Instagram / Social URL
              </label>
              <input
                name="instagram_url"
                type="url"
                defaultValue={bp?.instagram_url || ''}
                placeholder="https://instagram.com/ayoclothing"
                className="w-full rounded-xl border border-hairline bg-ivory/40 px-3.5 py-2.5 text-sm outline-none focus:border-obsidian focus:bg-white"
              />
            </div>
          </div>

          <ImageUploadField
            name="logo_url"
            label="Brand Logo (upload or paste URL)"
            organizationId={workspace.organizationId}
            folder="logos"
            defaultValue={bp?.logo_url || ''}
          />

          <div className="pt-2">
            <button
              type="submit"
              className="rounded-xl bg-obsidian px-6 py-2.5 text-sm font-semibold text-ivory transition hover:bg-obsidian-soft"
            >
              Save Brand Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
