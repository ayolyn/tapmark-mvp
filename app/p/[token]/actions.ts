'use server';

import { createClient } from '@/lib/supabase/server';

export type ReportActionState = {
  error?: string;
  submitted?: boolean;
};

export async function reportIssueAction(
  _prev: ReportActionState,
  formData: FormData
): Promise<ReportActionState> {
  const token = String(formData.get('token') || '');
  const issueType = String(formData.get('issue_type') || '');
  const message = String(formData.get('message') || '').trim();
  const reporterEmail = String(formData.get('reporter_email') || '').trim();

  if (!token || message.length < 5) {
    return { error: 'Please describe the issue (at least 5 characters).' };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.rpc('report_tag_issue', {
    p_token: token,
    p_issue_type: issueType,
    p_message: message,
    p_reporter_email: reporterEmail || null,
  });

  if (error || !data) {
    return { error: 'Could not submit your report. Please try again.' };
  }

  return { submitted: true };
}
