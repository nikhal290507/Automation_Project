import { useMemo, useState, type FormEvent } from 'react';
import { Check, Plus, Trash2, X } from 'lucide-react';
import { Badge, Card, EmptyState } from '../components/Common';
import { useApp } from '../store/AppContext';

type Filter = 'active' | 'completed';

export default function Tasks() {
  const { tasks, addTask, toggleTask, deleteTask } = useApp();
  const [filter, setFilter] = useState<Filter>('active');
  const [formOpen, setFormOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');
  const [dueDate, setDueDate] = useState('');
  const visibleTasks = useMemo(() => tasks.filter((task) => filter === 'active' ? !task.completed : task.completed).sort((a, b) => Number(a.completed) - Number(b.completed)), [tasks, filter]);

  function submitTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    addTask({ title: cleanTitle, priority, dueDate: dueDate || undefined, completed: false });
    setTitle(''); setPriority('Medium'); setDueDate(''); setFormOpen(false);
  }

  return <div className="space-y-5">
    <div className="flex flex-wrap items-end justify-between gap-3"><div><h2 className="text-2xl font-bold text-slate-900 dark:text-white">Tasks</h2><p className="mt-1 text-sm text-slate-500">Keep the next small step in sight.</p></div><button type="button" onClick={() => setFormOpen((open) => !open)} className="flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-700"><Plus size={17} />Add task</button></div>
    {formOpen && <Card className="p-5"><form onSubmit={submitTask} className="space-y-4"><div className="flex items-center justify-between"><h3 className="font-semibold text-slate-900 dark:text-white">New task</h3><button type="button" aria-label="Close task form" onClick={() => setFormOpen(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700"><X size={18} /></button></div><label className="block text-sm font-medium text-slate-700 dark:text-slate-200">Task name<input autoFocus required value={title} onChange={(event) => setTitle(event.target.value)} placeholder="What needs to be done?" className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white" /></label><div className="grid gap-3 sm:grid-cols-2"><label className="text-sm font-medium text-slate-700 dark:text-slate-200">Priority<select value={priority} onChange={(event) => setPriority(event.target.value as typeof priority)} className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"><option>Low</option><option>Medium</option><option>High</option></select></label><label className="text-sm font-medium text-slate-700 dark:text-slate-200">Due date<input type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white" /></label></div><div className="flex justify-end"><button type="submit" className="rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-700">Add task</button></div></form></Card>}
    <div className="flex gap-2 border-b border-slate-200 dark:border-slate-800">{(['active', 'completed'] as const).map((item) => <button key={item} type="button" onClick={() => setFilter(item)} className={`border-b-2 px-3 py-2 text-sm font-medium capitalize ${filter === item ? 'border-brand-600 text-brand-700 dark:text-brand-300' : 'border-transparent text-slate-500'}`}>{item}<span aria-hidden="true" className="ml-2 text-xs text-slate-400">{tasks.filter((task) => item === 'active' ? !task.completed : task.completed).length}</span></button>)}</div>
    <Card>{visibleTasks.length ? <div className="divide-y divide-slate-100 dark:divide-slate-700">{visibleTasks.map((task) => <div key={task.id} className="flex items-center gap-3 p-4"><button type="button" onClick={() => toggleTask(task.id)} aria-label={task.completed ? `Reopen ${task.title}` : `Complete ${task.title}`} className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${task.completed ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-300 text-transparent hover:border-brand-500 dark:border-slate-600'}`}><Check size={14} /></button><div className="min-w-0 flex-1"><p className={`text-sm font-medium text-slate-800 dark:text-slate-100 ${task.completed ? 'line-through text-slate-400' : ''}`}>{task.title}</p><p className="mt-1 text-xs text-slate-400">{task.dueDate ? `Due ${new Date(`${task.dueDate}T12:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}` : 'No due date'}</p></div><Badge tone={task.priority === 'High' ? 'red' : task.priority === 'Medium' ? 'amber' : 'slate'}>{task.priority}</Badge><button type="button" aria-label={`Delete ${task.title}`} onClick={() => deleteTask(task.id)} className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/10"><Trash2 size={16} /></button></div>)}</div> : <EmptyState title={filter === 'active' ? 'All clear for now' : 'No completed tasks yet'} description={filter === 'active' ? 'Add a task to keep track of what’s next.' : 'Tasks you finish will show up here.'} />}</Card>
  </div>;
}
