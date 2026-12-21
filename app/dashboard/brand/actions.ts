'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import { requireWorkspace } from '@/lib/workspace';

const brandSchema = z.object({
  display_name: z.string().trim().min(1, 'Brand name is required').max(120),
  description: z.string().trim().max(400).optional(),
  brand_story: z.string().trim().max(1500).optional(),
  website_url: z.string().trim().url().optional().or(z.literal('')),
  instagram_url: z.string().trim().url().optional().or(z.literal('')),
  support_email: z.string().trim().email().optional().or(z.literal('')),
  logo_url: z.string().trim().url().optional().or(z.literal('')),
});

export async function updateBrandProfile(formData: FormData) {
  const workspace = await requireWorkspace();
  const parsed = brandSchema.safeParse({
    display_name: formData.get('display_name'),
    description: formData.get('description') || undefined,
    brand_story: formData.get('brand_story') || undefined,
    website_url: formData.get('website_url') || '',
    instagram_url: formData.get('instagram_url') || '',
    support_email: formData.get('support_email') || '',
    logo_url: formData.get('logo_url') || '',
  });

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message || 'Invalid brand profile details.');
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from('brand_profiles')
    .upsert({
      organization_id: workspace.organizationId,
      display_name: parsed.data.display_name,
      description: parsed.data.description || null,
      brand_story: parsed.data.brand_story || null,
      website_url: parsed.data.website_url || null,
      instagram_url: parsed.data.instagram_url || null,
      support_email: parsed.data.support_email || null,
      logo_url: parsed.data.logo_url || null,
      updated_at: new Date().toISOString(),
    });

  if (error) {
    throw new Error(error.message);
  }

  if (workspace.role === 'owner') {
    await supabase
      .from('organizations')
      .update({ name: parsed.data.display_name })
      .eq('id', workspace.organizationId);
  }

  revalidatePath('/dashboard');
  revalidatePath('/dashboard/brand');
}
