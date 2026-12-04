import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Clock3, Play, Square, Trash2 } from 'lucide-react';
import { Badge, Card, EmptyState } from '../components/Common';
import { useApp } from '../store/AppContext';

function remainingSeconds(createdAt: string, minutes: number) {
  return Math.max(0, Math.ceil((new Date(createdAt).getTime() + minutes * 60000 - Date.now()) / 1000));
}

export default function Focus() {
  const { focusSessions, startFocusSession, endFocusSession, deleteFocusSession, pushToast } = useApp();
  const active = focusSessions.find((session) => session.active);
  const [title, setTitle] = useState('Deep work');
  const [duration, setDuration] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(() => active ? remainingSeconds(active.createdAt, active.durationMinutes) : 0);
  const [customTitle, setCustomTitle] = useState('');
  const [customDuration, setCustomDuration] = useState('25');

  useEffect(() => {
    if (!active) { setSecondsLeft(0); return; }
    const tick = () => setSecondsLeft(remainingSeconds(active.createdAt, active.durationMinutes));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [active?.id, active?.createdAt, active?.durationMinutes]);

  useEffect(() => {
    if (active && secondsLeft === 0 && remainingSeconds(active.createdAt, active.durationMinutes) === 0) {
      endFocusSession(active.id);
      pushToast('Focus session complete. Nice work!', 'success');
    }
  }, [active, secondsLeft, endFocusSession, pushToast]);

  function start(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (active) return;
    const cleanTitle = customTitle.trim() || title;
    const minutes = Math.max(1, Math.min(180, Number(customDuration) || duration));
    startFocusSession({ title: cleanTitle, durationMinutes: minutes });
    setCustomTitle('');
  }
  const formatted = useMemo(() => `${String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:${String(secondsLeft % 60).padStart(2, '0')}`, [secondsLeft]);
  const progress = active ? Math.min(100, Math.max(0, 100 - secondsLeft / (active.durationMinutes * 60) * 100)) : 0;

  return <div className="space-y-5"><div><h2 className="text-2xl font-bold text-slate-900 dark:text-white">Focus Mode</h2><p className="mt-1 text-sm text-slate-500">Give one thing your full attention.</p></div><Card className="mx-auto max-w-2xl p-6 text-center md:p-10"><div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300"><Clock3 size={25} /></div>{active ? <><p className="mt-5 text-sm font-medium text-slate-500">IN FOCUS</p><h3 className="mt-1 text-xl font-semibold text-slate-900 dark:text-white">{active.title}</h3><p className="mt-5 font-mono text-6xl font-semibold tracking-tight text-brand-700 dark:text-brand-300">{formatted}</p><div className="mx-auto mt-5 h-2 max-w-sm overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700"><div className="h-full rounded-full bg-brand-500 transition-[width]" style={{ width: `${progress}%` }} /></div><button type="button" onClick={() => endFocusSession(active.id)} className="mt-7 inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"><Square size={15} />End session</button></> : <><p className="mt-5 text-sm font-medium text-slate-500">READY WHEN YOU ARE</p><h3 className="mt-1 text-xl font-semibold text-slate-900 dark:text-white">What would you like to focus on?</h3><form onSubmit={start} className="mx-auto mt-6 grid max-w-lg gap-3 text-left sm:grid-cols-[1fr_150px]"><label className="text-sm font-medium text-slate-600 dark:text-slate-300">Session title<input value={customTitle} onChange={(event) => setCustomTitle(event.target.value)} placeholder={title} className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 dark:border-slate-700 dark:bg-slate-900 dark:text-white" /></label><label className="text-sm font-medium text-slate-600 dark:text-slate-300">Minutes<input type="number" min="1" max="180" value={customDuration} onChange={(event) => setCustomDuration(event.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 dark:border-slate-700 dark:bg-slate-900 dark:text-white" /></label><div className="flex flex-wrap gap-2 sm:col-span-2">{[25, 45, 60].map((minutes) => <button key={minutes} type="button" onClick={() => { setDuration(minutes); setCustomDuration(String(minutes)); setTitle(minutes === 25 ? 'Deep work' : minutes === 45 ? 'Study session' : 'Long focus'); }} className={`rounded-lg border px-3 py-1.5 text-xs ${Number(customDuration) === minutes ? 'border-brand-300 bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300' : 'border-slate-200 text-slate-500 dark:border-slate-700'}`}>{minutes} min</button>)}</div><button type="submit" className="mt-1 flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-700 sm:col-span-2"><Play size={16} />Start focus session</button></form></>}</Card>
    <Card className="p-5"><h3 className="font-semibold text-slate-900 dark:text-white">Session history</h3><p className="mt-1 text-sm text-slate-500">Your recent focus blocks, saved on this device.</p><div className="mt-4">{focusSessions.length ? <div className="divide-y divide-slate-100 dark:divide-slate-700">{focusSessions.map((session) => <div key={session.id} className="flex items-center gap-3 py-3"><div className="flex-1"><p className="text-sm font-medium text-slate-800 dark:text-slate-100">{session.title}</p><p className="text-xs text-slate-400">{new Date(session.createdAt).toLocaleString()} · {session.durationMinutes} min</p></div><Badge tone={session.active ? 'green' : 'slate'}>{session.active ? 'Active' : 'Complete'}</Badge><button type="button" aria-label={`Delete ${session.title} session`} onClick={() => deleteFocusSession(session.id)} className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"><Trash2 size={16} /></button></div>)}</div> : <EmptyState title="No sessions yet" description="Your completed focus sessions will show here." />}</div></Card>
  </div>;
}
