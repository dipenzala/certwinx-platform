import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Sparkles, Copy, Download, Trash2, ArrowUpRight, ArrowLeft, Loader2, Check } from 'lucide-react';
import { AI_TOOLS, buildGuidedToolOutput } from '../data/aiToolsRegistry';

export default function AIToolsHub() {
  const { slug } = useParams();
  const active = AI_TOOLS.find((t) => t.slug === slug);

  const [input, setInput] = useState('');
  const [result, setResult] = useState('');
  const [mode, setMode] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState([]);

  const runTool = async (e) => {
    e.preventDefault();
    if (!active || !input.trim()) return;
    setLoading(true);
    setResult('');
    try {
      const res = await fetch('/api/winx-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `${active.promptPrefix}\n${input.trim()}`,
          history: [],
        }),
      });
      const data = await res.json();
      if (data?.mode === 'live_ai' && data?.reply) {
        setResult(data.reply);
        setMode('live_ai');
        setHistory((p) => [{ q: input.trim(), a: data.reply, mode: 'live_ai' }, ...p.slice(0, 4)]);
      } else {
        const guided = buildGuidedToolOutput(active, input.trim());
        setResult(guided);
        setMode('guided');
        setHistory((p) => [{ q: input.trim(), a: guided, mode: 'guided' }, ...p.slice(0, 4)]);
      }
    } catch {
      const guided = buildGuidedToolOutput(active, input.trim());
      setResult(guided);
      setMode('guided');
      setHistory((p) => [{ q: input.trim(), a: guided, mode: 'guided' }, ...p.slice(0, 4)]);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard?.writeText(result).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownload = () => {
    if (!result || !active) return;
    const blob = new Blob([result], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${active.slug}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (active) {
    return (
      <div className="min-h-screen bg-[#020305] text-ice pt-24 sm:pt-28 pb-20">
        <Helmet>
          <title>{`${active.name} — CertWinX AI Tools`}</title>
          <meta name="description" content={active.tagline} />
        </Helmet>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
          <div>
            <Link to="/ai-tools" className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyanx mb-2"><ArrowLeft size={13} /> All 15 AI Utility Tools</Link>
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-cyanx">{active.category} · Server-Gated AI Utility</p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mt-1">{active.name}</h1>
            <p className="text-sm text-slate-300 mt-1">{active.tagline}</p>
          </div>

          <form onSubmit={runTool} className="rounded-3xl bg-[#071426] border border-white/10 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <label className="text-xs font-medium text-silver">{active.fieldLabel}</label>
              <button type="button" onClick={() => setInput(active.example)} className="text-[11px] text-cyanx hover:underline">Use Example</button>
            </div>
            <textarea
              required
              rows={4}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={active.placeholder}
              className="w-full rounded-2xl bg-[#030712] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyanx"
            />
            <div className="flex flex-wrap items-center gap-3">
              <button type="submit" disabled={loading} className="px-6 py-2.5 rounded-full bg-brand-gradient text-white text-xs font-semibold inline-flex items-center gap-2 disabled:opacity-50">
                {loading ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
                <span>{loading ? 'Generating...' : 'Generate Draft'}</span>
              </button>
              <Link to={`/${active.serviceSlug}`} className="text-xs text-[#9EE8FF] hover:underline inline-flex items-center gap-1">Explore Related Service <ArrowUpRight size={13} /></Link>
            </div>
          </form>

          {result && (
            <div className="rounded-3xl bg-[#071426] border border-[#00E5FF]/35 p-5 sm:p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-cyanx">
                  {mode === 'live_ai' ? 'Live AI Response' : 'Guided Template Draft (AI_API_KEY not configured)'}
                </span>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={handleCopy} className="px-3 py-1.5 rounded-lg border border-white/15 text-xs inline-flex items-center gap-1">
                    {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />} {copied ? 'Copied' : 'Copy'}
                  </button>
                  <button type="button" onClick={handleDownload} className="px-3 py-1.5 rounded-lg border border-white/15 text-xs inline-flex items-center gap-1">
                    <Download size={12} /> Download
                  </button>
                </div>
              </div>
              <textarea
                rows={12}
                value={result}
                onChange={(e) => setResult(e.target.value)}
                className="w-full rounded-2xl bg-[#030712] border border-white/10 p-4 text-xs text-slate-200 leading-relaxed font-mono-tech focus:outline-none focus:border-cyanx"
              />
              <div className="flex justify-end">
                <Link to="/contact" className="px-5 py-2 rounded-full bg-[#005FFF] text-white text-xs font-semibold inline-flex items-center gap-1">Discuss With Our Team <ArrowUpRight size={13} /></Link>
              </div>
            </div>
          )}

          {history.length > 0 && (
            <div className="rounded-2xl bg-[#071426]/70 border border-white/10 p-4 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono-tech uppercase text-slate-400">Session History ({history.length})</span>
                <button type="button" onClick={() => setHistory([])} className="text-rose-300 inline-flex items-center gap-1"><Trash2 size={12} /> Clear</button>
              </div>
              {history.map((h, i) => (
                <button key={i} type="button" onClick={() => setResult(h.a)} className="w-full text-left text-xs text-slate-300 hover:text-cyanx truncate block">
                  • {h.q}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020305] text-ice pt-24 sm:pt-28 pb-20">
      <Helmet>
        <title>15 AI Utility Applications — CertWinX</title>
        <meta name="description" content="Explore 15 AI-powered planning, branding, marketing, SEO, audit, and engineering tools." />
      </Helmet>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-3xl space-y-3">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cyanx flex items-center gap-2"><Sparkles size={13} /> 15 Dedicated AI Utilities · Honest Fallback Mode</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white">AI Tools Suite</h1>
          <p className="text-sm sm:text-base text-slate-300">Server-gated AI planners and generators wired to <code>/api/winx-ai</code>. When live LLM keys are absent, tools clearly label deterministic guided templates instead of pretending to be live AI.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {AI_TOOLS.map((tool, i) => (
            <Link key={tool.slug} to={`/ai-tools/${tool.slug}`} className="group rounded-3xl bg-[#071426] border border-white/10 hover:border-[#00E5FF]/50 p-5 flex flex-col justify-between transition-all">
              <div className="space-y-2">
                <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase text-cyanx">
                  <span>TOOL {String(i + 1).padStart(2, '0')}</span>
                  <span className="text-slate-400">{tool.category}</span>
                </div>
                <h2 className="font-display text-base font-bold text-white group-hover:text-cyanx transition-colors">{tool.name}</h2>
                <p className="text-xs text-slate-300 leading-relaxed">{tool.tagline}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-[#9EE8FF]">
                <span>Open Tool</span><ArrowUpRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
