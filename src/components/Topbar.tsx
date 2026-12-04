import { Bell, Moon, Sun } from 'lucide-react';
import { useApp } from '../store/AppContext';

export default function Topbar({ title }: { title: string }) {
  const { theme, toggleTheme, user } = useApp();
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur md:px-7 dark:border-slate-800 dark:bg-slate-900/90">
      <div><h1 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h1><p className="hidden text-xs text-slate-500 sm:block">A little more room to focus, {user?.name?.split(' ')[0] || 'there'}.</p></div>
      <div className="flex items-center gap-2">
        <span className="hidden rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 sm:inline-flex dark:bg-emerald-500/10 dark:text-emerald-300"><span className="mr-1.5 mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500" />Demo workspace</span>
        <button type="button" aria-label="Notifications" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"><Bell size={18} /></button>
        <button type="button" aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`} onClick={toggleTheme} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">{theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}</button>
      </div>
    </header>
  );
}
