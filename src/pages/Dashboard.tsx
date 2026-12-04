import { ArrowRight, CalendarDays, CheckCircle2, Inbox, Sparkles, Workflow } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, Card, EmptyState } from '../components/Common';
import { useApp } from '../store/AppContext';

const dateLabel = (date: string) => new Date(`${date}T12:00:00`).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });

export default function Dashboard() {
  const { user, emails, events, automations, tasks, runAutomations, pushToast } = useApp();
  const activeEmails = emails.filter((email) => !email.archived && !email.spam);
  const nextEvents = [...events].filter((event) => event.date >= new Date().toISOString().slice(0, 10)).sort((a, b) => `${a.date}T${a.startTime}`.localeCompare(`${b.date}T${b.startTime}`)).slice(0, 3);
  const activeTasks = tasks.filter((task) => !task.completed).slice(0, 4);
  const statCards = [
    { label: 'Inbox to review', value: activeEmails.filter((email) => !email.read).length, icon: Inbox, tint: 'bg-sky-50 text-sky-600' },
    { label: 'Active automations', value: automations.filter((item) => item.enabled).length, icon: Workflow, tint: 'bg-violet-50 text-violet-600' },
    { label: 'Upcoming events', value: nextEvents.length, icon: CalendarDays, tint: 'bg-amber-50 text-amber-600' },
    { label: 'Open tasks', value: tasks.filter((task) => !task.completed).length, icon: CheckCircle2, tint: 'bg-emerald-50 text-emerald-600' },
  ];
  return <div className="space-y-6">
    <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand-700 to-indigo-500 p-6 text-white md:p-8">
      <div className="relative z-10 max-w-2xl"><p className="flex items-center gap-2 text-sm text-indigo-100"><Sparkles size={16} /> YOUR DAY, AT A GLANCE</p><h2 className="mt-3 text-2xl font-bold md:text-3xl">Good to see you, {user?.name?.split(' ')[0]}.</h2><p className="mt-2 text-sm leading-6 text-indigo-100">Your inbox, schedule, and next steps are all in one place. Take a breath and start where it matters.</p>
      <button type="button" onClick={() => { const count = runAutomations(); pushToast(`Applied ${count} automation action${count === 1 ? '' : 's'}.`, 'info'); }} className="mt-5 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-brand-700 hover:bg-indigo-50">Run automations</button></div>
      <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
    </section>
    <section><h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Productivity overview</h3><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{statCards.map(({ label, value, icon: Icon, tint }) => <Card key={label} className="p-4"><div className="flex items-center justify-between"><span className="text-sm text-slate-500">{label}</span><span className={`rounded-lg p-2 ${tint}`}><Icon size={18} /></span></div><p className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">{value}</p></Card>)}</div></section>
    <section className="grid gap-5 xl:grid-cols-2">
      <Card className="p-5"><div className="mb-4 flex items-center justify-between"><div><h3 className="font-semibold text-slate-900 dark:text-white">Recent inbox</h3><p className="mt-1 text-sm text-slate-500">Messages waiting for you</p></div><Link to="/inbox" className="flex items-center gap-1 text-sm font-medium text-brand-600">Open inbox<ArrowRight size={15} /></Link></div>
        {activeEmails.slice(0, 4).map((email) => <div key={email.id} className="flex items-start gap-3 border-t border-slate-100 py-3 dark:border-slate-700"><span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${email.read ? 'bg-slate-200' : 'bg-brand-500'}`} /><div className="min-w-0 flex-1"><div className="flex justify-between gap-2"><p className="truncate text-sm font-medium text-slate-800 dark:text-slate-100">{email.sender}</p><Badge tone="purple">{email.category}</Badge></div><p className="mt-0.5 truncate text-sm text-slate-600 dark:text-slate-300">{email.subject}</p><p className="truncate text-xs text-slate-400">{email.preview}</p></div></div>)}
        {!activeEmails.length && <EmptyState title="Your inbox is clear" description="New messages will show up here." />}
      </Card>
      <Card className="p-5"><div className="mb-4 flex items-center justify-between"><div><h3 className="font-semibold text-slate-900 dark:text-white">Coming up</h3><p className="mt-1 text-sm text-slate-500">Your next few calendar events</p></div><Link to="/calendar" className="flex items-center gap-1 text-sm font-medium text-brand-600">Calendar<ArrowRight size={15} /></Link></div>
        {nextEvents.map((event) => <div key={event.id} className="flex items-center gap-3 border-t border-slate-100 py-3 dark:border-slate-700"><div className="w-16 shrink-0 rounded-lg bg-brand-50 px-2 py-2 text-center dark:bg-brand-500/10"><p className="text-[10px] font-semibold uppercase text-brand-600">{dateLabel(event.date).split(',')[0]}</p><p className="text-xs font-medium text-brand-700 dark:text-brand-300">{dateLabel(event.date).split(', ')[1]}</p></div><div className="min-w-0 flex-1"><p className="truncate text-sm font-medium text-slate-800 dark:text-slate-100">{event.title}</p><p className="text-xs text-slate-500">{event.startTime}–{event.endTime} · {event.category}</p></div></div>)}
        {!nextEvents.length && <EmptyState title="Nothing scheduled" description="Add an event when you’re ready." />}
      </Card>
    </section>
    <Card className="p-5"><div className="mb-3 flex items-center justify-between"><div><h3 className="font-semibold text-slate-900 dark:text-white">Next steps</h3><p className="mt-1 text-sm text-slate-500">A few tasks to keep you moving</p></div><Link to="/tasks" className="text-sm font-medium text-brand-600">See all</Link></div>{activeTasks.length ? <div className="grid gap-2 md:grid-cols-2">{activeTasks.map((task) => <div key={task.id} className="flex items-center gap-3 rounded-lg bg-slate-50 px-3 py-2.5 dark:bg-slate-900"><CheckCircle2 className="text-slate-300" size={18} /><span className="flex-1 text-sm text-slate-700 dark:text-slate-200">{task.title}</span><Badge tone={task.priority === 'High' ? 'red' : task.priority === 'Medium' ? 'amber' : 'slate'}>{task.priority}</Badge></div>)}</div> : <EmptyState title="You’re all caught up" description="Add a task to keep track of what’s next." />}</Card>
  </div>;
}
