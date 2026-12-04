import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from '../store/AppContext';
import Login from './Login';
import { KEYS } from '../lib/storage';

function renderLogin() {
  return render(
    <AppProvider>
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/role" element={<h1>Choose your role</h1>} />
          <Route path="/dashboard" element={<h1>Dashboard page</h1>} />
        </Routes>
      </MemoryRouter>
    </AppProvider>,
  );
}

describe('Login page (UI)', () => {
  it('renders the sign-in form', () => {
    renderLogin();
    expect(screen.getByRole('heading', { name: /welcome back/i })).toBeInTheDocument();
    expect(screen.getByPlaceholderText('you@example.com')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
  });

  it('signs the user in and navigates to role selection', async () => {
    const user = userEvent.setup();
    renderLogin();

    await user.type(screen.getByPlaceholderText('you@example.com'), 'vaishnavi@chitkara.edu.in');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(screen.getByRole('button', { name: /signing in/i })).toBeDisabled();
    expect(await screen.findByRole('heading', { name: /choose your role/i })).toBeInTheDocument();

    const saved = JSON.parse(localStorage.getItem(KEYS.user) ?? 'null');
    expect(saved.email).toBe('vaishnavi@chitkara.edu.in');
  });
});
