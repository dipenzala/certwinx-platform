import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  RotateCcw, Plus, ArrowRight, ArrowUpRight, ArrowLeft, CheckCircle2,
  Trash2, ShoppingCart, Sparkles, Monitor,
} from 'lucide-react';
import { DEMO_CENTRE_ITEMS } from '../data/demosRegistry';
import { formatINR } from '../lib/constants';

const STAGES = ['New', 'Contacted', 'Qualified', 'Proposal', 'Won'];

function CrmDemo() {
  const initial = [
    { id: 1, name: 'Sample Retail Group', stage: 'New', note: 'Asked for multi-store billing' },
    { id: 2, name: 'Demo Clinic Care', stage: 'Qualified', note: 'Needs WhatsApp booking alerts' },
    { id: 3, name: 'Example Exports Co', stage: 'Proposal', note: 'B2B catalog website review' },
  ];
  const [rows, setRows] = useState(initial);
  const [name, setName] = useState('');
  const [filter, setFilter] = useState('All');

  const add = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setRows((p) => [{ id: Date.now(), name: name.trim(), stage: 'New', note: 'Added in demo sandbox' }, ...p]);
    setName('');
  };
  const advance = (id) =>
    setRows((p) => p.map((r) => r.id === id ? { ...r, stage: STAGES[(STAGES.indexOf(r.stage) + 1) % STAGES.length] } : r));

  const visible = filter === 'All' ? rows : rows.filter((r) => r.stage === filter);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap justify-between gap-2">
        <form onSubmit={add} className="flex gap-2 flex-1 max-w-md">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Add sample lead name..." className="flex-1 px-3 py-2 rounded-xl bg-[#030712] border border-white/15 text-xs text-white" />
          <button type="submit" className="px-4 py-2 rounded-xl bg-[#005FFF] text-white text-xs font-semibold inline-flex items-center gap-1"><Plus size={13} /> Add</button>
        </form>
        <button type="button" onClick={() => setRows(initial)} className="px-3 py-2 rounded-xl border border-white/15 text-xs text-slate-300 inline-flex items-center gap-1"><RotateCcw size={12} /> Reset</button>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {['All', ...STAGES].map((st) => (
          <button key={st} type="button" onClick={() => setFilter(st)} className={`px-3 py-1 rounded-full text-[11px] border ${filter === st ? 'bg-[#00E5FF]/20 border-[#00E5FF] text-white' : 'border-white/10 text-slate-400'}`}>{st}</button>
        ))}
      </div>
      <div className="space-y-2">
        {visible.map((r) => (
          <div key={r.id} className="rounded-2xl bg-[#030712] border border-white/10 p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-white">{r.name}</p>
              <p className="text-xs text-slate-400">{r.note}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-[#005FFF]/25 border border-[#00E5FF]/40 text-[11px] text-[#9EE8FF]">{r.stage}</span>
              <button type="button" onClick={() => advance(r.id)} className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] inline-flex items-center gap-1">Next Stage <ArrowRight size={11} /></button>
              <button type="button" onClick={() => setRows((p) => p.filter((x) => x.id !== r.id))} className="p-1.5 text-slate-400 hover:text-rose-400" aria-label="Remove"><Trash2 size={13} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BillingDemo() {
  const initial = [{ id: 1, label: 'Business Website Design', qty: 1, price: 24999 }, { id: 2, label: 'WhatsApp API Integration', qty: 1, price: 9999 }];
  const [items, setItems] = useState(initial);
  const [interState, setInterState] = useState(false);
  const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0);
  const gst = subtotal * 0.18;
  const total = subtotal + gst;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button type="button" onClick={() => setItems((p) => [...p, { id: Date.now(), label: 'SEO Optimization Setup', qty: 1, price: 7999 }])} className="px-4 py-2 rounded-xl bg-[#005FFF] text-xs font-semibold inline-flex items-center gap-1"><Plus size={13} /> Add Line Item</button>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setInterState((v) => !v)} className="px-3 py-2 rounded-xl border border-[#00E5FF]/40 text-xs text-[#9EE8FF]">
            {interState ? 'Inter-State (IGST 18%)' : 'Intra-State (CGST 9% + SGST 9%)'}
          </button>
          <button type="button" onClick={() => setItems(initial)} className="px-3 py-2 rounded-xl border border-white/15 text-xs text-slate-300"><RotateCcw size={12} /></button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead><tr className="text-left text-slate-400 border-b border-white/10"><th className="py-2">Description</th><th>Qty</th><th className="text-right">Unit (INR)</th><th className="text-right">Amount</th><th /></tr></thead>
          <tbody>
            {items.map((it) => (
              <tr key={it.id} className="border-b border-white/5">
                <td className="py-2.5"><input value={it.label} onChange={(e) => setItems((p) => p.map((x) => x.id === it.id ? { ...x, label: e.target.value } : x))} className="bg-transparent text-white w-full focus:outline-none" /></td>
                <td><input type="number" min="1" value={it.qty} onChange={(e) => setItems((p) => p.map((x) => x.id === it.id ? { ...x, qty: Math.max(1, Number(e.target.value)) } : x))} className="w-14 bg-[#030712] border border-white/15 rounded px-2 py-1 text-white" /></td>
                <td className="text-right"><input type="number" min="0" value={it.price} onChange={(e) => setItems((p) => p.map((x) => x.id === it.id ? { ...x, price: Math.max(0, Number(e.target.value)) } : x))} className="w-24 text-right bg-[#030712] border border-white/15 rounded px-2 py-1 text-white" /></td>
                <td className="text-right font-mono-tech text-white">{formatINR(it.qty * it.price)}</td>
                <td className="text-right"><button type="button" onClick={() => setItems((p) => p.filter((x) => x.id !== it.id))} className="text-slate-500 hover:text-rose-400 p-1"><Trash2 size={13} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="rounded-2xl bg-[#030712] border border-white/10 p-4 ml-auto max-w-xs space-y-1.5 text-xs">
        <div className="flex justify-between text-slate-300"><span>Subtotal</span><span className="font-mono-tech">{formatINR(subtotal)}</span></div>
        {interState ? (
          <div className="flex justify-between text-slate-300"><span>IGST (18%)</span><span className="font-mono-tech">{formatINR(gst)}</span></div>
        ) : (
          <>
            <div className="flex justify-between text-slate-300"><span>CGST (9%)</span><span className="font-mono-tech">{formatINR(gst / 2)}</span></div>
            <div className="flex justify-between text-slate-300"><span>SGST (9%)</span><span className="font-mono-tech">{formatINR(gst / 2)}</span></div>
          </>
        )}
        <div className="flex justify-between text-sm font-bold text-cyanx pt-2 border-t border-white/10"><span>Grand Total</span><span className="font-mono-tech">{formatINR(total)}</span></div>
      </div>
    </div>
  );
}

function EcommerceDemo({ isFood = false }) {
  const catalog = isFood
    ? [{ id: 1, name: 'Signature Paneer Bowl', price: 299 }, { id: 2, name: 'Artisan Wood-Fired Pizza', price: 449 }, { id: 3, name: 'Cold Coffee Reserve', price: 149 }]
    : [{ id: 1, name: 'Anodized Desk Lamp', price: 2499 }, { id: 2, name: 'Minimalist Leather Sleeve', price: 1799 }, { id: 3, name: 'USB-C Studio Hub', price: 3299 }];
  const [cart, setCart] = useState([]);
  const [checkedOut, setCheckedOut] = useState(false);

  const add = (item) => {
    setCheckedOut(false);
    setCart((p) => {
      const ex = p.find((x) => x.id === item.id);
      if (ex) return p.map((x) => x.id === item.id ? { ...x, qty: x.qty + 1 } : x);
      return [...p, { ...item, qty: 1 }];
    });
  };
  const sum = cart.reduce((s, c) => s + c.price * c.qty, 0);

  return (
    <div className="grid md:grid-cols-12 gap-4">
      <div className="md:col-span-7 grid sm:grid-cols-2 gap-3">
        {catalog.map((item) => (
          <div key={item.id} className="rounded-2xl bg-[#030712] border border-white/10 p-4 flex flex-col justify-between gap-3">
            <div>
              <span className="font-mono-tech text-[9.5px] uppercase text-cyanx">Sample Item</span>
              <h4 className="font-display text-sm font-bold text-white mt-0.5">{item.name}</h4>
              <p className="text-sm font-mono-tech text-slate-200 mt-1">{formatINR(item.price)}</p>
            </div>
            <button type="button" onClick={() => add(item)} className="px-3 py-2 rounded-xl bg-[#005FFF] text-white text-xs font-semibold">Add to Cart</button>
          </div>
        ))}
      </div>
      <div className="md:col-span-5 rounded-2xl bg-[#030712] border border-[#00E5FF]/30 p-4 space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold text-white">
          <span className="inline-flex items-center gap-1.5"><ShoppingCart size={14} className="text-cyanx" /> Sandbox Cart ({cart.reduce((s, c) => s + c.qty, 0)})</span>
          <button type="button" onClick={() => { setCart([]); setCheckedOut(false); }} className="text-slate-400 hover:text-white text-[11px]">Clear</button>
        </div>
        {cart.length === 0 ? <p className="text-xs text-slate-400">Select an item to test cart calculation.</p> : (
          <div className="space-y-1.5 text-xs">
            {cart.map((c) => <div key={c.id} className="flex justify-between text-slate-200"><span>{c.name} × {c.qty}</span><span className="font-mono-tech">{formatINR(c.price * c.qty)}</span></div>)}
            <div className="pt-2 border-t border-white/10 flex justify-between font-bold text-cyanx"><span>Total</span><span className="font-mono-tech">{formatINR(sum)}</span></div>
            <button type="button" onClick={() => setCheckedOut(true)} className="w-full mt-2 py-2.5 rounded-xl bg-brand-gradient text-white text-xs font-semibold">Simulate Sandbox Order</button>
          </div>
        )}
        {checkedOut && <p className="text-xs text-emerald-300 flex items-center gap-1.5"><CheckCircle2 size={14} /> Demo order simulated (no real charge).</p>}
      </div>
    </div>
  );
}

function KanbanDemo() {
  const cols = ['Backlog', 'In Progress', 'Review', 'Done'];
  const initial = [
    { id: 1, title: 'Approve wireframe layout', col: 'Done', owner: 'Design' },
    { id: 2, title: 'Build API auth middleware', col: 'In Progress', owner: 'Backend' },
    { id: 3, title: 'Mobile viewport QA sweep', col: 'Backlog', owner: 'QA' },
  ];
  const [tasks, setTasks] = useState(initial);
  const [title, setTitle] = useState('');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 justify-between">
        <form onSubmit={(e) => { e.preventDefault(); if (!title.trim()) return; setTasks((p) => [...p, { id: Date.now(), title: title.trim(), col: 'Backlog', owner: 'Team' }]); setTitle(''); }} className="flex gap-2 flex-1 max-w-md">
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="New demo task..." className="flex-1 px-3 py-2 rounded-xl bg-[#030712] border border-white/15 text-xs text-white" />
          <button type="submit" className="px-4 py-2 rounded-xl bg-[#005FFF] text-xs font-semibold">Add Task</button>
        </form>
        <button type="button" onClick={() => setTasks(initial)} className="px-3 py-2 rounded-xl border border-white/15 text-xs text-slate-300"><RotateCcw size={12} /></button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {cols.map((c) => (
          <div key={c} className="rounded-2xl bg-[#030712] border border-white/10 p-3 space-y-2">
            <p className="font-mono-tech text-[10px] uppercase tracking-wider text-cyanx">{c}</p>
            {tasks.filter((t) => t.col === c).map((t) => (
              <div key={t.id} className="rounded-xl bg-[#071426] border border-white/10 p-3 space-y-2">
                <p className="text-xs font-semibold text-white">{t.title}</p>
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-slate-400">{t.owner}</span>
                  <button type="button" onClick={() => setTasks((p) => p.map((x) => x.id === t.id ? { ...x, col: cols[(cols.indexOf(x.col) + 1) % cols.length] } : x))} className="text-[#9EE8FF] hover:underline">Move →</button>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function GenericWorkflowDemo({ demo }) {
  const [records, setRecords] = useState([
    { id: 1, title: `Sample Entry A (${demo.category})`, status: 'Active', qty: 14 },
    { id: 2, title: `Sample Entry B (${demo.category})`, status: 'Pending', qty: 3 },
    { id: 3, title: `Sample Entry C (${demo.category})`, status: 'Completed', qty: 28 },
  ]);
  const [input, setInput] = useState('');
  const statuses = ['Active', 'Pending', 'Completed'];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 justify-between">
        <form onSubmit={(e) => { e.preventDefault(); if (!input.trim()) return; setRecords((p) => [{ id: Date.now(), title: input.trim(), status: 'Active', qty: 1 }, ...p]); setInput(''); }} className="flex gap-2 flex-1 max-w-md">
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder={`Add sample ${demo.category.toLowerCase()} record...`} className="flex-1 px-3 py-2 rounded-xl bg-[#030712] border border-white/15 text-xs text-white" />
          <button type="submit" className="px-4 py-2 rounded-xl bg-[#005FFF] text-xs font-semibold">Add</button>
        </form>
        <button type="button" onClick={() => setRecords((p) => p.map((r) => ({ ...r, status: 'Active' })))} className="px-3 py-2 rounded-xl border border-white/15 text-xs text-slate-300">Reset Statuses</button>
      </div>
      <div className="space-y-2">
        {records.map((r) => (
          <div key={r.id} className="rounded-2xl bg-[#030712] border border-white/10 p-3.5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-white">{r.title}</p>
              <p className="text-[11px] font-mono-tech text-slate-400">Units / Hours: {r.qty}</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setRecords((p) => p.map((x) => x.id === r.id ? { ...x, qty: x.qty + 1 } : x))} className="px-2.5 py-1 rounded-lg border border-white/15 text-xs">+1</button>
              <button type="button" onClick={() => setRecords((p) => p.map((x) => x.id === r.id ? { ...x, status: statuses[(statuses.indexOf(x.status) + 1) % statuses.length] } : x))} className="px-3 py-1 rounded-full bg-[#005FFF]/30 border border-[#00E5FF]/40 text-[11px] text-[#9EE8FF]">{r.status}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DemoCentre() {
  const { slug } = useParams();
  const active = DEMO_CENTRE_ITEMS.find((d) => d.slug === slug);

  if (active) {
    return (
      <div className="min-h-screen bg-[#020305] text-ice pt-24 sm:pt-28 pb-20">
        <Helmet>
          <title>{`${active.name} — CertWinX Software Demo Centre`}</title>
          <meta name="description" content={active.summary} />
        </Helmet>
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Link to="/demos" className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyanx mb-2"><ArrowLeft size={13} /> All 12 Software Demos</Link>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-amber-300">Interactive Sample Demo · Isolated Sandbox Data</p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mt-1">{active.name}</h1>
              <p className="text-sm text-slate-300 mt-1">{active.summary}</p>
            </div>
            <div className="flex gap-2">
              <Link to={`/services/${active.serviceSlug}`} className="px-4 py-2 rounded-full border border-white/20 text-xs text-ice hover:bg-white/10">Service Details</Link>
              <Link to="/contact" className="px-5 py-2 rounded-full bg-brand-gradient text-white text-xs font-semibold inline-flex items-center gap-1">Build Custom Version <ArrowUpRight size={13} /></Link>
            </div>
          </div>

          <div className="rounded-3xl bg-[#071426] border border-[#00E5FF]/30 p-5 sm:p-7">
            {active.slug === 'crm' && <CrmDemo />}
            {active.slug === 'billing' && <BillingDemo />}
            {active.slug === 'ecommerce' && <EcommerceDemo />}
            {active.slug === 'restaurant-ordering' && <EcommerceDemo isFood />}
            {active.slug === 'project-management' && <KanbanDemo />}
            {active.slug === 'ai-assistant' && (
              <div className="text-center py-10 space-y-4">
                <Sparkles size={32} className="text-cyanx mx-auto" />
                <h2 className="font-display text-xl font-bold text-white">Launch Live WinX AI Consultant Sandbox</h2>
                <p className="text-xs text-slate-300 max-w-md mx-auto">Test English/Hinglish prompts, recommendation links, and consent-based lead capture with transparent guided fallback.</p>
                <button type="button" onClick={() => window.openWinXAI?.()} className="px-6 py-3 rounded-full bg-brand-gradient text-white text-xs font-semibold">Open WinX AI Drawer</button>
              </div>
            )}
            {!['crm', 'billing', 'ecommerce', 'restaurant-ordering', 'project-management', 'ai-assistant'].includes(active.slug) && (
              <GenericWorkflowDemo demo={active} />
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020305] text-ice pt-24 sm:pt-28 pb-20">
      <Helmet>
        <title>12 Interactive Software Demos — CertWinX</title>
        <meta name="description" content="Try 12 isolated interactive software demonstrations covering CRM, HRMS, ERP, GST Billing, E-commerce, Hospital, School, Inventory, and Kanban." />
      </Helmet>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-3xl space-y-3">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cyanx flex items-center gap-2"><Monitor size={13} /> Working Sample Sandboxes · Zero Production Data</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white">Software Demonstration Centre</h1>
          <p className="text-sm sm:text-base text-slate-300">Interact with real working CRM pipelines, GST billing calculations, e-commerce carts, Kanban boards, and enterprise workflow demos directly in your browser.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DEMO_CENTRE_ITEMS.map((d) => (
            <Link key={d.slug} to={`/demos/${d.slug}`} className="group rounded-3xl bg-[#071426] border border-white/10 hover:border-[#00E5FF]/50 p-5 flex flex-col justify-between transition-all">
              <div className="space-y-2">
                <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase text-cyanx">
                  <span>DEMO {d.num}</span>
                  <span className="text-slate-400">{d.category}</span>
                </div>
                <h2 className="font-display text-base font-bold text-white group-hover:text-cyanx transition-colors">{d.name}</h2>
                <p className="text-xs text-slate-300 leading-relaxed">{d.summary}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-[#9EE8FF]">
                <span>Open Interactive Demo</span><ArrowUpRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
