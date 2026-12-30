import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Lock, AlertTriangle, Loader2, ArrowLeft } from 'lucide-react';
import Logo from '../../components/ui/Logo';
import { signIn, signUp, resetPassword, isSupabaseConfigured } from '../../lib/supabase';

export default function ClientLogin() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('login'); // login | register | reset
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setNotice('');
    setLoading(true);

    if (mode === 'login') {
      const res = await signIn(email, password);
      setLoading(false);
      if (!res.success) return setError(res.error);
      navigate('/client/dashboard');
      return;
    }

    if (mode === 'register') {
      const res = await signUp(email, password, fullName);
      setLoading(false);
      if (!res.success) return setError(res.error);
      setNotice('Account created. Check your email to verify your address before signing in.');
      return;
    }

    const res = await resetPassword(email);
    setLoading(false);
    if (!res.success) return setError(res.error);
    setNotice('Password reset instructions sent if this email exists.');
  };

  return (
    <div className="min-h-screen bg-[#030712] text-ice flex items-center justify-center px-4 py-20">
      <Helmet>
        <title>Client Portal Login — CertWinX</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-slatex hover:text-cyanx mb-6">
            <ArrowLeft size={14} /> Back to certwinx.com
          </Link>
          <div className="flex justify-center mb-4">
            <Logo size="md" />
          </div>
          <h1 className="font-display text-2xl font-bold text-ice">Client Portal</h1>
          <p className="text-xs text-slatex mt-1">Track projects, deliverables, quotations, invoices & support.</p>
        </div>

        {!isSupabaseConfigured && (
          <div className="p-4 rounded-2xl border border-amber-400/35 bg-amber-400/10 text-xs text-amber-200 flex items-start gap-2.5">
            <AlertTriangle size={16} className="shrink-0 mt-0.5" />
            <div>
              <strong>Pending Database Configuration:</strong> Add <code>VITE_SUPABASE_URL</code> and{' '}
              <code>VITE_SUPABASE_ANON_KEY</code> to enable real client authentication. No fake demo login is used.
            </div>
          </div>
        )}

        <div className="rounded-3xl surface-metallic p-6 sm:p-8 space-y-5">
          <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#030712]/70 border border-white/10 text-[11px] font-semibold">
            {[
              { id: 'login', label: 'Sign In' },
              { id: 'register', label: 'Register' },
              { id: 'reset', label: 'Reset' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setMode(t.id);
                  setError('');
                  setNotice('');
                }}
                className={`py-1.5 rounded-lg transition-colors ${
                  mode === t.id ? 'bg-[#008CFF] text-white' : 'text-slatex hover:text-ice'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="text-xs text-silver block mb-1.5">Full Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-sm text-ice"
                />
              </div>
            )}

            <div>
              <label className="text-xs text-silver block mb-1.5">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-sm text-ice"
              />
            </div>

            {mode !== 'reset' && (
              <div>
                <label className="text-xs text-silver block mb-1.5">Password</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-sm text-ice"
                />
              </div>
            )}

            {error && <p className="text-xs text-rose-400">{error}</p>}
            {notice && <p className="text-xs text-emerald-400">{notice}</p>}

            <button
              type="submit"
              disabled={loading || !isSupabaseConfigured}
              className="w-full py-3 rounded-full bg-brand-gradient text-white text-sm font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-40"
            >
              {loading ? <Loader2 size={15} className="animate-spin" /> : <Lock size={14} />}
              <span>
                {mode === 'login' ? 'Sign In' : mode === 'register' ? 'Create Account' : 'Send Reset Link'}
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
