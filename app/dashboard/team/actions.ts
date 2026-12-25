'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import { requireWorkspace } from '@/lib/workspace';

const inviteSchema = z.object({
  email: z.string().trim().email('Enter a valid email address'),
  role: z.enum(['manager', 'staff']),
});

export async function inviteMemberAction(formData: FormData) {
  const workspace = await requireWorkspace();
  if (workspace.role !== 'owner') {
    throw new Error('Only the brand owner can invite team members.');
  }

  const parsed = inviteSchema.safeParse({
    email: formData.get('email'),
    role: formData.get('role') || 'staff',
  });

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message || 'Invalid invitation.');
  }

  const supabase = await createClient();
  const { error } = await supabase.from('organization_invitations').upsert(
    {
      organization_id: workspace.organizationId,
      email: parsed.data.email.toLowerCase(),
      role: parsed.data.role,
      invited_by: workspace.user.id,
      status: 'pending',
    },
    { onConflict: 'organization_id,email' }
  );

  if (error) {
    throw new Error(error.message);
  }

  await supabase.from('audit_logs').insert({
    organization_id: workspace.organizationId,
    actor_id: workspace.user.id,
    action: 'team.member_invited',
    entity_type: 'organization_invitation',
    metadata: { email: parsed.data.email.toLowerCase(), role: parsed.data.role },
  });

  revalidatePath('/dashboard/team');
}

export async function revokeInviteAction(formData: FormData) {
  const workspace = await requireWorkspace();
  if (workspace.role !== 'owner') {
    throw new Error('Only the brand owner can revoke invitations.');
  }

  const inviteId = String(formData.get('invite_id') || '');
  if (!inviteId) return;

  const supabase = await createClient();
  await supabase
    .from('organization_invitations')
    .update({ status: 'revoked' })
    .eq('id', inviteId)
    .eq('organization_id', workspace.organizationId);

  revalidatePath('/dashboard/team');
}

export async function updateMemberRoleAction(formData: FormData) {
  const workspace = await requireWorkspace();
  if (workspace.role !== 'owner') {
    throw new Error('Only the brand owner can change member roles.');
  }

  const targetUserId = String(formData.get('user_id') || '');
  const role = String(formData.get('role') || '');
  if (!targetUserId || targetUserId === workspace.user.id) return;
  if (!['manager', 'staff'].includes(role)) return;

  const supabase = await createClient();
  await supabase
    .from('organization_members')
    .update({ role })
    .eq('organization_id', workspace.organizationId)
    .eq('user_id', targetUserId);

  revalidatePath('/dashboard/team');
}

export async function removeMemberAction(formData: FormData) {
  const workspace = await requireWorkspace();
  if (workspace.role !== 'owner') {
    throw new Error('Only the brand owner can remove members.');
  }

  const targetUserId = String(formData.get('user_id') || '');
  if (!targetUserId || targetUserId === workspace.user.id) return;

  const supabase = await createClient();
  await supabase
    .from('organization_members')
    .delete()
    .eq('organization_id', workspace.organizationId)
    .eq('user_id', targetUserId);

  revalidatePath('/dashboard/team');
}
