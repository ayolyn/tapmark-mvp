import { Activity, AlertTriangle, ShieldCheck } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { requireWorkspace } from '@/lib/workspace';
import { updateIssueReportStatus } from './actions';

export default async function VerificationPage() {
  const workspace = await requireWorkspace();
  const supabase = await createClient();

  const [{ data: events }, { data: reports }, { data: auditLogs }] = await Promise.all([
    supabase
      .from('verification_events')
      .select(
        'id, result, device_category, coarse_region, created_at, products(name, product_ref), nfc_tags(tag_label, chip_type)'
      )
      .eq('organization_id', workspace.organizationId)
      .order('created_at', { ascending: false })
      .limit(50),
    supabase
      .from('issue_reports')
      .select(
        'id, issue_type, message, reporter_email, status, created_at, products(name, product_ref)'
      )
      .eq('organization_id', workspace.organizationId)
      .order('created_at', { ascending: false })
      .limit(50),
    supabase
      .from('audit_logs')
      .select('id, action, entity_type, metadata, created_at')
      .eq('organization_id', workspace.organizationId)
      .order('created_at', { ascending: false })
      .limit(25),
  ]);

  const eventList = events ?? [];
  const reportList = reports ?? [];
  const auditList = auditLogs ?? [];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-bronze-dark">
          Monitoring
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-obsidian sm:text-3xl">
          Verification Activity &amp; Reports
        </h1>
      </div>

      {/* Customer Issue Reports */}
      <div className="rounded-2xl border border-hairline bg-white p-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ivory text-bronze-dark">
            <AlertTriangle className="h-4 w-4" />
          </div>
          <div>
            <h2 className="font-display text-base font-bold text-obsidian">
              Customer Issue Reports ({reportList.length})
            </h2>
            <p className="text-xs text-slate-ink">
              Reports submitted by customers directly from your product verification
              pages.
            </p>
          </div>
        </div>

        {reportList.length === 0 ? (
          <p className="mt-4 rounded-xl bg-ivory/60 px-4 py-4 text-xs text-slate-ink">
            No customer issue reports have been submitted yet.
          </p>
        ) : (
          <div className="mt-4 space-y-3">
            {reportList.map((r) => {
              const p =
                r.products && !Array.isArray(r.products)
                  ? (r.products as { name: string; product_ref: string })
                  : null;
              return (
                <div
                  key={r.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-hairline bg-ivory/40 p-4 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold capitalize text-amber-900">
                        {r.issue_type.replace('_', ' ')}
                      </span>
                      <span className="text-xs font-semibold text-obsidian">
                        {p?.name || 'Product'}{' '}
                        {p?.product_ref && (
                          <span className="font-mono text-slate-ink">
                            ({p.product_ref})
                          </span>
                        )}
                      </span>
                      <span className="text-[11px] text-slate-ink">
                        · {new Date(r.created_at).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-xs text-obsidian/85">{r.message}</p>
                    {r.reporter_email && (
                      <p className="text-[11px] text-slate-ink">
                        Contact: {r.reporter_email}
                      </p>
                    )}
                  </div>

                  <form action={updateIssueReportStatus} className="flex shrink-0 gap-1.5">
                    <input type="hidden" name="report_id" value={r.id} />
                    {r.status !== 'resolved' ? (
                      <button
                        type="submit"
                        name="status"
                        value="resolved"
                        className="rounded-lg bg-obsidian px-3 py-1.5 text-[11px] font-semibold text-ivory hover:bg-obsidian-soft"
                      >
                        Mark Resolved
                      </button>
                    ) : (
                      <span className="rounded-full bg-sage/35 px-2.5 py-1 text-[11px] font-semibold text-sage-deep">
                        Resolved
                      </span>
                    )}
                  </form>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Verification Events Table */}
      <div className="rounded-2xl border border-hairline bg-white p-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ivory text-obsidian">
            <Activity className="h-4 w-4" />
          </div>
          <div>
            <h2 className="font-display text-base font-bold text-obsidian">
              Recent Scan Log ({eventList.length})
            </h2>
            <p className="text-xs text-slate-ink">
              Every customer tap recorded against your active and revoked NFC tags.
            </p>
          </div>
        </div>

        {eventList.length === 0 ? (
          <p className="mt-4 rounded-xl bg-ivory/60 px-4 py-4 text-xs text-slate-ink">
            No scans recorded yet. Generate a tag URL and open it to see live
            verification events appear here.
          </p>
        ) : (
          <>
            {/* Mobile Scan Event Cards */}
            <div className="mt-4 space-y-2.5 md:hidden">
              {eventList.map((e) => {
                const p =
                  e.products && !Array.isArray(e.products)
                    ? (e.products as { name: string; product_ref: string })
                    : null;
                const t =
                  e.nfc_tags && !Array.isArray(e.nfc_tags)
                    ? (e.nfc_tags as { tag_label: string | null; chip_type: string })
                    : null;
                return (
                  <div
                    key={e.id}
                    className="rounded-xl border border-hairline bg-ivory/40 p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-xs font-bold text-obsidian">
                        {p?.name || 'Product'}{' '}
                        {p?.product_ref && (
                          <span className="font-mono text-[11px] font-normal text-slate-ink">
                            ({p.product_ref})
                          </span>
                        )}
                      </p>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold capitalize ${
                          e.result === 'registered'
                            ? 'bg-sage/35 text-sage-deep'
                            : e.result === 'suspicious'
                              ? 'bg-amber-100 text-amber-900'
                              : 'bg-red-50 text-red-700'
                        }`}
                      >
                        {e.result}
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-slate-ink">
                      <span>{t?.tag_label || t?.chip_type || 'NFC'} · {e.device_category.toUpperCase()}</span>
                      <span>{new Date(e.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Desktop Scan Log Table */}
            <div className="mt-4 hidden overflow-x-auto md:block">
              <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-hairline text-[11px] font-semibold uppercase tracking-wider text-slate-ink">
                  <th className="py-3 pr-4">Time</th>
                  <th className="py-3 pr-4">Product</th>
                  <th className="py-3 pr-4">Tag</th>
                  <th className="py-3 pr-4">Result</th>
                  <th className="py-3">Device</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline/70">
                {eventList.map((e) => {
                  const p =
                    e.products && !Array.isArray(e.products)
                      ? (e.products as { name: string; product_ref: string })
                      : null;
                  const t =
                    e.nfc_tags && !Array.isArray(e.nfc_tags)
                      ? (e.nfc_tags as { tag_label: string | null; chip_type: string })
                      : null;
                  return (
                    <tr key={e.id} className="hover:bg-ivory/40">
                      <td className="py-3 pr-4 text-slate-ink">
                        {new Date(e.created_at).toLocaleString()}
                      </td>
                      <td className="py-3 pr-4 font-semibold text-obsidian">
                        {p?.name || 'Product'}{' '}
                        {p?.product_ref && (
                          <span className="font-mono text-[11px] text-slate-ink">
                            ({p.product_ref})
                          </span>
                        )}
                      </td>
                      <td className="py-3 pr-4 font-mono text-slate-ink">
                        {t?.tag_label || t?.chip_type || 'NFC'}
                      </td>
                      <td className="py-3 pr-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                            e.result === 'registered'
                              ? 'bg-sage/35 text-sage-deep'
                              : e.result === 'suspicious'
                                ? 'bg-amber-100 text-amber-900'
                                : 'bg-red-50 text-red-700'
                          }`}
                        >
                          {e.result}
                        </span>
                      </td>
                      <td className="py-3 uppercase font-mono text-[11px] text-slate-ink">
                        {e.device_category}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            </div>
          </>
        )}
      </div>

      {/* Audit Trail */}
      <div className="rounded-2xl border border-hairline bg-white p-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ivory text-sage-deep">
            <ShieldCheck className="h-4 w-4" />
          </div>
          <div>
            <h2 className="font-display text-base font-bold text-obsidian">
              Workspace Audit Trail ({auditList.length})
            </h2>
            <p className="text-xs text-slate-ink">
              Immutable record of product registrations, tag assignments, and
              revocations.
            </p>
          </div>
        </div>

        {auditList.length === 0 ? (
          <p className="mt-4 rounded-xl bg-ivory/60 px-4 py-4 text-xs text-slate-ink">
            No workspace actions recorded yet.
          </p>
        ) : (
          <div className="mt-4 divide-y divide-hairline/70 text-xs">
            {auditList.map((log) => (
              <div
                key={log.id}
                className="flex flex-wrap items-center justify-between gap-2 py-3"
              >
                <div className="flex items-center gap-2.5">
                  <span className="rounded-md bg-ivory px-2 py-0.5 font-mono text-[11px] font-semibold text-obsidian">
                    {log.action}
                  </span>
                  <span className="capitalize text-slate-ink">
                    {log.entity_type.replace('_', ' ')}
                  </span>
                </div>
                <span className="text-[11px] text-slate-ink">
                  {new Date(log.created_at).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
