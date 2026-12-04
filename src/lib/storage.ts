export const KEYS = {
  user: 'autoflow:user',
  theme: 'autoflow:theme',
  connections: 'autoflow:connections',
  emails: 'autoflow:emails',
  events: 'autoflow:events',
  automations: 'autoflow:automations',
  tasks: 'autoflow:tasks',
  activity: 'autoflow:activity',
  focusSessions: 'autoflow:focus-sessions',
  notificationPrefs: 'autoflow:notification-prefs',
  seeded: 'autoflow:seeded',
} as const;

export function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

export function saveJSON<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be unavailable or full; the in-memory app remains usable.
  }
}

export function clearAllAutoflowData(): void {
  try {
    for (let i = localStorage.length - 1; i >= 0; i -= 1) {
      const key = localStorage.key(i);
      if (key?.startsWith('autoflow:')) localStorage.removeItem(key);
    }
  } catch {
    // Ignore unavailable storage.
  }
}

export function uid(prefix: string): string {
  const randomId = typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`;
  return `${prefix}_${randomId}`;
}
