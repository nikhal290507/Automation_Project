import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../store/AppContext';
import Tasks from './Tasks';

function renderTasks() {
  return render(
    <AppProvider>
      <MemoryRouter>
        <Tasks />
      </MemoryRouter>
    </AppProvider>,
  );
}

describe('Tasks page (integration: page + AppContext + localStorage)', () => {
  it('adds a new task and shows it in the active list', async () => {
    const user = userEvent.setup();
    renderTasks();

    await user.click(screen.getByRole('button', { name: /add task/i }));
    await user.type(screen.getByPlaceholderText(/what needs to be done/i), 'Prepare FEE-III presentation');
    await user.selectOptions(screen.getByRole('combobox'), 'High');

    const form = screen.getByRole('heading', { name: /new task/i }).closest('form')!;
    await user.click(within(form).getByRole('button', { name: /add task/i }));

    expect(await screen.findByText('Prepare FEE-III presentation')).toBeInTheDocument();
    expect(localStorage.getItem('autoflow:tasks')).toContain('Prepare FEE-III presentation');
  });

  it('moves a task to Completed when it is ticked', async () => {
    const user = userEvent.setup();
    renderTasks();

    await user.click(screen.getByRole('button', { name: /add task/i }));
    await user.type(screen.getByPlaceholderText(/what needs to be done/i), 'Write unit tests');
    const form = screen.getByRole('heading', { name: /new task/i }).closest('form')!;
    await user.click(within(form).getByRole('button', { name: /add task/i }));

    const row = (await screen.findByText('Write unit tests')).closest('div.flex')!;
    await user.click(within(row as HTMLElement).getAllByRole('button')[0]);

    // Hidden from "active" filter, visible under "completed"
    expect(screen.queryByText('Write unit tests')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^completed$/i }));
    expect(screen.getByText('Write unit tests')).toHaveClass('line-through');
  });
});
