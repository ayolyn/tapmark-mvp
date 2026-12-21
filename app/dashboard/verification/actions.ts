'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { requireWorkspace } from '@/lib/workspace';

export async function updateIssueReportStatus(formData: FormData) {
  const workspace = await requireWorkspace();
  const reportId = String(formData.get('report_id') || '');
  const status = String(formData.get('status') || '');

  if (!reportId || !['open', 'reviewed', 'resolved'].includes(status)) {
    throw new Error('Invalid report status update.');
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from('issue_reports')
    .update({ status })
    .eq('id', reportId)
    .eq('organization_id', workspace.organizationId);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath('/dashboard');
  revalidatePath('/dashboard/verification');
}
