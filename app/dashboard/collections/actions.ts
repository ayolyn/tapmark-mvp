'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import { requireWorkspace } from '@/lib/workspace';

const collectionSchema = z.object({
  name: z.string().trim().min(1, 'Collection name is required').max(80),
  season: z.string().trim().max(40).optional(),
  description: z.string().trim().max(400).optional(),
});

export async function createCollection(formData: FormData) {
  const workspace = await requireWorkspace();
  const parsed = collectionSchema.safeParse({
    name: formData.get('name'),
    season: formData.get('season') || undefined,
    description: formData.get('description') || undefined,
  });

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message || 'Invalid collection details.');
  }

  const supabase = await createClient();
  const { error } = await supabase.from('collections').insert({
    organization_id: workspace.organizationId,
    name: parsed.data.name,
    season: parsed.data.season || null,
    description: parsed.data.description || null,
  });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath('/dashboard/collections');
  revalidatePath('/dashboard/products');
}
