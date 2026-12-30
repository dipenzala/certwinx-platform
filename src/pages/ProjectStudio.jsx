import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  Globe, Smartphone, Code2, Cpu, Workflow, TrendingUp, Cloud, Palette,
  FileDown, ArrowUpRight, CheckCircle2, Layers,
} from 'lucide-react';
import { INDUSTRIES_BEYOND } from '../data/industriesBeyond';
import { formatINR } from '../lib/constants';
import { generateBrandedDocumentPDF } from '../lib/pdfGenerator';

const MODULES = [
  { id: 'website', label: 'Website Platform', icon: Globe, oneTime: 24999, monthly: 0, node: 'Virtual Laptop Node', deps: 'Domain & SSL' },
  { id: 'app', label: 'Mobile Application', icon: Smartphone, oneTime: 99999, monthly: 0, node: 'Smartphone OS Node', deps: 'Backend API' },
  { id: 'crm', label: 'CRM / ERP Software', icon: Code2, oneTime: 49999, monthly: 0, node: 'Operations Dashboard', deps: 'PostgreSQL DB' },
  { id: 'ai', label: 'AI Agent & RAG', icon: Cpu, oneTime: 24999, monthly: 0, node: 'Neural Intelligence Core', deps: 'LLM API Key' },
  { id: 'automation', label: 'WhatsApp Automation', icon: Workflow, oneTime: 19999, monthly: 0, node: 'Automation Conduit', deps: 'Meta WABA' },
  { id: 'branding', label: 'Brand Identity Suite', icon: Palette, oneTime: 19999, monthly: 0, node: 'Visual System Node', deps: 'Discovery Brief' },
  { id: 'marketing', label: 'Digital Marketing', icon: TrendingUp, oneTime: 0, monthly: 19999, node: 'Growth Funnel Node', deps: 'Ad Spend Separate' },
  { id: 'cloud', label: 'Cloud & AMC Care', icon: Cloud, oneTime: 7999, monthly: 4999, node: 'Cloud Infrastructure', deps: 'Hosting Accounts' },
];

export default function ProjectStudio() {
  const [industry, setIndustry] = useState(INDUSTRIES_BEYOND[0].slug);
  const [selected, setSelected] = useState(['website', 'ai', 'automation']);
  const [projectName, setProjectName] = useState('');

  const activeIndustry = INDUSTRIES_BEYOND.find((i) => i.slug === industry) || INDUSTRIES_BEYOND[0];
  const toggle = (id) => setSelected((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const totals = useMemo(() => {
    const picked = MODULES.filter((m) => selected.includes(m.id));
    const oneTime = picked.reduce((s, m) => s + m.oneTime, 0);
    const monthly = picked.reduce((s, m) => s + m.monthly, 0);
    return { picked, oneTime, monthly, gstOneTime: oneTime * 0.18, totalOneTime: oneTime * 1.18 };
  }, [selected]);

  const exportBrief = () => {
    generateBrandedDocumentPDF({
      docType: 'estimate',
      docNumber: `EST-${Date.now().toString().slice(-6)}`,
      clientName: projectName || `${activeIndustry.name} Project Brief`,
      items: totals.picked.map((m) => ({
        description: `${m.label} (${m.node})`,
        qty: 1,
        rate: m.oneTime || m.monthly,
      })),
      notes: `Industry: ${activeIndustry.name}. Editable baseline estimate pending scope verification. Monthly services billed separately where applicable.`,
    });
  };

  return (
    <div className="min-h-screen bg-[#020305] text-ice pt-24 sm:pt-28 pb-20">
      <Helmet>
        <title>Smart Project Studio — Visual Architecture Assembler | CertWinX</title>
        <meta name="description" content="Select your industry and assemble websites, mobile apps, CRM, AI, automation, and cloud modules into an estimated project blueprint." />
      </Helmet>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cyanx flex items-center gap-2"><Layers size={13} /> Interactive Blueprint Studio</p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mt-1">Smart Project Studio</h1>
            <p className="text-sm text-slate-300 max-w-2xl mt-1">Pick an industry and toggle components to assemble your digital architecture visually with transparent baseline INR estimates.</p>
          </div>
          <button type="button" onClick={exportBrief} disabled={totals.picked.length === 0} className="px-5 py-2.5 rounded-full bg-brand-gradient text-white text-xs font-semibold inline-flex items-center gap-1.5 disabled:opacity-40">
            <FileDown size={14} /> Download PDF Estimate
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Controls */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-[#071426] border border-white/10 p-5 space-y-3">
              <label className="text-xs font-mono-tech uppercase tracking-wider text-cyanx block">01 · Select Industry</label>
              <select value={industry} onChange={(e) => setIndustry(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-sm text-white">
                {INDUSTRIES_BEYOND.map((ind) => <option key={ind.slug} value={ind.slug}>{ind.name} ({ind.sector})</option>)}
              </select>
              <input value={projectName} onChange={(e) => setProjectName(e.target.value)} placeholder="Optional project / company name for PDF..." className="w-full px-3.5 py-2 rounded-xl bg-[#030712] border border-white/15 text-xs text-white" />
            </div>

            <div className="rounded-3xl bg-[#071426] border border-white/10 p-5 space-y-3">
              <p className="text-xs font-mono-tech uppercase tracking-wider text-cyanx">02 · Assemble Modules</p>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {MODULES.map((m) => {
                  const Icon = m.icon;
                  const on = selected.includes(m.id);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => toggle(m.id)}
                      className={`text-left p-3.5 rounded-2xl border transition-all ${on ? 'bg-[#005FFF]/25 border-[#00E5FF] text-white' : 'bg-[#030712] border-white/10 text-slate-300 hover:border-white/25'}`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <Icon size={16} className={on ? 'text-cyanx' : 'text-slate-400'} />
                        {on && <CheckCircle2 size={14} className="text-cyanx" />}
                      </div>
                      <p className="text-xs font-semibold">{m.label}</p>
                      <p className="text-[10.5px] font-mono-tech text-slate-400 mt-0.5">
                        {m.oneTime > 0 ? formatINR(m.oneTime) : ''}{m.oneTime > 0 && m.monthly > 0 ? ' + ' : ''}{m.monthly > 0 ? `${formatINR(m.monthly)}/mo` : ''}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Visual Architecture & Summary */}
          <div className="lg:col-span-7 space-y-5">
            <div className="rounded-3xl bg-[#030712] border border-[#00E5FF]/30 p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-wider text-cyanx">Live Assembled Architecture</p>
                  <h2 className="font-display text-xl font-bold text-white mt-0.5">{activeIndustry.name} Stack</h2>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#005FFF]/25 text-[11px] font-mono-tech text-[#9EE8FF]">{totals.picked.length} Nodes Active</span>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {totals.picked.map((m) => {
                  const Icon = m.icon;
                  return (
                    <div key={m.id} className="rounded-2xl bg-[#071426] border border-[#00E5FF]/35 p-4 space-y-1.5">
                      <Icon size={18} className="text-cyanx" />
                      <p className="text-xs font-bold text-white">{m.node}</p>
                      <p className="text-[10.5px] text-slate-400">Dep: {m.deps}</p>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-2xl bg-[#071426] border border-white/10 p-4 grid sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="text-slate-400 block">One-Time Build (ex-GST)</span>
                  <span className="font-mono-tech text-lg font-bold text-white">{formatINR(totals.oneTime)}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Est. GST (18% ref)</span>
                  <span className="font-mono-tech text-lg font-bold text-slate-200">{formatINR(totals.gstOneTime)}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Monthly Retainers</span>
                  <span className="font-mono-tech text-lg font-bold text-cyanx">{formatINR(totals.monthly)}/mo</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-[11px] text-slate-400">Indicative baseline proposal — server recalculates authoritative quotes upon formal request.</p>
                <Link to="/contact" className="px-5 py-2.5 rounded-full bg-brand-gradient text-white text-xs font-semibold inline-flex items-center gap-1.5">Request Formal Proposal <ArrowUpRight size={13} /></Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
