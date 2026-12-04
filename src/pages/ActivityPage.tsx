import { useMemo, useState } from 'react';
import { Activity, CalendarDays, CheckSquare, Clock3, Link2, Trash2, Workflow } from 'lucide-react';
import { Badge, Card, EmptyState } from '../components/Common';
import { useApp } from '../store/AppContext';

const icons = { system: Activity, connection: Link2, automation: Workflow, calendar: CalendarDays, task: CheckSquare, focus: Clock3 };
const tones = { system: 'slate', connection: 'blue', automation: 'purple', calendar: 'amber', task: 'green', focus: 'brand' } as const;

export default function ActivityPage() {
  const { activity, clearActivity } = useApp();
  const [type, setType] = useState('all');
  const visible = useMemo(() => activity.filter((item) => type === 'all' || item.type === type), [activity, type]);
  return <div className="space-y-5"><div className="flex flex-wrap items-end justify-between gap-3"><div><h2 className="text-2xl font-bold text-slate-900 dark:text-white">Activity</h2><p className="mt-1 text-sm text-slate-500">A record of what’s happened in your workspace.</p></div><button type="button" onClick={clearActivity} disabled={!activity.length} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"><Trash2 size={15} />Clear activity</button></div>
    <Card className="overflow-hidden"><div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4 dark:border-slate-700"><p className="text-sm font-medium text-slate-700 dark:text-slate-200">Recent events</p><label className="text-xs text-slate-500">Filter <select aria-label="Filter activity" value={type} onChange={(event) => setType(event.target.value)} className="ml-2 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"><option value="all">All activity</option><option value="automation">Automations</option><option value="calendar">Calendar</option><option value="task">Tasks</option><option value="focus">Focus</option><option value="connection">Connections</option><option value="system">System</option></select></label></div>{visible.length ? <div className="divide-y divide-slate-100 dark:divide-slate-700">{visible.map((item) => { const Icon = icons[item.type]; return <div key={item.id} className="flex items-start gap-3 p-4"><span className="rounded-lg bg-slate-50 p-2 text-slate-500 dark:bg-slate-800"><Icon size={17} /></span><div className="min-w-0 flex-1"><p className="text-sm text-slate-800 dark:text-slate-100">{item.message}</p><p className="mt-1 text-xs text-slate-400">{new Date(item.timestamp).toLocaleString()}</p></div><Badge tone={tones[item.type]}>{item.type}</Badge></div>; })}</div> : <EmptyState title="No activity to show" description="Actions you take will appear here." />}</Card>
  </div>;
}
