import type { AutomationAction, AutomationCondition, Email, EmailCategory } from '../types';

/**
 * Pure helpers for the IF → THEN automation rules.
 * Kept free of React so they can be unit-tested in isolation.
 */

/** Returns true if the email satisfies the rule's condition (case-insensitive). */
export function matchesCondition(email: Email, condition: AutomationCondition): boolean {
  const val = condition.value.toLowerCase();
  switch (condition.type) {
    case 'senderContains':
      return email.sender.toLowerCase().includes(val) || email.senderEmail.toLowerCase().includes(val);
    case 'subjectContains':
      return email.subject.toLowerCase().includes(val);
    case 'category':
      return email.category.toLowerCase() === val;
    case 'keywordContains':
      return (
        email.subject.toLowerCase().includes(val) ||
        email.body.toLowerCase().includes(val) ||
        email.preview.toLowerCase().includes(val)
      );
    default:
      return false;
  }
}

/**
 * Applies an email-changing action and returns a NEW email object (never mutates).
 * 'createTask' does not change the email, so the same email is returned.
 */
export function applyEmailAction(email: Email, action: AutomationAction): Email {
  switch (action.type) {
    case 'markImportant':
      return { ...email, important: true };
    case 'moveToCategory':
      return action.value ? { ...email, category: action.value as EmailCategory } : email;
    case 'markSpam':
      return { ...email, spam: true, category: 'Spam' };
    case 'archive':
      return { ...email, archived: true };
    default:
      return email;
  }
}
