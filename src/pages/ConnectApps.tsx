import { ArrowRight, CalendarDays, Check, Mail, MessageCircle } from 'lucide-react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useApp } from '../store/AppContext';

const icons = { gmail: Mail, calendar: CalendarDays, telegram: MessageCircle, whatsapp: MessageCircle };

export default function ConnectApps() {
  const { user, connections, toggleConnection } = useApp();
  const navigate = useNavigate();
  if (!user?.loggedIn) return <Navigate to="/" replace />;
  return <main className="min-h-screen bg-slate-50 px-5 py-12 dark:bg-slate-950">
    <div className="mx-auto max-w-2xl">
      <p className="text-sm font-semibold text-brand-600">YOUR WORKSPACE</p>
      <h1 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">Connect your apps</h1>
      <p className="mt-2 text-slate-500">These demo connections only update this workspace. No account access is requested.</p>
      <div className="mt-7 space-y-3">
        {connections.map((connection) => {
          const Icon = icons[connection.id];
          return <div key={connection.id} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"><Icon size={20} /></span>
            <div className="min-w-0 flex-1"><p className="font-semibold text-slate-900 dark:text-white">{connection.name}</p><p className="text-sm text-slate-500">{connection.description}</p></div>
            <button type="button" onClick={() => toggleConnection(connection.id)} className={`rounded-lg px-3 py-2 text-sm font-medium ${connection.connected ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300' : 'bg-brand-600 text-white hover:bg-brand-700'}`}>{connection.connected ? <span className="flex items-center gap-1"><Check size={15} />Connected</span> : 'Connect'}</button>
          </div>;
        })}
      </div>
      <button type="button" onClick={() => navigate('/dashboard')} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-3 font-medium text-white hover:bg-brand-700">Continue to dashboard<ArrowRight size={17} /></button>
    </div>
  </main>;
}
