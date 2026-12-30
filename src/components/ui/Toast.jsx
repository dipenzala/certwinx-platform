import React from 'react';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';
import { useProjectCart } from '../../context/ProjectCartContext';

export default function ToastContainer() {
  const { toast, dismissToast } = useProjectCart();
  if (!toast) return null;

  const styles = {
    success: 'border-emerald-400/35 bg-[#071426]/95 text-ice',
    warning: 'border-amber-400/35 bg-[#071426]/95 text-ice',
    error: 'border-rose-400/35 bg-[#071426]/95 text-ice',
    info: 'border-[#008CFF]/35 bg-[#071426]/95 text-ice',
  };

  const Icon =
    toast.tone === 'success'
      ? CheckCircle2
      : toast.tone === 'warning' || toast.tone === 'error'
        ? AlertTriangle
        : Info;

  return (
    <div
      className="fixed top-20 right-4 z-[9500] max-w-sm animate-in fade-in slide-in-from-right-4 duration-200"
      role="status"
      aria-live="polite"
    >
      <div
        className={`flex items-center gap-3 px-4 py-3 rounded-2xl border backdrop-blur-xl shadow-glow ${styles[toast.tone] || styles.info}`}
      >
        <Icon size={17} className="text-cyanx shrink-0" />
        <p className="text-xs sm:text-sm font-medium text-ice leading-snug">{toast.message}</p>
        <button
          onClick={dismissToast}
          aria-label="Dismiss notification"
          className="p-1 text-slatex hover:text-ice transition-colors"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}
