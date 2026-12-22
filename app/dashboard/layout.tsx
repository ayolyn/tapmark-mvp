import DashboardShell from '@/components/DashboardShell';
import { requireWorkspace } from '@/lib/workspace';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const workspace = await requireWorkspace();
  const displayName =
    workspace.brandProfile?.display_name || workspace.organizationName;

  return (
    <DashboardShell
      brandName={displayName}
      userEmail={workspace.user.email}
      isPlatformAdmin={workspace.isPlatformAdmin}
    >
      {children}
    </DashboardShell>
  );
}
