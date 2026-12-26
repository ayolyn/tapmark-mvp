'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import { requireWorkspace } from '@/lib/workspace';

export type ProductActionState = {
  error?: string;
  success?: {
    name: string;
    productRef: string;
  };
};

const productSchema = z.object({
  name: z.string().trim().min(1, 'Product name is required').max(120),
  product_ref: z
    .string()
    .trim()
    .min(2, 'Reference must be at least 2 characters')
    .max(40)
    .regex(/^[A-Za-z0-9-_]+$/, 'Use letters, numbers, hyphens, or underscores'),
  category: z.string().trim().min(1).max(60).default('Apparel'),
  collection_id: z.string().uuid().optional().or(z.literal('')),
  description: z.string().trim().max(1000).optional(),
  material_info: z.string().trim().max(500).optional(),
  care_instructions: z.string().trim().max(500).optional(),
  image_url: z.string().trim().url().optional().or(z.literal('')),
  product_url: z.string().trim().url().optional().or(z.literal('')),
});

export async function createProductAction(
  _prev: ProductActionState,
  formData: FormData
): Promise<ProductActionState> {
  const workspace = await requireWorkspace();
  const parsed = productSchema.safeParse({
    name: formData.get('name'),
    product_ref: formData.get('product_ref'),
    category: formData.get('category') || 'Apparel',
    collection_id: formData.get('collection_id') || '',
    description: formData.get('description') || undefined,
    material_info: formData.get('material_info') || undefined,
    care_instructions: formData.get('care_instructions') || undefined,
    image_url: formData.get('image_url') || '',
    product_url: formData.get('product_url') || '',
  });

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message || 'Please check your product details.',
    };
  }

  const normalizedRef = parsed.data.product_ref.toUpperCase();
  const supabase = await createClient();
  const { data: created, error } = await supabase
    .from('products')
    .insert({
      organization_id: workspace.organizationId,
      name: parsed.data.name,
      product_ref: normalizedRef,
      category: parsed.data.category,
      collection_id: parsed.data.collection_id || null,
      description: parsed.data.description || null,
      material_info: parsed.data.material_info || null,
      care_instructions: parsed.data.care_instructions || null,
      image_url: parsed.data.image_url || null,
      product_url: parsed.data.product_url || null,
      status: 'published',
      created_by: workspace.user.id,
    })
    .select('id')
    .single();

  if (error) {
    if (error.code === '23505') {
      return {
        error: `Product reference "${normalizedRef}" already exists in your workspace. Try a different reference.`,
      };
    }
    return { error: error.message };
  }

  await supabase.from('audit_logs').insert({
    organization_id: workspace.organizationId,
    actor_id: workspace.user.id,
    action: 'product.created',
    entity_type: 'product',
    entity_id: created?.id ?? null,
    metadata: { product_ref: normalizedRef, name: parsed.data.name },
  });

  revalidatePath('/dashboard');
  revalidatePath('/dashboard/products');
  revalidatePath('/dashboard/tags');

  return {
    success: {
      name: parsed.data.name,
      productRef: normalizedRef,
    },
  };
}

export async function updateProductStatus(formData: FormData) {
  const workspace = await requireWorkspace();
  const productId = String(formData.get('product_id') || '');
  const status = String(formData.get('status') || '');

  if (!productId || !['draft', 'published', 'archived'].includes(status)) {
    throw new Error('Invalid status update request.');
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from('products')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', productId)
    .eq('organization_id', workspace.organizationId);

  if (error) {
    throw new Error(error.message);
  }

  await supabase.from('audit_logs').insert({
    organization_id: workspace.organizationId,
    actor_id: workspace.user.id,
    action: `product.status_${status}`,
    entity_type: 'product',
    entity_id: productId,
    metadata: { status },
  });

  revalidatePath('/dashboard');
  revalidatePath('/dashboard/products');
}
