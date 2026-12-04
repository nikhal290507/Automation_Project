import { NavLink } from 'react-router-dom';
import { CalendarDays, CheckSquare, Inbox, LayoutDashboard, Workflow } from 'lucide-react';

const links = [
  { to: '/dashboard', label: 'Home', icon: LayoutDashboard },
  { to: '/inbox', label: 'Inbox', icon: Inbox },
  { to: '/calendar', label: 'Calendar', icon: CalendarDays },
  { to: '/automations', label: 'Rules', icon: Workflow },
  { to: '/tasks', label: 'Tasks', icon: CheckSquare },
];

export default function MobileNav() {
  return <nav aria-label="Mobile navigation" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-slate-200 bg-white px-1 pb-[env(safe-area-inset-bottom)] md:hidden dark:border-slate-800 dark:bg-slate-900">
    {links.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} className={({ isActive }) => `flex flex-col items-center gap-1 py-2 text-[10px] font-medium ${isActive ? 'text-brand-600 dark:text-brand-300' : 'text-slate-500'}`}><Icon size={18} />{label}</NavLink>)}
  </nav>;
}
