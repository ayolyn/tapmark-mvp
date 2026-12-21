'use client';

import { useState } from 'react';
import { ImagePlus, Loader2, X } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export default function ImageUploadField({
  name,
  label,
  organizationId,
  folder,
  defaultValue = '',
}: {
  name: string;
  label: string;
  organizationId: string;
  folder: 'products' | 'logos';
  defaultValue?: string;
}) {
  const [url, setUrl] = useState(defaultValue);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setError('Image must be under 5 MB.');
      return;
    }

    setUploading(true);
    setError(null);

    try {
      const supabase = createClient();
      const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
      const safeExt = ['jpg', 'jpeg', 'png', 'webp', 'avif'].includes(ext)
        ? ext
        : 'jpg';
      const filePath = `${organizationId}/${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${safeExt}`;

      const { error: uploadError } = await supabase.storage
        .from('brand-assets')
        .upload(filePath, file, { cacheControl: '3600', upsert: false });

      if (uploadError) {
        setError(uploadError.message);
        setUploading(false);
        return;
      }

      const { data } = supabase.storage.from('brand-assets').getPublicUrl(filePath);
      setUrl(data.publicUrl);
    } catch {
      setError('Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-obsidian">
        {label}
      </label>

      <input type="hidden" name={name} value={url} />

      <div className="flex flex-wrap items-center gap-3">
        {url && (
          <div className="relative h-14 w-14 overflow-hidden rounded-xl border border-hairline bg-ivory">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={url} alt="Uploaded preview" className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={() => setUrl('')}
              aria-label="Remove image"
              className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-obsidian/80 text-white hover:bg-obsidian"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        )}

        <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-hairline bg-ivory/60 px-3.5 py-2.5 text-xs font-semibold text-obsidian transition hover:border-obsidian/40 hover:bg-white">
          {uploading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin text-bronze-dark" />
              Uploading…
            </>
          ) : (
            <>
              <ImagePlus className="h-4 w-4 text-bronze-dark" />
              {url ? 'Replace image' : 'Upload image'}
            </>
          )}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            onChange={handleFileChange}
            disabled={uploading}
            className="hidden"
          />
        </label>

        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="or paste image URL (https://...)"
          className="min-w-[200px] flex-1 rounded-xl border border-hairline bg-ivory/40 px-3.5 py-2.5 text-xs outline-none focus:border-obsidian focus:bg-white"
        />
      </div>

      {error && <p className="mt-1.5 text-xs font-medium text-red-700">{error}</p>}
    </div>
  );
}
