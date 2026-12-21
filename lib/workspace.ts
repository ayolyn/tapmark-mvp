import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export type WorkspaceContext = {
  user: { id: string; email: string };
  organizationId: string;
  organizationName: string;
  role: 'owner' | 'manager' | 'staff';
  brandProfile: {
    display_name: string;
    logo_url: string | null;
    description: string | null;
    brand_story: string | null;
    website_url: string | null;
    instagram_url: string | null;
    support_email: string | null;
    accent_color: string | null;
  } | null;
};

export async function requireWorkspace(): Promise<WorkspaceContext> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const { data: membership } = await supabase
    .from('organization_members')
    .select('organization_id, role, organizations(name)')
    .eq('user_id', user.id)
    .limit(1)
    .maybeSingle();

  if (!membership) {
    redirect('/login?error=no_workspace');
  }

  const orgName =
    membership.organizations && !Array.isArray(membership.organizations)
      ? (membership.organizations as { name: string }).name
      : 'My Brand Studio';

  const { data: brandProfile } = await supabase
    .from('brand_profiles')
    .select(
      'display_name, logo_url, description, brand_story, website_url, instagram_url, support_email, accent_color'
    )
    .eq('organization_id', membership.organization_id)
    .maybeSingle();

  return {
    user: { id: user.id, email: user.email ?? '' },
    organizationId: membership.organization_id,
    organizationName: orgName,
    role: membership.role as 'owner' | 'manager' | 'staff',
    brandProfile: brandProfile ?? null,
  };
}
