'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Eye, EyeOff, Radio } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { BRAND } from '@/lib/brand';

export default function ResetPasswordPage() {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }

    setBusy(true);
    const supabase = createClient();
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setBusy(false);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    setDone(true);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-ivory px-4 py-12 text-obsidian">
      <div className="w-full max-w-md rounded-3xl border border-hairline bg-white p-8 shadow-xl shadow-obsidian/5">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-display text-base font-extrabold text-obsidian"
        >
          <Radio className="h-4 w-4 text-bronze-dark" />
          {BRAND.name}
          <span className="text-bronze">.</span>
        </Link>

        {done ? (
          <div className="mt-6 space-y-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sage/35 text-sage-deep">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h1 className="font-display text-2xl font-bold text-obsidian">
              Password updated
            </h1>
            <p className="text-sm text-slate-ink">
              Your password has been changed successfully. You can continue straight
              into your brand workspace.
            </p>
            <Link
              href="/dashboard"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-obsidian px-4 py-3 text-sm font-semibold text-ivory hover:bg-obsidian-soft"
            >
              Open dashboard
              <ArrowRight className="h-4 w-4 text-bronze" />
            </Link>
          </div>
        ) : (
          <>
            <h1 className="mt-6 font-display text-2xl font-bold text-obsidian">
              Choose a new password
            </h1>
            <p className="mt-1 text-sm text-slate-ink">
              Enter a strong password (minimum 8 characters) for your {BRAND.name}{' '}
              account.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-obsidian">
                  New Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full rounded-xl border border-hairline bg-ivory/40 py-2.5 pl-3.5 pr-11 text-sm outline-none focus:border-obsidian focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-ink hover:bg-ivory hover:text-obsidian"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-obsidian">
                  Confirm New Password
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="Re-enter password"
                  className="w-full rounded-xl border border-hairline bg-ivory/40 px-3.5 py-2.5 text-sm outline-none focus:border-obsidian focus:bg-white"
                />
              </div>

              {error && (
                <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={busy}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-obsidian px-4 py-3 text-sm font-semibold text-ivory hover:bg-obsidian-soft disabled:opacity-60"
              >
                {busy ? 'Updating…' : 'Save new password'}
                {!busy && <ArrowRight className="h-4 w-4 text-bronze" />}
              </button>
            </form>
          </>
        )}
      </div>
    </main>
  );
}
