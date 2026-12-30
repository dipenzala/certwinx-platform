import React, { useEffect, useState } from 'react';
import { List, X } from 'lucide-react';

export const CHAPTER_DEFS = [
  { id: 'chapter-01', num: '01', name: 'The Awakening', range: '01–08' },
  { id: 'chapter-02', num: '02', name: 'Engineering', range: '09–18' },
  { id: 'chapter-03', num: '03', name: 'Intelligence', range: '19–26' },
  { id: 'chapter-04', num: '04', name: 'Creative Technology', range: '27–34' },
  { id: 'chapter-05', num: '05', name: 'Business', range: '35–50' },
];

export default function ChapterNav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('chapter-01');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 260);
      let current = 'chapter-01';
      for (const ch of CHAPTER_DEFS) {
        const el = document.getElementById(ch.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.42) current = ch.id;
        }
      }
      setActive(current);
      try {
        window.sessionStorage.setItem('cwx_last_chapter', current);
      } catch {}
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible && !open) return null;

  const currentDef = CHAPTER_DEFS.find((c) => c.id === active) || CHAPTER_DEFS[0];

  return (
    <div className="fixed bottom-20 left-3 lg:bottom-6 lg:left-6 z-[460]">
      {open && (
        <div
          className="mb-2.5 w-64 rounded-2xl border border-[#00E5FF]/35 backdrop-blur-2xl p-3 space-y-1 shadow-2xl"
          style={{ backgroundColor: 'rgba(4, 11, 24, 0.95)' }}
        >
          <div className="flex items-center justify-between px-2 pb-1.5 border-b border-white/10">
            <span className="font-mono-tech text-[9.5px] uppercase tracking-widest text-cyanx">50-Section Index</span>
            <button type="button" onClick={() => setOpen(false)} className="text-slate-400 hover:text-white" aria-label="Close chapters">
              <X size={13} />
            </button>
          </div>
          {CHAPTER_DEFS.map((ch) => (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              onClick={() => setOpen(false)}
              className={`flex items-center justify-between px-2.5 py-2 rounded-xl text-xs transition-colors ${
                active === ch.id ? 'bg-[#005FFF] text-white font-semibold' : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              <span>{ch.num} · {ch.name}</span>
              <span className="font-mono-tech text-[10px] opacity-80">{ch.range}</span>
            </a>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 h-10 px-3.5 rounded-full border border-[#00E5FF]/35 text-xs text-white backdrop-blur-xl shadow-lg hover:border-[#00E5FF]"
        style={{ backgroundColor: 'rgba(4, 11, 24, 0.92)' }}
        aria-label="Open chapter navigation"
      >
        <List size={13} className="text-cyanx" />
        <span className="font-mono-tech text-[10px] uppercase tracking-wider">
          CH {currentDef.num} · {currentDef.range}
        </span>
      </button>
    </div>
  );
}
