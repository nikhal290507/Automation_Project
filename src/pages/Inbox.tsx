import { useMemo, useState } from 'react';
import { Archive, ArrowLeft, Search, Star, Trash2 } from 'lucide-react';
import type { Email } from '../types';
import { Badge, Card, EmptyState, categoryTone } from '../components/Common';
import { useApp } from '../store/AppContext';

type MailFilter = 'All mail' | 'Unread' | 'Important' | 'Archived' | 'Spam';

export default function Inbox() {
  const { emails, markImportant, markRead, archiveEmail, deleteEmail } = useApp();
  const [filter, setFilter] = useState<MailFilter>('All mail');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Email | null>(null);
  const list = useMemo(() => emails.filter((email) => {
    const matchesFilter = filter === 'All mail' ? !email.archived && !email.spam : filter === 'Unread' ? !email.read && !email.archived && !email.spam : filter === 'Important' ? email.important && !email.archived : filter === 'Archived' ? email.archived : email.spam;
    const search = `${email.sender} ${email.senderEmail} ${email.subject} ${email.preview}`.toLowerCase();
    return matchesFilter && search.includes(query.trim().toLowerCase());
  }).sort((a, b) => b.timestamp.localeCompare(a.timestamp)), [emails, filter, query]);

  function openEmail(email: Email) { setSelected(email); markRead(email.id); }
  const currentEmail = selected ? emails.find((email) => email.id === selected.id) : null;

  return <div className="space-y-5">
    <div><h2 className="text-2xl font-bold text-slate-900 dark:text-white">Inbox</h2><p className="mt-1 text-sm text-slate-500">A calmer place to work through your messages.</p></div>
    <div className="grid gap-4 lg:grid-cols-[210px_1fr]">
      <Card className="h-fit p-2"><nav aria-label="Inbox filters" className="space-y-1">{(['All mail', 'Unread', 'Important', 'Archived', 'Spam'] as const).map((item) => <button key={item} type="button" onClick={() => { setFilter(item); setSelected(null); }} className={`w-full rounded-lg px-3 py-2.5 text-left text-sm ${filter === item ? 'bg-brand-50 font-semibold text-brand-700 dark:bg-brand-500/15 dark:text-brand-300' : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'}`}>{item}<span className="float-right text-xs text-slate-400">{item === 'Unread' ? emails.filter((email) => !email.read && !email.archived && !email.spam).length : item === 'Important' ? emails.filter((email) => email.important).length : ''}</span></button>)}</nav></Card>
      <Card className="min-h-[480px] overflow-hidden">
        {currentEmail ? <div className="p-5"><button type="button" onClick={() => setSelected(null)} className="mb-5 flex items-center gap-2 text-sm text-slate-500 hover:text-brand-600"><ArrowLeft size={16} />Back to inbox</button><div className="flex flex-wrap items-start justify-between gap-4"><div><h3 className="text-xl font-semibold text-slate-900 dark:text-white">{currentEmail.subject}</h3><p className="mt-2 text-sm text-slate-500">{currentEmail.sender} &lt;{currentEmail.senderEmail}&gt;</p><p className="mt-1 text-xs text-slate-400">{new Date(currentEmail.timestamp).toLocaleString()}</p></div><Badge tone={categoryTone(currentEmail.category)}>{currentEmail.category}</Badge></div><div className="my-5 flex gap-2 border-y border-slate-100 py-3 dark:border-slate-700"><button type="button" onClick={() => markImportant(currentEmail.id)} className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:text-amber-500 dark:border-slate-700"><Star size={17} fill={currentEmail.important ? 'currentColor' : 'none'} /><span className="sr-only">Toggle important</span></button><button type="button" onClick={() => { archiveEmail(currentEmail.id, true); setSelected(null); }} className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:text-brand-600 dark:border-slate-700" aria-label="Archive email"><Archive size={17} /></button><button type="button" onClick={() => { deleteEmail(currentEmail.id); setSelected(null); }} className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:text-rose-600 dark:border-slate-700" aria-label="Delete email"><Trash2 size={17} /></button></div><p className="whitespace-pre-line text-sm leading-7 text-slate-700 dark:text-slate-200">{currentEmail.body}</p></div> : <><div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4 dark:border-slate-700"><p className="font-semibold text-slate-900 dark:text-white">{filter}</p><label className="relative w-full sm:w-64"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input aria-label="Search emails" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search emails..." className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-brand-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white" /></label></div>{list.length ? <div className="divide-y divide-slate-100 dark:divide-slate-700">{list.map((email) => <div key={email.id} className={`flex cursor-pointer items-start gap-3 px-4 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/60 ${email.read ? '' : 'bg-brand-50/40 dark:bg-brand-500/5'}`} onClick={() => openEmail(email)} onKeyDown={(event) => { if (event.key === 'Enter') openEmail(email); }} role="button" tabIndex={0}><span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${email.read ? 'bg-transparent' : 'bg-brand-500'}`} /><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><p className={`truncate text-sm ${email.read ? 'font-medium' : 'font-semibold'} text-slate-800 dark:text-slate-100`}>{email.sender}</p><Badge tone={categoryTone(email.category)}>{email.category}</Badge><span className="ml-auto text-xs text-slate-400">{new Date(email.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span></div><p className="mt-1 truncate text-sm text-slate-700 dark:text-slate-200">{email.subject}</p><p className="mt-0.5 truncate text-xs text-slate-500">{email.preview}</p></div><Star className="mt-1 shrink-0 text-amber-400" size={16} fill={email.important ? 'currentColor' : 'none'} /></div>)}</div> : <EmptyState title="No messages found" description="Try another filter or search term." />}</>}
      </Card>
    </div>
  </div>;
}
