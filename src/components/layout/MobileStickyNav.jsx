import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, MessageCircle, Calculator, ArrowUpRight } from 'lucide-react';
import { SITE, getWhatsAppLink } from '../../lib/constants';

export default function MobileStickyNav({ hidden = false }) {
  const { pathname } = useLocation();
  if (hidden || pathname.startsWith('/admin') || pathname.startsWith('/client')) return null;

  return (
    <aside
      className="fixed bottom-0 left-0 right-0 z-[450] lg:hidden bg-[#030712]/95 backdrop-blur-xl border-t border-white/15 pb-[env(safe-area-inset-bottom)]"
      aria-label="Mobile quick actions"
    >
      <div className="grid grid-cols-4 divide-x divide-white/10">
        <a
          href={`tel:${SITE.phone.replace(/\s+/g, '')}`}
          className="flex flex-col items-center justify-center gap-1 py-2.5 text-silver hover:text-ice"
        >
          <Phone size={15} className="text-cyanx" />
          <span className="text-[9.5px] font-medium uppercase tracking-wider">Call</span>
        </a>
        <a
          href={getWhatsAppLink('Mobile Quick Bar')}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 py-2.5 text-emerald-400"
        >
          <MessageCircle size={15} />
          <span className="text-[9.5px] font-medium uppercase tracking-wider">WhatsApp</span>
        </a>
        <Link
          to="/cost-calculator"
          className="flex flex-col items-center justify-center gap-1 py-2.5 text-silver hover:text-ice"
        >
          <Calculator size={15} className="text-cyanx" />
          <span className="text-[9.5px] font-medium uppercase tracking-wider">Estimate</span>
        </Link>
        <Link
          to="/contact"
          className="flex flex-col items-center justify-center gap-1 py-2.5 bg-[#008CFF]/15 text-cyanx"
        >
          <ArrowUpRight size={15} />
          <span className="text-[9.5px] font-semibold uppercase tracking-wider">Build</span>
        </Link>
      </div>
    </aside>
  );
}
