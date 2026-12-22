'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { requireWorkspace } from '@/lib/workspace';

export async function adminUpdateBrandAction(formData: FormData) {
  const workspace = await requireWorkspace();
  if (!workspace.isPlatformAdmin) {
    throw new Error('Unauthorized: Platform Admin access required.');
  }

  const orgId = String(formData.get('org_id') || '');
  const status = formData.get('status') ? String(formData.get('status')) : null;
  const plan = formData.get('plan') ? String(formData.get('plan')) : null;

  if (!orgId) {
    throw new Error('Missing organization ID.');
  }

  const supabase = await createClient();
  const { error } = await supabase.rpc('admin_update_brand', {
    p_org_id: orgId,
    p_status: status,
    p_plan: plan,
  });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath('/admin');
}

export async function adminUpdateTagAction(formData: FormData) {
  const workspace = await requireWorkspace();
  if (!workspace.isPlatformAdmin) {
    throw new Error('Unauthorized: Platform Admin access required.');
  }

  const tagId = String(formData.get('tag_id') || '');
  const status = String(formData.get('status') || '');

  if (!tagId || !['assigned', 'revoked', 'flagged'].includes(status)) {
    throw new Error('Invalid tag action.');
  }

  const supabase = await createClient();
  const { error } = await supabase.rpc('admin_set_tag_status', {
    p_tag_id: tagId,
    p_status: status,
  });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath('/admin');
}
