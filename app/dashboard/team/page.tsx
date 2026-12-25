import { MailPlus, Shield, Users } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { requireWorkspace } from '@/lib/workspace';
import {
  inviteMemberAction,
  removeMemberAction,
  revokeInviteAction,
  updateMemberRoleAction,
} from './actions';

type MemberRow = {
  user_id: string;
  email: string;
  role: 'owner' | 'manager' | 'staff';
  created_at: string;
};

export default async function BrandTeamPage() {
  const workspace = await requireWorkspace();
  const supabase = await createClient();
  const isOwner = workspace.role === 'owner';

  const [{ data: org }, { data: membersRaw }, { data: invitations }] =
    await Promise.all([
      supabase
        .from('organizations')
        .select('name, status, plan, created_at')
        .eq('id', workspace.organizationId)
        .maybeSingle(),
      supabase.rpc('list_org_members', { p_org_id: workspace.organizationId }),
      supabase
        .from('organization_invitations')
        .select('id, email, role, status, created_at')
        .eq('organization_id', workspace.organizationId)
        .eq('status', 'pending')
        .order('created_at', { ascending: false }),
    ]);

  const members = (membersRaw as MemberRow[]) ?? [];
  const pendingInvites = invitations ?? [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-bronze-dark">
            Brand Admin
          </p>
          <h1 className="mt-1 font-editorial text-2xl font-extrabold tracking-tight text-obsidian sm:text-3xl">
            Team &amp; Workspace Settings
          </h1>
          <p className="mt-1 text-sm text-slate-ink">
            Manage who has access to your brand workspace and view your active
            plan.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-2xl border border-hairline bg-white px-4 py-2.5 text-xs">
          <Shield className="h-4 w-4 text-bronze-dark" />
          <span className="font-semibold capitalize text-obsidian">
            {org?.plan || 'pilot'} plan
          </span>
          <span className="rounded-full bg-sage/35 px-2 py-0.5 text-[10px] font-semibold capitalize text-sage-deep">
            {org?.status || 'active'}
          </span>
        </div>
      </div>

      {/* Invite Staff Card (Brand Owners Only) */}
      {isOwner && (
        <div className="rounded-2xl border border-hairline bg-white p-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ivory text-obsidian">
              <MailPlus className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-obsidian">
                Invite a team member
              </h2>
              <p className="text-xs text-slate-ink">
                When they sign up on TAPMARK using this email, they will
                automatically join your brand workspace.
              </p>
            </div>
          </div>

          <form
            action={inviteMemberAction}
            className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-end"
          >
            <div className="sm:col-span-6">
              <label className="mb-1.5 block text-xs font-semibold text-obsidian">
                Teammate Email *
              </label>
              <input
                name="email"
                type="email"
                required
                placeholder="manager@yourbrand.com"
                className="w-full rounded-xl border border-hairline bg-ivory/40 px-3.5 py-2.5 text-sm outline-none focus:border-obsidian focus:bg-white"
              />
            </div>

            <div className="sm:col-span-3">
              <label className="mb-1.5 block text-xs font-semibold text-obsidian">
                Role
              </label>
              <select
                name="role"
                defaultValue="manager"
                className="w-full rounded-xl border border-hairline bg-ivory/40 px-3.5 py-2.5 text-sm outline-none focus:border-obsidian focus:bg-white"
              >
                <option value="manager">Manager (Products &amp; Tags)</option>
                <option value="staff">Staff (Operations)</option>
              </select>
            </div>

            <div className="sm:col-span-3">
              <button
                type="submit"
                className="w-full rounded-xl bg-obsidian px-4 py-2.5 text-sm font-semibold text-ivory transition hover:bg-obsidian-soft"
              >
                Send Invite
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Active Team Members */}
      <div className="rounded-2xl border border-hairline bg-white p-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ivory text-obsidian">
            <Users className="h-4 w-4" />
          </div>
          <div>
            <h2 className="font-display text-base font-bold text-obsidian">
              Workspace Members ({members.length})
            </h2>
            <p className="text-xs text-slate-ink">
              Strict tenant isolation ensures your team can only access your
              brand&apos;s products and tags.
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {members.map((m) => {
            const isSelf = m.user_id === workspace.user.id;
            return (
              <div
                key={m.user_id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-hairline bg-ivory/40 p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-sm font-semibold text-obsidian">
                    {m.email}{' '}
                    {isSelf && (
                      <span className="ml-1 rounded-full bg-obsidian px-2 py-0.5 text-[10px] font-semibold text-bronze">
                        You
                      </span>
                    )}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] uppercase text-slate-ink">
                    Role: {m.role} · Joined{' '}
                    {new Date(m.created_at).toLocaleDateString()}
                  </p>
                </div>

                {isOwner && !isSelf && m.role !== 'owner' && (
                  <div className="flex flex-wrap items-center gap-2">
                    <form
                      action={updateMemberRoleAction}
                      className="inline-flex items-center gap-1.5"
                    >
                      <input type="hidden" name="user_id" value={m.user_id} />
                      <select
                        name="role"
                        defaultValue={m.role}
                        className="rounded-lg border border-hairline bg-white px-2.5 py-1.5 text-xs font-semibold capitalize"
                      >
                        <option value="manager">Manager</option>
                        <option value="staff">Staff</option>
                      </select>
                      <button
                        type="submit"
                        className="rounded-lg border border-hairline bg-white px-2.5 py-1.5 text-xs font-semibold text-obsidian hover:bg-ivory"
                      >
                        Update
                      </button>
                    </form>
                    <form action={removeMemberAction}>
                      <input type="hidden" name="user_id" value={m.user_id} />
                      <button
                        type="submit"
                        className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                      >
                        Remove
                      </button>
                    </form>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Pending Invitations */}
      {pendingInvites.length > 0 && (
        <div className="rounded-2xl border border-hairline bg-white p-6">
          <h2 className="font-display text-base font-bold text-obsidian">
            Pending Invitations ({pendingInvites.length})
          </h2>
          <div className="mt-4 space-y-2.5">
            {pendingInvites.map((inv) => (
              <div
                key={inv.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-hairline bg-ivory/40 px-4 py-3 text-xs"
              >
                <div>
                  <p className="font-semibold text-obsidian">{inv.email}</p>
                  <p className="font-mono text-[10px] uppercase text-slate-ink">
                    Invited as {inv.role}
                  </p>
                </div>
                {isOwner && (
                  <form action={revokeInviteAction}>
                    <input type="hidden" name="invite_id" value={inv.id} />
                    <button
                      type="submit"
                      className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-700"
                    >
                      Revoke
                    </button>
                  </form>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
