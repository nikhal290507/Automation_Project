import { Check, Info, X, XCircle } from 'lucide-react';
import { useApp } from '../store/AppContext';

export default function Toaster() {
  const { toasts, dismissToast } = useApp();
  if (!toasts.length) return null;
  return <div aria-live="polite" className="fixed right-4 top-20 z-50 flex w-[min(24rem,calc(100vw-2rem))] flex-col gap-2">
    {toasts.map((toast) => <div key={toast.id} role="status" className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 text-sm shadow-lg dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
      {toast.kind === 'error' ? <XCircle className="text-rose-500" size={18} /> : toast.kind === 'info' ? <Info className="text-sky-500" size={18} /> : <Check className="text-emerald-500" size={18} />}
      <span className="flex-1">{toast.message}</span><button type="button" aria-label="Dismiss notification" onClick={() => dismissToast(toast.id)}><X size={16} /></button>
    </div>)}
  </div>;
}
