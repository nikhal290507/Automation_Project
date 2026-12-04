import { useState, type FormEvent } from 'react';
import { Play, Plus, Trash2, Workflow } from 'lucide-react';
import type { AutomationAction, AutomationCondition } from '../types';
import { Badge, Card, EmptyState } from '../components/Common';
import { useApp } from '../store/AppContext';

export default function Automations() {
  const { automations, addAutomation, toggleAutomation, deleteAutomation, runAutomations, pushToast } = useApp();
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [conditionType, setConditionType] = useState<AutomationCondition['type']>('keywordContains');
  const [conditionValue, setConditionValue] = useState('');
  const [actionType, setActionType] = useState<AutomationAction['type']>('markImportant');
  const [actionValue, setActionValue] = useState('');

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanName = name.trim(); const cleanCondition = conditionValue.trim();
    if (!cleanName || !cleanCondition) return;
    const condition: AutomationCondition = { type: conditionType, value: cleanCondition };
    const action: AutomationAction = actionType === 'moveToCategory' || actionType === 'createTask'
      ? { type: actionType, value: actionValue.trim() || undefined }
      : { type: actionType };
    addAutomation({ name: cleanName, condition, action, enabled: true });
    setName(''); setConditionValue(''); setActionValue(''); setFormOpen(false);
  }
  const actionLabel = (action: AutomationAction) => {
    switch (action.type) {
      case 'markImportant': return 'Mark important';
      case 'markSpam': return 'Mark as spam';
      case 'archive': return 'Archive email';
      case 'moveToCategory': return `Move to ${action.value || 'category'}`;
      case 'createTask': return 'Create a task';
    }
  };
  const conditionLabel = (condition: AutomationCondition) => {
    const labels = { senderContains: 'Sender contains', subjectContains: 'Subject contains', category: 'Category is', keywordContains: 'Keyword appears' };
    return `${labels[condition.type]} “${condition.value}”`;
  };

  return <div className="space-y-5"><div className="flex flex-wrap items-end justify-between gap-3"><div><h2 className="text-2xl font-bold text-slate-900 dark:text-white">Automations</h2><p className="mt-1 text-sm text-slate-500">Create simple rules to take care of your inbox.</p></div><div className="flex gap-2"><button type="button" onClick={() => { const count = runAutomations(); pushToast(`Applied ${count} automation action${count === 1 ? '' : 's'}.`, 'info'); }} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"><Play size={16} />Run all</button><button type="button" onClick={() => setFormOpen((open) => !open)} className="flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-700"><Plus size={17} />New rule</button></div></div>
    <Card className="flex items-start gap-3 bg-brand-50/70 p-4 dark:bg-brand-500/10"><Workflow className="mt-0.5 shrink-0 text-brand-600 dark:text-brand-300" size={19} /><p className="text-sm leading-6 text-brand-900 dark:text-brand-100"><strong>How it works:</strong> rules are checked against your local demo inbox when you run them. Connections and messages are simulated and stay in this browser.</p></Card>
    {formOpen && <Card className="p-5"><form onSubmit={submit} className="space-y-4"><h3 className="font-semibold text-slate-900 dark:text-white">Build a rule</h3><label className="block text-sm font-medium text-slate-700 dark:text-slate-200">Rule name<input autoFocus required value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Flag assignment updates" className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white" /></label><div className="grid gap-4 md:grid-cols-2"><fieldset className="space-y-2"><legend className="text-sm font-semibold text-slate-800 dark:text-slate-100">IF an email matches</legend><select aria-label="Condition type" value={conditionType} onChange={(event) => setConditionType(event.target.value as AutomationCondition['type'])} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"><option value="keywordContains">Keyword appears</option><option value="senderContains">Sender contains</option><option value="subjectContains">Subject contains</option><option value="category">Category is</option></select><input required value={conditionValue} onChange={(event) => setConditionValue(event.target.value)} placeholder="Enter a word or category" className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white" /></fieldset><fieldset className="space-y-2"><legend className="text-sm font-semibold text-slate-800 dark:text-slate-100">THEN take this action</legend><select aria-label="Action type" value={actionType} onChange={(event) => setActionType(event.target.value as AutomationAction['type'])} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"><option value="markImportant">Mark important</option><option value="markSpam">Mark as spam</option><option value="archive">Archive</option><option value="moveToCategory">Move to category</option><option value="createTask">Create a task</option></select>{(actionType === 'moveToCategory' || actionType === 'createTask') && <input value={actionValue} onChange={(event) => setActionValue(event.target.value)} placeholder={actionType === 'moveToCategory' ? 'Category name' : 'Task title (optional)'} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white" />}</fieldset></div><div className="flex justify-end"><button type="submit" className="rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-700">Save rule</button></div></form></Card>}
    <Card className="overflow-hidden">{automations.length ? <div className="divide-y divide-slate-100 dark:divide-slate-700">{automations.map((automation) => <div key={automation.id} className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300"><Workflow size={19} /></div><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><p className="font-semibold text-slate-900 dark:text-white">{automation.name}</p><Badge tone={automation.enabled ? 'green' : 'slate'}>{automation.enabled ? 'Enabled' : 'Paused'}</Badge></div><p className="mt-1 text-sm text-slate-500">IF {conditionLabel(automation.condition)} <span className="mx-1 text-slate-300">→</span> THEN {actionLabel(automation.action)}</p><p className="mt-1 text-xs text-slate-400">Triggered {automation.timesTriggered} time{automation.timesTriggered === 1 ? '' : 's'}</p></div><div className="flex items-center gap-2"><button type="button" role="switch" aria-checked={automation.enabled} aria-label={`${automation.enabled ? 'Pause' : 'Enable'} ${automation.name}`} onClick={() => toggleAutomation(automation.id)} className={`relative h-6 w-11 rounded-full transition ${automation.enabled ? 'bg-brand-600' : 'bg-slate-300 dark:bg-slate-600'}`}><span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${automation.enabled ? 'left-6' : 'left-1'}`} /></button><button type="button" aria-label={`Delete ${automation.name}`} onClick={() => deleteAutomation(automation.id)} className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"><Trash2 size={16} /></button></div></div>)}</div> : <EmptyState title="No rules yet" description="Add your first automation to take repetitive inbox actions off your plate." />}</Card>
  </div>;
}
