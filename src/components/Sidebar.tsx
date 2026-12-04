import { NavLink, useNavigate } from 'react-router-dom';
import { Activity, CalendarDays, CheckSquare, Focus, Inbox, LayoutDashboard, Settings, Workflow, Zap, LogOut } from 'lucide-react';
import { useApp } from '../store/AppContext';

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/inbox', label: 'Inbox', icon: Inbox },
  { to: '/calendar', label: 'Calendar', icon: CalendarDays },
  { to: '/automations', label: 'Automations', icon: Workflow },
  { to: '/focus', label: 'Focus Mode', icon: Focus },
  { to: '/tasks', label: 'Tasks', icon: CheckSquare },
  { to: '/activity', label: 'Activity', icon: Activity },
];

export default function Sidebar() {
  const { user, logout } = useApp();
  const navigate = useNavigate();
  return (
    <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-slate-200 bg-white px-4 py-5 dark:border-slate-800 dark:bg-slate-900">
      <NavLink to="/dashboard" className="mb-8 flex items-center gap-2.5 px-2 text-slate-900 dark:text-white">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white"><Zap size={19} /></span>
        <span className="text-lg font-bold tracking-tight">AutoFlow</span>
      </NavLink>
      <nav className="flex-1 space-y-1" aria-label="Main navigation">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${isActive ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`}>
            <Icon size={18} />{label}
          </NavLink>
        ))}
      </nav>
      <NavLink to="/settings" className={({ isActive }) => `mb-3 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${isActive ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`}>
        <Settings size={18} />Settings
      </NavLink>
      <div className="flex items-center gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
        <span className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold text-white" style={{ backgroundColor: user?.avatarColor || '#6366f1' }}>{user?.name?.charAt(0).toUpperCase() || 'A'}</span>
        <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium text-slate-800 dark:text-slate-100">{user?.name}</p><p className="truncate text-xs text-slate-500">{user?.role}</p></div>
        <button type="button" aria-label="Sign out" title="Sign out" className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800" onClick={() => { logout(); navigate('/'); }}><LogOut size={16} /></button>
      </div>
    </aside>
  );
}
