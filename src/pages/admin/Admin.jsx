import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  LayoutDashboard, Users, FolderKanban, Receipt, Settings, Sparkles,
  BookOpen, Shield, LogOut, Lock, AlertTriangle, Loader2, Download,
  Upload, FileDown, Trash2, Plus, ArrowLeft,
} from 'lucide-react';
import Logo from '../../components/ui/Logo';
import { useAuth } from '../../context/AuthContext';
import {
  supabase, isSupabaseConfigured, getLeads, updateLead, deleteLead,
  readLegacyLocalLeads, importLegacyLeadsToServer,
} from '../../lib/supabase';
import { SITE, formatINR, calculateGST } from '../../lib/constants';
import { generateBrandedDocumentPDF } from '../../lib/pdfGenerator';

const PIPELINE_STAGES = [
  'new', 'contacted', 'qualified', 'meeting_scheduled',
  'proposal_sent', 'negotiation', 'won', 'lost', 'follow_up',
];

function AdminLogin() {
  const { signIn, isConfigured } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const res = await signIn(email, password);
    setLoading(false);
    if (!res.success) setError(res.error || 'Authentication failed.');
  };

  return (
    <div className="min-h-screen bg-[#030712] text-ice flex items-center justify-center px-4 py-16">
      <Helmet>
        <title>Super Admin Login — CertWinX</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-slatex hover:text-cyanx mb-6">
            <ArrowLeft size={14} /> Return to Website
          </Link>
          <div className="flex justify-center mb-4"><Logo size="md" /></div>
          <h1 className="font-display text-2xl font-bold text-ice">CertWinX Admin OS</h1>
          <p className="text-xs text-slatex mt-1">Supabase Auth + Row Level Security (No default passwords)</p>
        </div>

        {!isConfigured && (
          <div className="p-4 rounded-2xl border border-amber-400/35 bg-amber-400/10 text-xs text-amber-200 flex items-start gap-2.5">
            <AlertTriangle size={16} className="shrink-0 mt-0.5" />
            <div>
              <strong>Pending Database Configuration:</strong> Configure <code>VITE_SUPABASE_URL</code> and{' '}
              <code>VITE_SUPABASE_ANON_KEY</code>, apply <code>supabase/migrations/001_initial_schema.sql</code>, and assign your account the <code>super_admin</code> role. See <code>docs/DATABASE_SETUP.md</code>.
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="rounded-3xl surface-metallic p-6 sm:p-8 space-y-4">
          <div>
            <label className="text-xs text-silver block mb-1.5">Staff Email</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-sm text-ice" />
          </div>
          <div>
            <label className="text-xs text-silver block mb-1.5">Password</label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-sm text-ice" />
          </div>
          {error && <p className="text-xs text-rose-400">{error}</p>}
          <button type="submit" disabled={loading || !isConfigured} className="w-full py-3 rounded-full bg-brand-gradient text-white text-sm font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-40">
            {loading ? <Loader2 size={15} className="animate-spin" /> : <Lock size={14} />}
            <span>Sign In Securely</span>
          </button>
        </form>
      </div>
    </div>
  );
}

export default function Admin() {
  const { user, roles, isStaff, isAdmin, loading, signOut } = useAuth();
  const [tab, setTab] = useState('dashboard');
  const [leads, setLeads] = useState([]);
  const [projects, setProjects] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [kb, setKb] = useState([]);
  const [companySettings, setCompanySettings] = useState(null);
  const [animSettings, setAnimSettings] = useState(null);
  const [auditLogs, setAuditLogs] = useState([]);
  const [notice, setNotice] = useState('');
  const [legacyCount, setLegacyCount] = useState(0);

  // Invoice builder state
  const [invDraft, setInvDraft] = useState({
    docType: 'proforma',
    clientName: '',
    clientEmail: '',
    placeOfSupply: 'Gujarat',
    description: 'Website & Digital Solutions',
    amount: 24999,
    gstRate: 18,
  });

  // KB item draft
  const [kbDraft, setKbDraft] = useState({ topic: 'services', title: '', content: '' });

  useEffect(() => {
    setLegacyCount(readLegacyLocalLeads().length);
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase || !user || !isStaff) return;
    getLeads().then((r) => setLeads(r.data || []));
    supabase.from('projects').select('*').order('created_at', { ascending: false }).then((r) => setProjects(r.data || []));
    supabase.from('invoices').select('*').order('created_at', { ascending: false }).then((r) => setInvoices(r.data || []));
    supabase.from('knowledge_base').select('*').order('updated_at', { ascending: false }).then((r) => setKb(r.data || []));
    supabase.from('company_settings').select('*').limit(1).maybeSingle().then((r) => setCompanySettings(r.data));
    supabase.from('animation_settings').select('*').limit(1).maybeSingle().then((r) => setAnimSettings(r.data));
    supabase.from('audit_logs').select('*').order('created_at', { ascending: false }).limit(25).then((r) => setAuditLogs(r.data || []));
  }, [user, isStaff]);

  const kpis = useMemo(() => {
    const newLeads = leads.filter((l) => l.status === 'new').length;
    const qualified = leads.filter((l) => l.status === 'qualified').length;
    const activeProjects = projects.filter((p) => !['completed', 'archived'].includes(p.status)).length;
    const completedProjects = projects.filter((p) => p.status === 'completed').length;
    const received = invoices.filter((i) => i.status === 'paid').reduce((s, i) => s + Number(i.grand_total || 0), 0);
    const outstanding = invoices.filter((i) => i.status !== 'paid' && i.status !== 'cancelled').reduce((s, i) => s + Number(i.grand_total || 0) - Number(i.amount_paid || 0), 0);
    return { totalLeads: leads.length, newLeads, qualified, activeProjects, completedProjects, received, outstanding };
  }, [leads, projects, invoices]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#030712] flex items-center justify-center">
        <Loader2 className="animate-spin text-cyanx" size={28} />
      </div>
    );
  }

  if (!user) return <AdminLogin />;

  if (!isStaff) {
    return (
      <div className="min-h-screen bg-[#030712] text-ice flex items-center justify-center px-6">
        <div className="max-w-md rounded-3xl surface-metallic p-8 text-center space-y-4">
          <Shield size={32} className="text-amber-300 mx-auto" />
          <h1 className="font-display text-2xl font-bold">Staff Role Required</h1>
          <p className="text-xs text-slatex">
            Signed in as {user.email}. Your account does not have an assigned staff role in <code>user_roles</code>.
          </p>
          <button onClick={() => signOut()} className="px-5 py-2.5 rounded-full bg-white/10 text-xs">
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  const handleExportCSV = () => {
    const header = ['Reference', 'Name', 'Phone', 'Email', 'Service', 'Status', 'Source', 'Created'];
    const rows = leads.map((l) => [l.reference_no, l.name, l.phone, l.email, l.service, l.status, l.source, l.created_at]);
    const csv = [header, ...rows].map((r) => r.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `certwinx-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  const handleLegacyImport = async () => {
    const res = await importLegacyLeadsToServer();
    if (res.success) {
      setNotice(`Imported ${res.imported} legacy leads (${res.skipped} skipped/duplicate).`);
      const refreshed = await getLeads();
      setLeads(refreshed.data || []);
    } else {
      setNotice(res.error || 'Import failed.');
    }
  };

  const handleSaveAnimation = async () => {
    if (!supabase || !animSettings) return;
    const { error } = await supabase.from('animation_settings').update(animSettings).eq('id', animSettings.id);
    setNotice(error ? error.message : 'Animation settings saved to database.');
  };

  const handleSaveCompany = async () => {
    if (!supabase || !companySettings) return;
    const { error } = await supabase.from('company_settings').update(companySettings).eq('id', companySettings.id);
    setNotice(error ? error.message : 'Company settings saved to database.');
  };

  const handleGenerateInvoicePDF = async () => {
    const gst = calculateGST({
      subtotal: Number(invDraft.amount) || 0,
      gstRate: Number(invDraft.gstRate) || 18,
      placeOfSupply: invDraft.placeOfSupply,
      companyState: companySettings?.state || 'Gujarat',
    });
    const label = invDraft.docType === 'tax_invoice' ? 'TAX INVOICE' : 'PROFORMA INVOICE';
    try {
      await generateBrandedDocumentPDF({
        docType: label,
        docNumber: `${companySettings?.invoice_prefix || 'CWX-INV'}-${Date.now().toString().slice(-5)}`,
        company: { ...SITE, legalName: companySettings?.legal_name || SITE.legalName, gstin: companySettings?.gstin || '' },
        client: { name: invDraft.clientName, email: invDraft.clientEmail },
        placeOfSupply: invDraft.placeOfSupply,
        items: [{ description: invDraft.description, quantity: 1, unitPrice: Number(invDraft.amount), amount: Number(invDraft.amount) }],
        ...gst,
      });
      setNotice(`${label} PDF generated.`);
    } catch (err) {
      setNotice(err.message);
    }
  };

  const handleAddKb = async (e) => {
    e.preventDefault();
    if (!supabase || !kbDraft.title.trim() || !kbDraft.content.trim()) return;
    const { data, error } = await supabase.from('knowledge_base').insert({ ...kbDraft, is_approved: true }).select().single();
    if (error) return setNotice(error.message);
    if (data) setKb((prev) => [data, ...prev]);
    setKbDraft({ topic: 'services', title: '', content: '' });
    setNotice('Knowledge base article added.');
  };

  return (
    <div className="min-h-screen bg-[#030712] text-ice flex">
      <Helmet>
        <title>Super Admin Platform — CertWinX</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col justify-between p-5 border-r border-white/10 bg-[#071426] shrink-0">
        <div>
          <Link to="/" className="block mb-7"><Logo size="sm" /></Link>
          <p className="font-mono-tech text-[9px] uppercase tracking-widest text-slatex px-3 mb-2">Admin OS</p>
          <nav className="space-y-1">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'crm', label: 'CRM Leads', icon: Users },
              { id: 'projects', label: 'Projects', icon: FolderKanban },
              { id: 'billing', label: 'GST Quotations / Inv', icon: Receipt },
              { id: 'animation', label: 'Animation Controls', icon: Sparkles },
              { id: 'ai', label: 'WinX AI Knowledge', icon: BookOpen },
              { id: 'settings', label: 'Company & Legal', icon: Settings },
              { id: 'audit', label: 'Roles & Audit Logs', icon: Shield },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-medium ${
                  tab === item.id ? 'bg-[#008CFF] text-white' : 'text-silver hover:bg-white/5'
                }`}
              >
                <item.icon size={15} /> {item.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="space-y-2 pt-4 border-t border-white/10">
          <p className="text-[10px] text-slatex truncate px-2">{user.email} ({roles.join(', ')})</p>
          <button onClick={() => signOut()} className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-rose-400 hover:bg-rose-500/10">
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 space-y-6 overflow-x-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-display text-2xl sm:text-3xl font-bold capitalize">{tab.replace('_', ' ')}</h1>
          <div className="flex lg:hidden gap-1.5 overflow-x-auto no-scrollbar max-w-full">
            {['dashboard', 'crm', 'billing', 'animation', 'ai', 'settings'].map((t) => (
              <button key={t} onClick={() => setTab(t)} className={`px-3 py-1.5 rounded-full text-[11px] capitalize ${tab === t ? 'bg-[#008CFF] text-white' : 'border border-white/15'}`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        {notice && (
          <div className="p-3.5 rounded-xl border border-cyanx/35 bg-[#008CFF]/10 text-xs text-cyanx-soft flex items-center justify-between">
            <span>{notice}</span>
            <button onClick={() => setNotice('')} className="text-slatex hover:text-ice">×</button>
          </div>
        )}

        {tab === 'dashboard' && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Total Leads', value: kpis.totalLeads },
              { label: 'New Leads', value: kpis.newLeads },
              { label: 'Qualified', value: kpis.qualified },
              { label: 'Active Projects', value: kpis.activeProjects },
              { label: 'Completed Projects', value: kpis.completedProjects },
              { label: 'Received Revenue', value: formatINR(kpis.received) },
              { label: 'Outstanding', value: formatINR(kpis.outstanding) },
              { label: 'KB Articles', value: kb.length },
            ].map((k) => (
              <div key={k.label} className="p-5 rounded-2xl surface-metallic">
                <p className="text-[10px] font-mono-tech uppercase text-slatex">{k.label}</p>
                <p className="font-display text-2xl font-bold text-ice mt-1.5">{k.value}</p>
              </div>
            ))}
          </div>
        )}

        {tab === 'crm' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <button onClick={handleExportCSV} className="px-4 py-2 rounded-full border border-white/15 bg-white/5 text-xs inline-flex items-center gap-1.5">
                <Download size={13} /> Export CSV
              </button>
              {legacyCount > 0 && (
                <button onClick={handleLegacyImport} className="px-4 py-2 rounded-full border border-amber-400/40 bg-amber-400/10 text-amber-200 text-xs inline-flex items-center gap-1.5">
                  <Upload size={13} /> Import {legacyCount} Legacy Local Leads
                </button>
              )}
            </div>
            <div className="overflow-x-auto rounded-2xl surface-metallic">
              <table className="w-full text-left text-xs min-w-[760px]">
                <thead className="border-b border-white/10 text-slatex uppercase font-mono-tech text-[10px]">
                  <tr>
                    <th className="p-3.5">Ref / Name</th>
                    <th className="p-3.5">Contact</th>
                    <th className="p-3.5">Service</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {leads.length === 0 ? (
                    <tr><td colSpan={5} className="p-8 text-center text-slatex">No leads recorded in PostgreSQL yet.</td></tr>
                  ) : (
                    leads.map((l) => (
                      <tr key={l.id}>
                        <td className="p-3.5">
                          <span className="font-mono-tech text-[10px] text-cyanx block">{l.reference_no}</span>
                          <span className="font-semibold text-ice">{l.name}</span>
                        </td>
                        <td className="p-3.5 text-silver">{l.phone || '—'}<br />{l.email || '—'}</td>
                        <td className="p-3.5 text-silver">{l.service}</td>
                        <td className="p-3.5">
                          <select
                            value={l.status}
                            onChange={async (e) => {
                              const next = e.target.value;
                              await updateLead(l.id, { status: next });
                              setLeads((prev) => prev.map((x) => (x.id === l.id ? { ...x, status: next } : x)));
                            }}
                            className="bg-[#030712] border border-white/15 rounded-lg px-2 py-1 text-[11px] text-ice"
                          >
                            {PIPELINE_STAGES.map((s) => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
                          </select>
                        </td>
                        <td className="p-3.5 text-right">
                          <button
                            onClick={async () => {
                              await deleteLead(l.id);
                              setLeads((prev) => prev.filter((x) => x.id !== l.id));
                            }}
                            className="p-1.5 text-slatex hover:text-rose-400"
                            aria-label="Delete lead"
                          >
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'projects' && (
          <div className="rounded-2xl surface-metallic p-6 text-sm text-silver">
            {projects.length === 0 ? 'No projects in database yet.' : projects.map((p) => (
              <div key={p.id} className="py-3 border-b border-white/10 flex justify-between">
                <span>{p.project_code} — {p.title}</span>
                <span className="text-cyanx">{p.progress}% ({p.status})</span>
              </div>
            ))}
          </div>
        )}

        {tab === 'billing' && (
          <div className="rounded-3xl surface-metallic p-6 space-y-4 max-w-2xl">
            <h2 className="font-display text-lg font-bold">Generate Branded PDF (Proforma / Tax Invoice)</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              <select value={invDraft.docType} onChange={(e) => setInvDraft({ ...invDraft, docType: e.target.value })} className="px-3 py-2 rounded-xl bg-[#030712] border border-white/15 text-xs text-ice">
                <option value="proforma">Proforma Invoice / Estimate</option>
                <option value="tax_invoice">Final GST Tax Invoice (requires verified GSTIN)</option>
              </select>
              <input type="text" placeholder="Place of Supply" value={invDraft.placeOfSupply} onChange={(e) => setInvDraft({ ...invDraft, placeOfSupply: e.target.value })} className="px-3 py-2 rounded-xl bg-[#030712] border border-white/15 text-xs text-ice" />
              <input type="text" placeholder="Client Name" value={invDraft.clientName} onChange={(e) => setInvDraft({ ...invDraft, clientName: e.target.value })} className="px-3 py-2 rounded-xl bg-[#030712] border border-white/15 text-xs text-ice" />
              <input type="email" placeholder="Client Email" value={invDraft.clientEmail} onChange={(e) => setInvDraft({ ...invDraft, clientEmail: e.target.value })} className="px-3 py-2 rounded-xl bg-[#030712] border border-white/15 text-xs text-ice" />
              <input type="text" placeholder="Description" value={invDraft.description} onChange={(e) => setInvDraft({ ...invDraft, description: e.target.value })} className="px-3 py-2 rounded-xl bg-[#030712] border border-white/15 text-xs text-ice" />
              <input type="number" placeholder="Taxable Amount (INR)" value={invDraft.amount} onChange={(e) => setInvDraft({ ...invDraft, amount: e.target.value })} className="px-3 py-2 rounded-xl bg-[#030712] border border-white/15 text-xs text-ice" />
            </div>
            <button onClick={handleGenerateInvoicePDF} className="px-6 py-2.5 rounded-full bg-brand-gradient text-white text-xs font-semibold inline-flex items-center gap-1.5">
              <FileDown size={14} /> Generate Branded PDF
            </button>
          </div>
        )}

        {tab === 'animation' && animSettings && (
          <div className="rounded-3xl surface-metallic p-6 space-y-4 max-w-xl">
            <div className="grid grid-cols-2 gap-3 text-xs">
              {['preloader_enabled', 'cursor_enabled', 'smoke_enabled', 'scroll_effects_enabled'].map((key) => (
                <label key={key} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={Boolean(animSettings[key])} onChange={(e) => setAnimSettings({ ...animSettings, [key]: e.target.checked })} />
                  <span className="capitalize">{key.replace(/_/g, ' ')}</span>
                </label>
              ))}
            </div>
            <label className="block text-xs">
              Particle Density ({animSettings.particle_density})
              <input type="range" min="0" max="1.5" step="0.05" value={animSettings.particle_density} onChange={(e) => setAnimSettings({ ...animSettings, particle_density: Number(e.target.value) })} className="w-full" />
            </label>
            <label className="block text-xs">
              Glow Intensity ({animSettings.glow_intensity})
              <input type="range" min="0" max="1.5" step="0.05" value={animSettings.glow_intensity} onChange={(e) => setAnimSettings({ ...animSettings, glow_intensity: Number(e.target.value) })} className="w-full" />
            </label>
            <button onClick={handleSaveAnimation} disabled={!isAdmin} className="px-6 py-2.5 rounded-full bg-brand-gradient text-white text-xs font-semibold disabled:opacity-40">
              Save Animation Settings
            </button>
          </div>
        )}

        {tab === 'ai' && (
          <div className="space-y-5 max-w-3xl">
            <form onSubmit={handleAddKb} className="rounded-3xl surface-metallic p-6 space-y-3">
              <h2 className="font-display text-base font-bold">Add Approved WinX AI Knowledge Entry</h2>
              <input type="text" placeholder="Title" value={kbDraft.title} onChange={(e) => setKbDraft({ ...kbDraft, title: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#030712] border border-white/15 text-xs text-ice" />
              <textarea rows={3} placeholder="Approved factual content..." value={kbDraft.content} onChange={(e) => setKbDraft({ ...kbDraft, content: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#030712] border border-white/15 text-xs text-ice" />
              <button type="submit" className="px-5 py-2 rounded-full bg-brand-gradient text-white text-xs font-semibold inline-flex items-center gap-1">
                <Plus size={13} /> Save Entry
              </button>
            </form>
            <div className="space-y-2.5">
              {kb.map((item) => (
                <div key={item.id} className="p-4 rounded-2xl surface-metallic text-xs">
                  <p className="font-bold text-ice">{item.title}</p>
                  <p className="text-slatex mt-1">{item.content}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'settings' && companySettings && (
          <div className="rounded-3xl surface-metallic p-6 space-y-3 max-w-2xl">
            <h2 className="font-display text-lg font-bold">Verified Company & GST Details</h2>
            <p className="text-xs text-amber-300">Only enter official verified GSTIN & CIN from your government certificates.</p>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <input placeholder="Legal Name" value={companySettings.legal_name || ''} onChange={(e) => setCompanySettings({ ...companySettings, legal_name: e.target.value })} className="px-3 py-2 rounded-xl bg-[#030712] border border-white/15 text-ice" />
              <input placeholder="Verified GSTIN" value={companySettings.gstin || ''} onChange={(e) => setCompanySettings({ ...companySettings, gstin: e.target.value })} className="px-3 py-2 rounded-xl bg-[#030712] border border-white/15 text-ice" />
              <input placeholder="Verified CIN" value={companySettings.cin || ''} onChange={(e) => setCompanySettings({ ...companySettings, cin: e.target.value })} className="px-3 py-2 rounded-xl bg-[#030712] border border-white/15 text-ice" />
              <input placeholder="Default GST %" type="number" value={companySettings.default_gst_rate ?? 18} onChange={(e) => setCompanySettings({ ...companySettings, default_gst_rate: Number(e.target.value) })} className="px-3 py-2 rounded-xl bg-[#030712] border border-white/15 text-ice" />
            </div>
            <button onClick={handleSaveCompany} disabled={!isAdmin} className="px-6 py-2.5 rounded-full bg-brand-gradient text-white text-xs font-semibold disabled:opacity-40">
              Save Company Settings
            </button>
          </div>
        )}

        {tab === 'audit' && (
          <div className="rounded-2xl surface-metallic p-5 text-xs space-y-2">
            {auditLogs.length === 0 ? <p className="text-slatex">No audit events recorded yet.</p> : auditLogs.map((a) => (
              <div key={a.id} className="py-2 border-b border-white/5 flex justify-between">
                <span>{a.action} · {a.entity_type}</span>
                <span className="text-slatex">{new Date(a.created_at).toLocaleString()}</span>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
