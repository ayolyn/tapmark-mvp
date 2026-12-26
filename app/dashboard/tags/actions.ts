'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { createTagToken } from '@/lib/tokens';
import { requireWorkspace } from '@/lib/workspace';

export type TagActionState = {
  error?: string;
  publicUrl?: string;
  productName?: string;
  productRef?: string;
  chipType?: string;
};

export async function createTagAction(
  _prev: TagActionState,
  formData: FormData
): Promise<TagActionState> {
  const workspace = await requireWorkspace();
  const productId = String(formData.get('product_id') || '');
  const chipType = String(formData.get('chip_type') || 'NTAG215');
  const tagLabel = String(formData.get('tag_label') || '').trim().slice(0, 60);
  const rawImageUrl = String(formData.get('image_url') || '').trim();
  const safeImageUrl =
    rawImageUrl && /^https?:\/\//i.test(rawImageUrl) ? rawImageUrl : null;

  const cleanUrl = (key: string) => {
    const val = String(formData.get(key) || '').trim();
    return val && /^https?:\/\//i.test(val) ? val : null;
  };
  const websiteUrl = cleanUrl('website_url');
  const linktreeUrl = cleanUrl('linktree_url');
  const instagramUrl = cleanUrl('instagram_url');
  const tiktokUrl = cleanUrl('tiktok_url');

  if (!productId) {
    return { error: 'Choose a product first.' };
  }
  if (
    !['NTAG213', 'NTAG215', 'NTAG216', 'NTAG424_DNA', 'unknown'].includes(
      chipType
    )
  ) {
    return { error: 'Choose a supported chip type.' };
  }

  const supabase = await createClient();
  const { data: product } = await supabase
    .from('products')
    .select('id, name, product_ref')
    .eq('id', productId)
    .eq('organization_id', workspace.organizationId)
    .maybeSingle();

  if (!product) {
    return { error: 'That product was not found in your workspace.' };
  }

  const { token, tokenHash } = createTagToken();

  const { data: tag, error: tagError } = await supabase
    .from('nfc_tags')
    .insert({
      organization_id: workspace.organizationId,
      token_hash: tokenHash,
      tag_label: tagLabel || `${product.product_ref}-${tokenHash.slice(0, 6).toUpperCase()}`,
      chip_type: chipType,
      status: 'assigned',
      created_by: workspace.user.id,
    })
    .select('id')
    .single();

  if (tagError || !tag) {
    return { error: tagError?.message || 'Could not create the tag.' };
  }

  const { error: assignmentError } = await supabase
    .from('tag_assignments')
    .insert({
      organization_id: workspace.organizationId,
      tag_id: tag.id,
      product_id: product.id,
    });

  if (assignmentError) {
    await supabase.from('nfc_tags').delete().eq('id', tag.id);
    return { error: assignmentError.message };
  }

  const productUpdate: { status: string; updated_at: string; image_url?: string } = {
    status: 'published',
    updated_at: new Date().toISOString(),
  };
  if (safeImageUrl) {
    productUpdate.image_url = safeImageUrl;
  }

  await supabase
    .from('products')
    .update(productUpdate)
    .eq('id', product.id)
    .eq('organization_id', workspace.organizationId);

  // If brand social/website links were entered while generating the tag, save them to brand_profiles
  if (websiteUrl || linktreeUrl || instagramUrl || tiktokUrl) {
    const brandPatch: Record<string, string> = {
      updated_at: new Date().toISOString(),
    };
    if (websiteUrl) brandPatch.website_url = websiteUrl;
    if (linktreeUrl) brandPatch.linktree_url = linktreeUrl;
    if (instagramUrl) brandPatch.instagram_url = instagramUrl;
    if (tiktokUrl) brandPatch.tiktok_url = tiktokUrl;

    await supabase
      .from('brand_profiles')
      .update(brandPatch)
      .eq('organization_id', workspace.organizationId);
  }

  await supabase.from('audit_logs').insert({
    organization_id: workspace.organizationId,
    actor_id: workspace.user.id,
    action: 'tag.created_and_assigned',
    entity_type: 'nfc_tag',
    entity_id: tag.id,
    metadata: { product_id: product.id, product_ref: product.product_ref, chip_type: chipType },
  });

  revalidatePath('/dashboard');
  revalidatePath('/dashboard/tags');
  revalidatePath('/dashboard/products');

  const base = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(
    /\/$/,
    ''
  );
  return {
    publicUrl: `${base}/p/${token}`,
    productName: product.name,
    productRef: product.product_ref,
    chipType,
  };
}

export async function updateTagStatus(formData: FormData) {
  const workspace = await requireWorkspace();
  const tagId = String(formData.get('tag_id') || '');
  const status = String(formData.get('status') || '');
  const reason = String(formData.get('reason') || '').trim().slice(0, 200);

  if (!tagId || !['assigned', 'revoked', 'flagged'].includes(status)) {
    throw new Error('Invalid tag status update.');
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from('nfc_tags')
    .update({
      status,
      revoked_reason: status === 'revoked' ? reason || 'Deactivated by brand' : null,
      revoked_at: status === 'revoked' ? new Date().toISOString() : null,
    })
    .eq('id', tagId)
    .eq('organization_id', workspace.organizationId);

  if (error) {
    throw new Error(error.message);
  }

  await supabase.from('audit_logs').insert({
    organization_id: workspace.organizationId,
    actor_id: workspace.user.id,
    action: `tag.status_${status}`,
    entity_type: 'nfc_tag',
    entity_id: tagId,
    metadata: { status, reason: reason || null },
  });

  revalidatePath('/dashboard');
  revalidatePath('/dashboard/tags');
}
