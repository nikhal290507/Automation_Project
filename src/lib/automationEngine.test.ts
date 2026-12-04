import { describe, it, expect } from 'vitest';
import { matchesCondition, applyEmailAction } from './automationEngine';
import type { Email } from '../types';

const baseEmail: Email = {
  id: 'e1',
  sender: 'Prof. Sharma',
  senderEmail: 'sharma@chitkara.edu.in',
  subject: 'Assignment 3 deadline extended',
  preview: 'The deadline for assignment 3...',
  body: 'Please submit your React project by Friday.',
  category: 'College',
  important: false,
  spam: false,
  archived: false,
  read: false,
  timestamp: '2026-12-01T10:00:00.000Z',
};

describe('matchesCondition (unit)', () => {
  it('matches sender by name or email, ignoring case', () => {
    expect(matchesCondition(baseEmail, { type: 'senderContains', value: 'sharma' })).toBe(true);
    expect(matchesCondition(baseEmail, { type: 'senderContains', value: 'CHITKARA.EDU' })).toBe(true);
    expect(matchesCondition(baseEmail, { type: 'senderContains', value: 'amazon' })).toBe(false);
  });

  it('matches subject text', () => {
    expect(matchesCondition(baseEmail, { type: 'subjectContains', value: 'deadline' })).toBe(true);
    expect(matchesCondition(baseEmail, { type: 'subjectContains', value: 'invoice' })).toBe(false);
  });

  it('matches category exactly (case-insensitive)', () => {
    expect(matchesCondition(baseEmail, { type: 'category', value: 'college' })).toBe(true);
    expect(matchesCondition(baseEmail, { type: 'category', value: 'Work' })).toBe(false);
  });

  it('matches a keyword anywhere in subject, preview or body', () => {
    expect(matchesCondition(baseEmail, { type: 'keywordContains', value: 'react' })).toBe(true);
    expect(matchesCondition(baseEmail, { type: 'keywordContains', value: 'assignment' })).toBe(true);
    expect(matchesCondition(baseEmail, { type: 'keywordContains', value: 'discount' })).toBe(false);
  });
});

describe('applyEmailAction (unit)', () => {
  it('marks an email important without mutating the original', () => {
    const result = applyEmailAction(baseEmail, { type: 'markImportant' });
    expect(result.important).toBe(true);
    expect(baseEmail.important).toBe(false);
    expect(result).not.toBe(baseEmail);
  });

  it('moves an email to another category', () => {
    expect(applyEmailAction(baseEmail, { type: 'moveToCategory', value: 'Work' }).category).toBe('Work');
  });

  it('marks spam and sets category to Spam', () => {
    const result = applyEmailAction(baseEmail, { type: 'markSpam' });
    expect(result.spam).toBe(true);
    expect(result.category).toBe('Spam');
  });

  it('archives an email', () => {
    expect(applyEmailAction(baseEmail, { type: 'archive' }).archived).toBe(true);
  });

  it('leaves the email unchanged for createTask', () => {
    expect(applyEmailAction(baseEmail, { type: 'createTask', value: 'Do it' })).toEqual(baseEmail);
  });
});
