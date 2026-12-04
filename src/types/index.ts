export type Role = 'student' | 'professional';
export type Theme = 'light' | 'dark';
export type EmailCategory = 'College' | 'Work' | 'Meetings' | 'Promotions' | 'Spam' | 'Personal' | string;
export type AppId = 'gmail' | 'calendar' | 'telegram' | 'whatsapp';

export interface User {
  name: string;
  email: string;
  role: Role;
  avatarColor: string;
  loggedIn: boolean;
}

export interface Email {
  id: string;
  sender: string;
  senderEmail: string;
  subject: string;
  preview: string;
  body: string;
  category: EmailCategory;
  important: boolean;
  spam: boolean;
  archived: boolean;
  read: boolean;
  timestamp: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  category: string;
  description?: string;
}

export type AutomationCondition =
  | { type: 'senderContains'; value: string }
  | { type: 'subjectContains'; value: string }
  | { type: 'category'; value: string }
  | { type: 'keywordContains'; value: string };

export type AutomationAction =
  | { type: 'markImportant' }
  | { type: 'markSpam' }
  | { type: 'archive' }
  | { type: 'moveToCategory'; value?: string }
  | { type: 'createTask'; value?: string };

export interface Automation {
  id: string;
  name: string;
  condition: AutomationCondition;
  action: AutomationAction;
  enabled: boolean;
  createdAt: string;
  timesTriggered: number;
}

export interface Task {
  id: string;
  title: string;
  priority: 'Low' | 'Medium' | 'High';
  dueDate?: string;
  completed: boolean;
  createdAt: string;
}

export interface ActivityLog {
  id: string;
  message: string;
  timestamp: string;
  type: 'system' | 'connection' | 'automation' | 'calendar' | 'task' | 'focus';
}

export interface AppConnection {
  id: AppId;
  name: string;
  description: string;
  connected: boolean;
  connectedAt?: string;
}

export interface FocusSession {
  id: string;
  title: string;
  durationMinutes: number;
  createdAt: string;
  active: boolean;
}

export interface NotificationPrefs {
  emailUpdates: boolean;
  focusReminders: boolean;
  automationUpdates: boolean;
}
