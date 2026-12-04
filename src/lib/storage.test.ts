import { describe, it, expect } from 'vitest';
import { KEYS, loadJSON, saveJSON, clearAllAutoflowData, uid } from './storage';

describe('storage helpers (unit)', () => {
  it('saves and loads JSON values from localStorage', () => {
    saveJSON(KEYS.tasks, [{ id: 't1', title: 'Study' }]);
    expect(loadJSON(KEYS.tasks, [])).toEqual([{ id: 't1', title: 'Study' }]);
  });

  it('returns the fallback when the key is missing', () => {
    expect(loadJSON('autoflow:missing', 'default')).toBe('default');
  });

  it('returns the fallback when stored data is corrupted', () => {
    localStorage.setItem(KEYS.user, '{not valid json');
    expect(loadJSON(KEYS.user, null)).toBeNull();
  });

  it('clears only AutoFlow keys', () => {
    saveJSON(KEYS.theme, 'dark');
    localStorage.setItem('other-app', 'keep me');
    clearAllAutoflowData();
    expect(localStorage.getItem(KEYS.theme)).toBeNull();
    expect(localStorage.getItem('other-app')).toBe('keep me');
  });

  it('generates unique ids with the given prefix', () => {
    const a = uid('task');
    const b = uid('task');
    expect(a).toMatch(/^task_/);
    expect(a).not.toBe(b);
  });
});
