import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, X, Send, MessageCircle, ArrowUpRight, Loader2, ShieldCheck } from 'lucide-react';
import { getWhatsAppLink } from '../../lib/constants';
import { useExperience } from '../../experience/core/ExperienceContext';

const QUICK_PROMPTS = [
  'I own a restaurant and want more online orders',
  'Website + AI chatbot cost kitna hoga?',
  'Need a CRM software for my sales team',
  'Android & iOS mobile app estimate',
];

export default function FloatingAssistant() {
  const { setWinxState, sound } = useExperience();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState('guided'); // 'live_ai' | 'guided'
  const [showLeadCapture, setShowLeadCapture] = useState(false);
  const [leadForm, setLeadForm] = useState({ name: '', phone: '', consent: false });
  const [leadStatus, setLeadStatus] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        'Hi, I am WinX AI — your CertWinX solutions guide. Tell me about your business or project goal (English or Hinglish) and I will recommend the right services and starting package proposals.',
      recommendedLinks: [
        { label: 'Calculate Cost', to: '/cost-calculator' },
        { label: 'Explore Packages', to: '/packages' },
      ],
    },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // Sync WINX 3D character pose with WinX AI drawer & thinking state
  useEffect(() => {
    if (!open) {
      setWinxState('idle');
    } else if (loading) {
      setWinxState('thinking');
    } else {
      setWinxState('listening');
    }
  }, [open, loading, setWinxState]);

  // Allow global triggers to open WinX AI
  useEffect(() => {
    window.openWinXAI = () => setOpen(true);
    return () => {
      delete window.openWinXAI;
    };
  }, []);

  const sendMessage = async (textToSend) => {
    const text = String(textToSend ?? input).trim();
    if (!text || loading) return;
    setInput('');
    const nextHistory = [...messages, { role: 'user', content: text }];
    setMessages(nextHistory);
    setLoading(true);

    try {
      const res = await fetch('/api/winx-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: nextHistory.slice(-8).map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      setMode(data.mode || 'guided');
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            data.reply ||
            'I can guide you through Websites, Mobile Apps, Custom Software, AI Automation, and Digital Marketing.',
          recommendedLinks: data.recommendedLinks || [],
          note: data.providerError || null,
        },
      ]);
    } catch {
      setMode('guided');
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            'Guided service finder active: explore our Packages, open the Smart Cost Calculator, or chat with our team directly on WhatsApp.',
          recommendedLinks: [
            { label: 'Cost Calculator', to: '/cost-calculator' },
            { label: 'Packages', to: '/packages' },
          ],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveLead = async (e) => {
    e.preventDefault();
    if (!leadForm.consent) {
      setLeadStatus('Please confirm consent before sharing your contact details.');
      return;
    }
    if (!leadForm.name.trim() || !leadForm.phone.trim()) {
      setLeadStatus('Name and phone number are required.');
      return;
    }
    setLeadStatus('Sending email...');
    const summary = messages
      .filter((m) => m.role === 'user')
      .map((m) => m.content)
      .join(' | ');
    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: leadForm.name,
          phone: leadForm.phone,
          service: 'WinX AI Consultation Request',
          message: summary || 'Requested callback from WinX AI assistant.',
          source: 'winx-ai',
        }),
      });
      const res = await r.json().catch(() => ({}));
      if (r.ok && res.success && res.emailSent) {
        setLeadStatus(`Email sent! Ref: ${res.referenceNo}`);
        setShowLeadCapture(false);
      } else {
        setLeadStatus(res.error || 'Email service unavailable — please use WhatsApp below.');
      }
    } catch {
      setLeadStatus('Could not reach email server — please use WhatsApp below.');
    }
  };

  return (
    <div className="fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-[480] flex flex-col items-end">
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="WinX AI Consultant"
          className="mb-3 w-[calc(100vw-32px)] sm:w-[400px] max-h-[76vh] rounded-3xl bg-[#071426]/95 backdrop-blur-2xl border border-[#00E5FF]/30 shadow-glow-lg flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="px-4 py-3.5 bg-[#030712]/90 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-brand-gradient flex items-center justify-center shadow-glow-cyan">
                <Sparkles size={16} className="text-white" />
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-ice leading-none">WinX AI</h3>
                <p className="font-mono-tech text-[9.5px] uppercase tracking-wider text-cyanx mt-1">
                  {mode === 'live_ai' ? 'Live AI Consultant' : 'Guided Service Finder'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WinX AI"
              className="p-1.5 rounded-full text-slatex hover:text-ice hover:bg-white/10"
            >
              <X size={16} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-[#008CFF] text-white'
                      : 'bg-white/[0.06] border border-white/10 text-ice'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{m.content}</p>
                  {m.note && <p className="mt-1.5 text-[10px] text-amber-300">{m.note}</p>}
                  {m.recommendedLinks?.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {m.recommendedLinks.map((lnk) => (
                        <Link
                          key={lnk.to}
                          to={lnk.to}
                          onClick={() => setOpen(false)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 hover:bg-[#008CFF] text-[10px] font-medium text-cyanx-soft hover:text-white transition-colors"
                        >
                          <span>{lnk.label}</span>
                          <ArrowUpRight size={10} />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-xs text-slatex">
                <Loader2 size={14} className="animate-spin text-cyanx" /> Thinking...
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Quick prompts */}
          {messages.length <= 2 && (
            <div className="px-4 pb-2 flex gap-1.5 overflow-x-auto no-scrollbar">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="shrink-0 px-2.5 py-1 rounded-full border border-white/10 bg-white/5 hover:border-cyanx/40 text-[10px] text-silver whitespace-nowrap"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Optional Consent-Gated Lead Capture */}
          {showLeadCapture && (
            <form onSubmit={handleSaveLead} className="p-3 border-t border-white/10 bg-[#030712]/80 space-y-2">
              <p className="text-[10px] font-mono-tech uppercase text-cyanx flex items-center gap-1">
                <ShieldCheck size={12} /> Consent-based callback request
              </p>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Your name"
                  value={leadForm.name}
                  onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                  className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/15 text-xs text-ice"
                />
                <input
                  type="tel"
                  placeholder="Phone number"
                  value={leadForm.phone}
                  onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                  className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/15 text-xs text-ice"
                />
              </div>
              <label className="flex items-start gap-2 text-[10px] text-slatex cursor-pointer">
                <input
                  type="checkbox"
                  checked={leadForm.consent}
                  onChange={(e) => setLeadForm({ ...leadForm, consent: e.target.checked })}
                  className="mt-0.5"
                />
                <span>I consent to CertWinX storing my details to contact me about this project.</span>
              </label>
              <div className="flex items-center gap-2">
                <button type="submit" className="px-3 py-1.5 rounded-full bg-[#008CFF] text-white text-[11px] font-semibold">
                  Confirm & Send
                </button>
                <button type="button" onClick={() => setShowLeadCapture(false)} className="text-[11px] text-slatex">
                  Cancel
                </button>
              </div>
            </form>
          )}

          {leadStatus && (
            <p className="px-4 py-1.5 text-[10px] text-cyanx bg-[#030712]/60 border-t border-white/5">
              {leadStatus}
            </p>
          )}

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-3 border-t border-white/10 bg-[#030712]/90 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask in English or Hinglish..."
              className="flex-1 bg-white/5 border border-white/15 rounded-full px-3.5 py-2 text-xs text-ice placeholder:text-slatex focus:outline-none focus:border-cyanx"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="p-2 rounded-full bg-brand-gradient text-white disabled:opacity-40"
            >
              <Send size={14} />
            </button>
          </form>

          {/* Footer actions */}
          <div className="px-4 py-2 border-t border-white/10 bg-[#030712] flex items-center justify-between text-[10px]">
            <button
              type="button"
              onClick={() => setShowLeadCapture((v) => !v)}
              className="text-cyanx-soft hover:text-cyanx font-medium"
            >
              Request Callback
            </button>
            <a
              href={getWhatsAppLink('WinX AI Handoff')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-emerald-400 hover:underline font-medium"
            >
              <MessageCircle size={11} /> Transfer to WhatsApp
            </a>
          </div>
        </div>
      )}

      {/* Miniature Floating Intelligence Core Launcher */}
      <button
        type="button"
        onClick={() => {
          setOpen((v) => {
            const next = !v;
            sound?.playConfirm?.();
            return next;
          });
        }}
        aria-label="Open WinX AI consultant"
        className="group inline-flex items-center gap-2.5 h-12 px-3.5 lg:px-4 rounded-full bg-[#071426]/95 border border-[#00E5FF]/40 text-ice shadow-glow-cyan hover:scale-[1.03] transition-transform"
      >
        <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-brand-gradient">
          <Sparkles size={13} className="text-white" />
        </span>
        <span className="hidden lg:inline font-display text-xs font-semibold tracking-wide">
          {open ? 'Close WinX AI' : 'WinX AI'}
        </span>
      </button>
    </div>
  );
}
