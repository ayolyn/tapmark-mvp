import { ExternalLink, Globe, Link2, Palette, Smartphone } from 'lucide-react';
import { requireWorkspace } from '@/lib/workspace';
import ImageUploadField from '@/components/ImageUploadField';
import { updateBrandProfile } from './actions';

export default async function BrandProfilePage() {
  const workspace = await requireWorkspace();
  const bp = workspace.brandProfile;
  const brandName = bp?.display_name || workspace.organizationName;

  const previewLinks = [
    { label: 'All Links (Linktree)', url: bp?.linktree_url },
    { label: 'Official Website', url: bp?.website_url },
    { label: 'Instagram', url: bp?.instagram_url },
    { label: 'TikTok', url: bp?.tiktok_url },
    { label: 'WhatsApp', url: bp?.whatsapp_url },
    { label: 'X / Twitter', url: bp?.twitter_url },
  ].filter((l) => Boolean(l.url));

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-bronze-dark">
          Identity &amp; Profile Links
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-obsidian sm:text-3xl">
          Brand Profile
        </h1>
        <p className="mt-1 text-sm text-slate-ink">
          Add your website, Linktree, Instagram, TikTok, and WhatsApp links — they
          appear as tappable buttons whenever a customer scans your NFC tag.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Form Column */}
        <div className="rounded-2xl border border-hairline bg-white p-6 xl:col-span-8">
          <div className="flex items-center gap-2.5 border-b border-hairline pb-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ivory text-obsidian">
              <Palette className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-obsidian">
                Public Brand &amp; Linktree Settings
              </h2>
              <p className="text-xs text-slate-ink">
                Every NFC tag page acts as both a product passport and your brand link
                hub.
              </p>
            </div>
          </div>

          <form action={updateBrandProfile} className="mt-5 space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-obsidian">
                  Brand Display Name *
                </label>
                <input
                  name="display_name"
                  required
                  maxLength={120}
                  defaultValue={brandName}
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
                Tagline / Short Bio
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
                rows={3}
                maxLength={1500}
                defaultValue={bp?.brand_story || ''}
                placeholder="Tell customers about your craftsmanship, limited editions, and authenticity commitment."
                className="w-full rounded-xl border border-hairline bg-ivory/40 px-3.5 py-2.5 text-sm outline-none focus:border-obsidian focus:bg-white"
              />
            </div>

            {/* Profile & Linktree Links */}
            <div className="rounded-2xl border border-hairline bg-ivory/50 p-4">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold text-obsidian">
                <Link2 className="h-4 w-4 text-bronze-dark" />
                Website, Linktree &amp; Social Profile Links
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-obsidian">
                    Linktree / Bio Link URL
                  </label>
                  <input
                    name="linktree_url"
                    type="url"
                    defaultValue={bp?.linktree_url || ''}
                    placeholder="https://linktr.ee/ayoclothing"
                    className="w-full rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-xs outline-none focus:border-obsidian"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-obsidian">
                    Official Website URL
                  </label>
                  <input
                    name="website_url"
                    type="url"
                    defaultValue={bp?.website_url || ''}
                    placeholder="https://ayoclothing.com"
                    className="w-full rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-xs outline-none focus:border-obsidian"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-obsidian">
                    Instagram URL
                  </label>
                  <input
                    name="instagram_url"
                    type="url"
                    defaultValue={bp?.instagram_url || ''}
                    placeholder="https://instagram.com/ayoclothing"
                    className="w-full rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-xs outline-none focus:border-obsidian"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-obsidian">
                    TikTok URL
                  </label>
                  <input
                    name="tiktok_url"
                    type="url"
                    defaultValue={bp?.tiktok_url || ''}
                    placeholder="https://tiktok.com/@ayoclothing"
                    className="w-full rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-xs outline-none focus:border-obsidian"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-obsidian">
                    WhatsApp Link
                  </label>
                  <input
                    name="whatsapp_url"
                    type="url"
                    defaultValue={bp?.whatsapp_url || ''}
                    placeholder="https://wa.me/2348000000000"
                    className="w-full rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-xs outline-none focus:border-obsidian"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-obsidian">
                    X / Twitter URL
                  </label>
                  <input
                    name="twitter_url"
                    type="url"
                    defaultValue={bp?.twitter_url || ''}
                    placeholder="https://x.com/ayoclothing"
                    className="w-full rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-xs outline-none focus:border-obsidian"
                  />
                </div>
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

        {/* Live Mobile Card Preview Column */}
        <div className="xl:col-span-4">
          <div className="sticky top-24 rounded-2xl border border-hairline bg-obsidian p-5 text-ivory">
            <div className="flex items-center gap-2 text-xs font-bold text-bronze">
              <Smartphone className="h-4 w-4" />
              Customer Tap Link Preview
            </div>
            <p className="mt-1 text-[11px] text-ivory/65">
              How your brand links appear on every NFC verification page.
            </p>

            <div className="mt-4 rounded-2xl bg-ivory p-4 text-obsidian">
              <div className="flex items-center gap-2.5 border-b border-hairline pb-3">
                {bp?.logo_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={bp.logo_url}
                    alt={brandName}
                    className="h-9 w-9 rounded-xl object-cover"
                  />
                ) : (
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-obsidian font-display text-xs font-extrabold text-bronze">
                    {brandName.slice(0, 2).toUpperCase()}
                  </div>
                )}
                <div>
                  <p className="font-display text-xs font-extrabold text-obsidian">
                    {brandName}
                  </p>
                  <p className="text-[10px] text-slate-ink">
                    {bp?.description || 'Verified Brand Workspace'}
                  </p>
                </div>
              </div>

              <div className="mt-3 space-y-2">
                {previewLinks.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-hairline bg-white px-3 py-4 text-center text-[11px] text-slate-ink">
                    <Globe className="mx-auto mb-1 h-4 w-4 text-bronze-dark" />
                    Add your Linktree, website, or social URLs on the left and
                    save to preview them here.
                  </div>
                ) : (
                  previewLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.url!}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-xs font-semibold text-obsidian transition hover:border-obsidian/40"
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="h-3.5 w-3.5 text-bronze-dark" />
                    </a>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
