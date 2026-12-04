import { BriefcaseBusiness, GraduationCap, ArrowRight } from 'lucide-react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useApp } from '../store/AppContext';

export default function RoleSelect() {
  const { user, setRole } = useApp();
  const navigate = useNavigate();
  if (!user?.loggedIn) return <Navigate to="/" replace />;
  const options = [
    { role: 'student' as const, title: 'Student', detail: 'Keep classes, assignments, and campus life in sync.', icon: GraduationCap },
    { role: 'professional' as const, title: 'Professional', detail: 'Organize your workday, meetings, and follow-ups.', icon: BriefcaseBusiness },
  ];
  return <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6 dark:bg-slate-950">
    <div className="w-full max-w-2xl">
      <p className="text-center text-sm font-semibold text-brand-600">WELCOME TO AUTOFLOW</p>
      <h1 className="mt-3 text-center text-3xl font-bold text-slate-900 dark:text-white">Choose your role</h1>
      <p className="mt-2 text-center text-slate-500">We’ll shape your workspace around your day.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {options.map(({ role, title, detail, icon: Icon }) => <button key={role} type="button" onClick={() => { setRole(role); navigate('/connect'); }} className="group rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-card transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lg dark:border-slate-700 dark:bg-slate-900">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300"><Icon size={24} /></span>
          <span className="mt-5 flex items-center justify-between text-lg font-semibold text-slate-900 dark:text-white">{title}<ArrowRight size={18} className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-brand-600" /></span>
          <span className="mt-2 block text-sm leading-6 text-slate-500">{detail}</span>
        </button>)}
      </div>
      <button type="button" onClick={() => navigate('/dashboard')} className="mx-auto mt-6 block text-sm text-slate-500 hover:text-brand-600">Skip setup</button>
    </div>
  </main>;
}
