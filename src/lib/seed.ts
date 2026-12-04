import type { ActivityLog, AppConnection, Automation, CalendarEvent, Email, NotificationPrefs, Task } from '../types';

const day = (offset: number) => {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date.toISOString().slice(0, 10);
};

export function seedEmails(): Email[] {
  const now = Date.now();
  return [
    { id: 'email_1', sender: 'Dr. Sharma', senderEmail: 'sharma@chitkara.edu.in', subject: 'Assignment 3 deadline extended', preview: 'The deadline for assignment 3 has been moved to Friday.', body: 'Hi everyone,\n\nThe deadline for Assignment 3 has been extended to Friday. Please submit your React project through the portal.\n\nBest,\nDr. Sharma', category: 'College', important: true, spam: false, archived: false, read: false, timestamp: new Date(now - 35 * 60000).toISOString() },
    { id: 'email_2', sender: 'Maya Patel', senderEmail: 'maya.patel@example.com', subject: 'Project sync tomorrow?', preview: 'Can we meet for 20 minutes to review the latest changes?', body: 'Hey! Could we meet for 20 minutes tomorrow to review the latest project changes? Let me know what works for you.', category: 'Meetings', important: false, spam: false, archived: false, read: false, timestamp: new Date(now - 3 * 3600000).toISOString() },
    { id: 'email_3', sender: 'GitHub', senderEmail: 'notifications@github.com', subject: 'Your weekly digest', preview: 'A few repositories you follow had activity this week.', body: 'Here is your weekly GitHub activity digest. Your repositories have new issues and pull requests to review.', category: 'Work', important: false, spam: false, archived: false, read: true, timestamp: new Date(now - 22 * 3600000).toISOString() },
    { id: 'email_4', sender: 'Campus Events', senderEmail: 'events@chitkara.edu.in', subject: 'Design club workshop this Thursday', preview: 'Join us for a hands-on workshop in the innovation lab.', body: 'Join the design club this Thursday for a hands-on workshop in the innovation lab. Bring your laptop and ideas.', category: 'College', important: false, spam: false, archived: false, read: true, timestamp: new Date(now - 2 * 86400000).toISOString() },
    { id: 'email_5', sender: 'Notices', senderEmail: 'offers@deals.example', subject: 'Limited time offer just for you', preview: 'Save on products picked for your interests.', body: 'Discover this week’s special offers and save on products picked for your interests.', category: 'Promotions', important: false, spam: false, archived: false, read: true, timestamp: new Date(now - 4 * 86400000).toISOString() },
  ];
}

export function seedEvents(): CalendarEvent[] {
  return [
    { id: 'event_1', title: 'Design systems lecture', date: day(1), startTime: '10:00', endTime: '11:30', category: 'Class', description: 'Room 204' },
    { id: 'event_2', title: 'Project sync', date: day(2), startTime: '14:00', endTime: '14:30', category: 'Meeting', description: 'Review project progress' },
    { id: 'event_3', title: 'Focus block', date: day(3), startTime: '09:00', endTime: '11:00', category: 'Focus' },
  ];
}

export function seedAutomations(): Automation[] {
  return [
    { id: 'automation_1', name: 'Highlight college deadlines', condition: { type: 'keywordContains', value: 'deadline' }, action: { type: 'markImportant' }, enabled: true, createdAt: new Date().toISOString(), timesTriggered: 0 },
    { id: 'automation_2', name: 'Sort promotions', condition: { type: 'category', value: 'Promotions' }, action: { type: 'archive' }, enabled: false, createdAt: new Date().toISOString(), timesTriggered: 0 },
  ];
}

export function seedTasks(): Task[] {
  return [
    { id: 'task_1', title: 'Review lecture notes', priority: 'Medium', dueDate: day(1), completed: false, createdAt: new Date().toISOString() },
    { id: 'task_2', title: 'Send project update', priority: 'High', dueDate: day(2), completed: false, createdAt: new Date().toISOString() },
    { id: 'task_3', title: 'Plan the week', priority: 'Low', dueDate: day(-1), completed: true, createdAt: new Date().toISOString() },
  ];
}

export function seedActivity(): ActivityLog[] {
  return [{ id: 'activity_welcome', message: 'Welcome to your AutoFlow workspace', timestamp: new Date().toISOString(), type: 'system' }];
}

export function seedConnections(): AppConnection[] {
  return [
    { id: 'gmail', name: 'Gmail', description: 'Email triage and inbox workflows', connected: true, connectedAt: new Date().toISOString() },
    { id: 'calendar', name: 'Google Calendar', description: 'Events and schedule overview', connected: true, connectedAt: new Date().toISOString() },
    { id: 'telegram', name: 'Telegram', description: 'Messages and reminders', connected: false },
    { id: 'whatsapp', name: 'WhatsApp', description: 'Personal messages and updates', connected: false },
  ];
}

export function seedNotificationPrefs(): NotificationPrefs {
  return { emailUpdates: true, focusReminders: true, automationUpdates: true };
}
