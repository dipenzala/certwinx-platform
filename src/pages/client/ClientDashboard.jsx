import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  FolderKanban, FileText, Receipt, LifeBuoy, LogOut,
  FileDown, Sun, Moon, Plus, CheckCircle2, AlertTriangle,
} from 'lucide-react';
import Logo from '../../components/ui/Logo';
import { useAuth } from '../../context/AuthContext';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { formatINR } from '../../lib/constants';
import { generateBrandedDocumentPDF } from '../../lib/pdfGenerator';

export default function ClientDashboard() {
  const { user, profile, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('projects');
  const [lightMode, setLightMode] = useState(false);
  const [projects, setProjects] = useState([]);
  const [quotations, setQuotations] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [newTicket, setNewTicket] = useState({ subject: '', priority: 'normal' });
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    if (!loading && !user && isSupabaseConfigured) {
      navigate('/client/login');
    }
  }, [loading, user, navigate]);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase || !user) return;
    Promise.all([
      supabase.from('projects').select('*').order('created_at', { ascending: false }),
      supabase.from('quotations').select('*').order('created_at', { ascending: false }),
      supabase.from('invoices').select('*').order('created_at', { ascending: false }),
      supabase.from('support_tickets').select('*').order('created_at', { ascending: false }),
    ]).then(([p, q, inv, t]) => {
      setProjects(p.data || []);
      setQuotations(q.data || []);
      setInvoices(inv.data || []);
      setTickets(t.data || []);
    });
  }, [user]);

  const handleAcceptQuote = async (q) => {
    if (!supabase) return;
    const { error } = await supabase.from('quotations').update({ status: 'accepted' }).eq('id', q.id);
    if (error) return setStatusMsg(error.message);
    setQuotations((prev) => prev.map((x) => (x.id === q.id ? { ...x, status: 'accepted' } : x)));
    setStatusMsg(`Quotation ${q.quote_number} accepted.`);
  };

  const handleCreateTicket = async (e) => {
    e.preventDefault();
    if (!supabase || !newTicket.subject.trim()) return;
    const num = `CWX-TK-${Date.now().toString().slice(-6)}`;
    const { data, error } = await supabase
      .from('support_tickets')
      .insert({ ticket_number: num, subject: newTicket.subject, priority: newTicket.priority, status: 'open' })
      .select()
      .single();
    if (error) return setStatusMsg(error.message);
    if (data) setTickets((prev) => [data, ...prev]);
    setNewTicket({ subject: '', priority: 'normal' });
    setStatusMsg(`Ticket ${num} created.`);
  };

  const handleSandboxPay = async (inv) => {
    setStatusMsg('Initiating server-side Razorpay order...');
    try {
      const res = await fetch('/api/razorpay-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: inv.grand_total - inv.amount_paid, invoiceId: inv.id, receipt: inv.invoice_number }),
      });
      const data = await res.json();
      if (!data.success) {
        setStatusMsg(data.error || 'Razorpay sandbox credentials pending.');
        return;
      }
      setStatusMsg(`Order ${data.order.id} created (connect Razorpay Checkout JS in production).`);
    } catch (err) {
      setStatusMsg(err.message);
    }
  };

  const bgClass = lightMode ? 'bg-[#F8FAFC] text-[#0F172A]' : 'bg-[#030712] text-[#F8FAFC]';
  const cardClass = lightMode
    ? 'bg-white border border-slate-200 shadow-sm'
    : 'surface-metallic';

  return (
    <div className={`min-h-screen ${bgClass} transition-colors`}>
      <Helmet>
        <title>Client Dashboard — CertWinX</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className={`hidden md:flex w-64 flex-col justify-between p-5 border-r ${lightMode ? 'border-slate-200 bg-white' : 'border-white/10 bg-[#071426]'}`}>
          <div>
            <Link to="/" className="block mb-8"><Logo size="sm" /></Link>
            <nav className="space-y-1">
              {[
                { id: 'projects', label: 'My Projects', icon: FolderKanban },
                { id: 'quotations', label: 'Quotations', icon: FileText },
                { id: 'invoices', label: 'Invoices & Payments', icon: Receipt },
                { id: 'tickets', label: 'Support Tickets', icon: LifeBuoy },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                    tab === item.id
                      ? 'bg-[#008CFF] text-white'
                      : lightMode
                        ? 'text-slate-600 hover:bg-slate-100'
                        : 'text-silver hover:bg-white/5'
                  }`}
                >
                  <item.icon size={15} /> {item.label}
                </button>
              ))}
            </nav>
          </div>
          <div className="space-y-2">
            <button onClick={() => setLightMode((v) => !v)} className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl border border-white/10 text-xs">
              {lightMode ? <Moon size={14} /> : <Sun size={14} />}
              <span>{lightMode ? 'Dark Mode' : 'Light Mode'}</span>
            </button>
            <button
              onClick={async () => {
                await signOut();
                navigate('/');
              }}
              className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs text-rose-400 hover:bg-rose-500/10"
            >
              <LogOut size={14} /> Sign Out
            </button>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 p-5 sm:p-8 lg:p-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-widest text-cyanx">Client Workspace</p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                Welcome{profile?.full_name ? `, ${profile.full_name}` : ''}
              </h1>
            </div>
            <div className="flex md:hidden gap-2">
              {['projects', 'quotations', 'invoices', 'tickets'].map((t) => (
                <button key={t} onClick={() => setTab(t)} className={`px-3 py-1.5 rounded-full text-[11px] capitalize ${tab === t ? 'bg-[#008CFF] text-white' : 'border border-white/15'}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>

          {!isSupabaseConfigured && (
            <div className="p-4 rounded-2xl border border-amber-400/35 bg-amber-400/10 text-xs text-amber-200 flex items-center gap-2.5">
              <AlertTriangle size={16} />
              <span>Supabase PostgreSQL is not configured yet. Connect environment variables to view authorized client projects, files, and invoices.</span>
            </div>
          )}

          {statusMsg && (
            <div className="p-3 rounded-xl border border-cyanx/30 bg-[#008CFF]/10 text-xs text-cyanx-soft">{statusMsg}</div>
          )}

          {tab === 'projects' && (
            <div className="space-y-4">
              <h2 className="font-display text-xl font-bold">Active & Completed Projects</h2>
              {projects.length === 0 ? (
                <div className={`p-8 rounded-2xl text-center text-sm ${cardClass}`}>
                  No projects assigned to your account yet. Once a quotation is approved, your project milestones and deliverables will appear here.
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-4">
                  {projects.map((p) => (
                    <div key={p.id} className={`p-5 rounded-2xl space-y-3 ${cardClass}`}>
                      <div className="flex items-center justify-between">
                        <span className="font-mono-tech text-[10px] text-cyanx">{p.project_code}</span>
                        <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[10px] uppercase">{p.status}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold">{p.title}</h3>
                      <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                        <div className="h-full bg-brand-gradient" style={{ width: `${p.progress || 0}%` }} />
                      </div>
                      <p className="text-xs text-slatex">Progress: {p.progress || 0}% {p.due_date ? `· Due ${p.due_date}` : ''}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'quotations' && (
            <div className="space-y-4">
              <h2 className="font-display text-xl font-bold">Quotations</h2>
              {quotations.length === 0 ? (
                <div className={`p-8 rounded-2xl text-center text-sm ${cardClass}`}>No quotations issued to your account yet.</div>
              ) : (
                quotations.map((q) => (
                  <div key={q.id} className={`p-5 rounded-2xl flex flex-wrap items-center justify-between gap-4 ${cardClass}`}>
                    <div>
                      <p className="font-mono-tech text-[11px] text-cyanx">{q.quote_number}</p>
                      <p className="font-display text-lg font-bold">{formatINR(q.grand_total)}</p>
                      <p className="text-xs text-slatex capitalize">Status: {q.status}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() =>
                          generateBrandedDocumentPDF({
                            docType: 'QUOTATION',
                            docNumber: q.quote_number,
                            client: { name: q.client_name, email: q.client_email },
                            placeOfSupply: q.place_of_supply,
                            subtotal: q.subtotal,
                            taxableAmount: q.taxable_amount,
                            gstRate: q.gst_rate,
                            cgst: q.cgst,
                            sgst: q.sgst,
                            igst: q.igst,
                            grandTotal: q.grand_total,
                          })
                        }
                        className="px-4 py-2 rounded-full border border-white/20 text-xs inline-flex items-center gap-1"
                      >
                        <FileDown size={13} /> PDF
                      </button>
                      {q.status !== 'accepted' && (
                        <button onClick={() => handleAcceptQuote(q)} className="px-4 py-2 rounded-full bg-brand-gradient text-white text-xs font-semibold inline-flex items-center gap-1">
                          <CheckCircle2 size={13} /> Accept
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'invoices' && (
            <div className="space-y-4">
              <h2 className="font-display text-xl font-bold">Invoices & Payments</h2>
              {invoices.length === 0 ? (
                <div className={`p-8 rounded-2xl text-center text-sm ${cardClass}`}>No invoices generated yet.</div>
              ) : (
                invoices.map((inv) => (
                  <div key={inv.id} className={`p-5 rounded-2xl flex flex-wrap items-center justify-between gap-4 ${cardClass}`}>
                    <div>
                      <p className="font-mono-tech text-[11px] text-cyanx">{inv.invoice_number} ({inv.doc_type})</p>
                      <p className="font-display text-lg font-bold">{formatINR(inv.grand_total)}</p>
                      <p className="text-xs text-slatex capitalize">Status: {inv.status}</p>
                    </div>
                    {inv.status !== 'paid' && (
                      <button onClick={() => handleSandboxPay(inv)} className="px-4 py-2 rounded-full bg-brand-gradient text-white text-xs font-semibold">
                        Pay Online
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'tickets' && (
            <div className="space-y-5">
              <h2 className="font-display text-xl font-bold">Support Tickets</h2>
              <form onSubmit={handleCreateTicket} className={`p-5 rounded-2xl flex flex-wrap gap-3 ${cardClass}`}>
                <input
                  type="text"
                  placeholder="Describe your issue or request..."
                  value={newTicket.subject}
                  onChange={(e) => setNewTicket({ ...newTicket, subject: e.target.value })}
                  className="flex-1 min-w-[200px] px-3.5 py-2 rounded-xl bg-[#030712] border border-white/15 text-xs text-ice"
                />
                <select value={newTicket.priority} onChange={(e) => setNewTicket({ ...newTicket, priority: e.target.value })} className="px-3 py-2 rounded-xl bg-[#030712] border border-white/15 text-xs text-ice">
                  <option value="low">Low</option>
                  <option value="normal">Normal</option>
                  <option value="high">High</option>
                </select>
                <button type="submit" disabled={!isSupabaseConfigured} className="px-5 py-2 rounded-full bg-brand-gradient text-white text-xs font-semibold inline-flex items-center gap-1 disabled:opacity-40">
                  <Plus size={13} /> Open Ticket
                </button>
              </form>
              {tickets.length === 0 ? (
                <p className="text-xs text-slatex">No support tickets yet.</p>
              ) : (
                tickets.map((t) => (
                  <div key={t.id} className={`p-4 rounded-2xl flex items-center justify-between ${cardClass}`}>
                    <div>
                      <p className="font-mono-tech text-[10px] text-cyanx">{t.ticket_number}</p>
                      <p className="text-sm font-semibold">{t.subject}</p>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[10px] uppercase">{t.status}</span>
                  </div>
                ))
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
