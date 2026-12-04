import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';
import { KEYS } from './lib/storage';

describe('App routing with lazy-loaded pages (integration)', () => {
  it('lazy-loads the Login page on the root route', async () => {
    window.location.hash = '#/';
    render(<App />);
    expect(await screen.findByRole('heading', { name: /welcome back/i })).toBeInTheDocument();
  });

  it('redirects a logged-in user from Login to the Dashboard', async () => {
    localStorage.setItem(
      KEYS.user,
      JSON.stringify({ name: 'Vaishnavi', email: 'v@test.com', role: 'student', avatarColor: '#4f46e5', loggedIn: true }),
    );
    window.location.hash = '#/';
    render(<App />);
    expect(await screen.findByText(/productivity/i, {}, { timeout: 3000 })).toBeInTheDocument();
    expect(window.location.hash).toBe('#/dashboard');
  });
});
