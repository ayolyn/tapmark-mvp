'use client';

import { useActionState, useState } from 'react';
import { CheckCircle2, Flag } from 'lucide-react';
import { reportIssueAction, type ReportActionState } from './actions';

const initial: ReportActionState = {};

export default function ReportIssueForm({ token }: { token: string }) {
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState(reportIssueAction, initial);

  if (state.submitted) {
    return (
      <div className="flex items-center gap-2.5 rounded-2xl border border-sage bg-sage/25 px-4 py-3.5 text-xs font-medium text-sage-deep">
        <CheckCircle2 className="h-4 w-4 shrink-0" />
        Thank you. Your report has been sent directly to the brand workspace for
        review.
      </div>
    );
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-hairline bg-ivory/70 px-4 py-3 text-xs font-semibold text-obsidian transition hover:border-obsidian/30 hover:bg-ivory"
      >
        <Flag className="h-3.5 w-3.5 text-bronze-dark" />
        Report a problem with this product or tag
      </button>
    );
  }

  return (
    <form
      action={action}
      className="space-y-3 rounded-2xl border border-hairline bg-ivory/60 p-4"
    >
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold text-obsidian">Report an issue</p>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="text-[11px] font-medium text-slate-ink hover:text-obsidian"
        >
          Cancel
        </button>
      </div>

      <input type="hidden" name="token" value={token} />

      <div>
        <label className="mb-1 block text-[11px] font-semibold text-obsidian">
          Issue type
        </label>
        <select
          name="issue_type"
          defaultValue="suspected_counterfeit"
          className="w-full rounded-xl border border-hairline bg-white px-3 py-2 text-xs outline-none focus:border-obsidian"
        >
          <option value="suspected_counterfeit">Suspected counterfeit / copy</option>
          <option value="wrong_product">Tag shows the wrong product</option>
          <option value="damaged_tag">Damaged or unreadable tag</option>
          <option value="other">Other issue</option>
        </select>
      </div>

      <div>
        <label className="mb-1 block text-[11px] font-semibold text-obsidian">
          Details *
        </label>
        <textarea
          name="message"
          required
          minLength={5}
          maxLength={1000}
          rows={3}
          placeholder="Tell the brand where you bought this item or what looks wrong..."
          className="w-full rounded-xl border border-hairline bg-white px-3 py-2 text-xs outline-none focus:border-obsidian"
        />
      </div>

      <div>
        <label className="mb-1 block text-[11px] font-semibold text-obsidian">
          Your email (optional, for brand follow-up)
        </label>
        <input
          name="reporter_email"
          type="email"
          placeholder="you@example.com"
          className="w-full rounded-xl border border-hairline bg-white px-3 py-2 text-xs outline-none focus:border-obsidian"
        />
      </div>

      {state.error && (
        <p className="text-xs font-medium text-red-700">{state.error}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-xl bg-obsidian px-4 py-2.5 text-xs font-semibold text-ivory transition hover:bg-obsidian-soft disabled:opacity-60"
      >
        {pending ? 'Submitting…' : 'Submit report to brand'}
      </button>
    </form>
  );
}
