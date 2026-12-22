'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Radio,
  ShieldCheck,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { BRAND } from '@/lib/brand';

type AuthMode = 'signin' | 'signup' | 'forgot';

export default function LoginPage() {
  const [mode, setMode] = useState<AuthMode>('signin');
  const [brandName, setBrandName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState<{
    type: 'error' | 'info';
    text: string;
  } | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    const supabase = createClient();

    if (mode === 'forgot') {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/confirm?next=/reset-password`,
      });
      setBusy(false);
      if (error) {
        setMessage({ type: 'error', text: error.message });
        return;
      }
      setMessage({
        type: 'info',
        text: 'Password reset link sent! Check your email inbox and click the link to choose a new password.',
      });
      return;
    }

    if (mode === 'signin') {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      setBusy(false);
      if (error) {
        setMessage({ type: 'error', text: error.message });
        return;
      }
      window.location.href = '/dashboard';
      return;
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/confirm?next=/dashboard`,
        data: { brand_name: brandName.trim() || undefined },
      },
    });
    setBusy(false);

    if (error) {
      setMessage({ type: 'error', text: error.message });
      return;
    }

    if (data.session) {
      window.location.href = '/dashboard';
      return;
    }

    setMessage({
      type: 'info',
      text: 'Account created! Check your inbox for the verification link to open your brand workspace.',
    });
  }

  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-12">
      {/* Left Editorial Brand Panel */}
      <div className="hidden flex-col justify-between bg-obsidian p-12 text-ivory lg:col-span-5 lg:flex">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-obsidian-muted text-bronze">
            <Radio className="h-4 w-4" />
          </span>
          <span>
            {BRAND.name}
            <span className="text-bronze">.</span>
          </span>
        </Link>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-bronze">
            Brand Workspace Portal
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight">
            Manage your physical product identities in one place.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-ivory/70">
            Register garments, generate high-entropy NFC URLs for NTAG215 cards,
            add Linktree &amp; social links, and monitor every customer tap.
          </p>

          <ul className="mt-8 space-y-3 text-sm text-ivory/80">
            {[
              'Auto-provisioned isolated brand workspace on sign-up',
              'One-click high-entropy NFC verification links',
              'Live customer scan telemetry & issue reporting',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-sage" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-2 text-xs text-ivory/50">
          <ShieldCheck className="h-4 w-4 text-bronze" />
          Protected by Supabase Auth &amp; Row Level Security
        </div>
      </div>

      {/* Right Auth Form */}
      <div className="flex flex-col items-center justify-center bg-ivory px-5 py-12 lg:col-span-7">
        <div className="w-full max-w-md">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 font-display text-lg font-extrabold text-obsidian lg:hidden"
          >
            <Radio className="h-4 w-4 text-bronze-dark" />
            {BRAND.name}
            <span className="text-bronze">.</span>
          </Link>

          <div className="rounded-3xl border border-hairline bg-white p-7 shadow-xl shadow-obsidian/5 sm:p-8">
            {mode !== 'forgot' ? (
              <div className="grid grid-cols-2 gap-1 rounded-xl bg-ivory p-1">
                <button
                  type="button"
                  onClick={() => {
                    setMode('signin');
                    setMessage(null);
                  }}
                  className={`rounded-lg py-2 text-xs font-semibold transition ${
                    mode === 'signin'
                      ? 'bg-obsidian text-ivory shadow-sm'
                      : 'text-slate-ink hover:text-obsidian'
                  }`}
                >
                  Sign in
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setMessage(null);
                  }}
                  className={`rounded-lg py-2 text-xs font-semibold transition ${
                    mode === 'signup'
                      ? 'bg-obsidian text-ivory shadow-sm'
                      : 'text-slate-ink hover:text-obsidian'
                  }`}
                >
                  Create brand account
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMode('signin');
                  setMessage(null);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-ink hover:text-obsidian"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to sign in
              </button>
            )}

            <div className="mt-6">
              <h2 className="font-display text-2xl font-bold tracking-tight text-obsidian">
                {mode === 'signin'
                  ? 'Welcome back'
                  : mode === 'signup'
                    ? 'Launch your workspace'
                    : 'Reset your password'}
              </h2>
              <p className="mt-1 text-sm text-slate-ink">
                {mode === 'signin'
                  ? 'Sign in to manage products, NFC tags, and verification activity.'
                  : mode === 'signup'
                    ? 'Your isolated brand workspace is created automatically.'
                    : 'Enter your account email and we will send you a secure reset link.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {mode === 'signup' && (
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-obsidian">
                    Brand / Studio Name
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={80}
                    placeholder="e.g. AYO Clothing"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    className="w-full rounded-xl border border-hairline bg-ivory/40 px-3.5 py-2.5 text-sm text-obsidian outline-none transition focus:border-obsidian focus:bg-white"
                  />
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-obsidian">
                  Work Email
                </label>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="founder@ayoclothing.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-hairline bg-ivory/40 px-3.5 py-2.5 text-sm text-obsidian outline-none transition focus:border-obsidian focus:bg-white"
                />
              </div>

              {mode !== 'forgot' && (
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label className="block text-xs font-semibold text-obsidian">
                      Password
                    </label>
                    {mode === 'signin' && (
                      <button
                        type="button"
                        onClick={() => {
                          setMode('forgot');
                          setMessage(null);
                        }}
                        className="text-xs font-semibold text-bronze-dark hover:text-obsidian"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={8}
                      autoComplete={
                        mode === 'signin' ? 'current-password' : 'new-password'
                      }
                      placeholder="Minimum 8 characters"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-xl border border-hairline bg-ivory/40 py-2.5 pl-3.5 pr-11 text-sm text-obsidian outline-none transition focus:border-obsidian focus:bg-white"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={
                        showPassword ? 'Hide password' : 'Show password'
                      }
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-ink transition hover:bg-ivory hover:text-obsidian"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={busy}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-obsidian px-4 py-3 text-sm font-semibold text-ivory transition hover:bg-obsidian-soft disabled:opacity-60"
              >
                {busy
                  ? 'Please wait…'
                  : mode === 'signin'
                    ? 'Sign in to workspace'
                    : mode === 'signup'
                      ? 'Create brand workspace'
                      : 'Send reset link'}
                {!busy && <ArrowRight className="h-4 w-4 text-bronze" />}
              </button>
            </form>

            {message && (
              <div
                className={`mt-5 rounded-xl border px-4 py-3 text-xs leading-relaxed ${
                  message.type === 'error'
                    ? 'border-red-200 bg-red-50 text-red-800'
                    : 'border-sage bg-sage/25 text-sage-deep'
                }`}
              >
                {message.text}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
