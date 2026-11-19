import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { App } from './App';
import { ThemeProvider } from './context/ThemeContext';
import { SettingsProvider } from './context/SettingsContext';
import { STORAGE_KEYS } from './utils/constants';

beforeAll(() => {
  // jsdom lacks these browser APIs used by Recharts and the layout.
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  window.scrollTo = () => {};
  Element.prototype.scrollIntoView ??= () => {};
});

let consoleError;
beforeEach(() => {
  consoleError = vi.spyOn(console, 'error');
});
afterEach(() => {
  expect(consoleError).not.toHaveBeenCalled();
  consoleError.mockRestore();
});

const renderAt = (path) => {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, refetchOnWindowFocus: false } },
  });
  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter
        initialEntries={[path]}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <ThemeProvider>
          <SettingsProvider>
            <App />
          </SettingsProvider>
        </ThemeProvider>
      </MemoryRouter>
    </QueryClientProvider>,
  );
};

const heading = (name) => screen.findByRole('heading', { level: 1, name }, { timeout: 4000 });

describe('App smoke test (mock API)', () => {
  it.each([
    ['/', /spam email detector/i],
    ['/detect', /check a message/i],
    ['/batch', /batch check/i],
    ['/history', /history/i],
    ['/about', /about the project/i],
    ['/nope', /page not found/i],
  ])('renders %s', async (path, title) => {
    renderAt(path);
    expect(await heading(title)).toBeInTheDocument();
  });

  it('loads model metrics', async () => {
    renderAt('/models');
    expect(await heading(/model performance/i)).toBeInTheDocument();
    expect(
      await screen.findByText(/re-checked with cross-validation/i, {}, { timeout: 4000 }),
    ).toBeInTheDocument();
    expect(screen.getByRole('table', { name: /model comparison/i })).toBeInTheDocument();
  });

  it('loads dataset stats', async () => {
    renderAt('/dataset');
    expect(await screen.findByText('5,169', {}, { timeout: 4000 })).toBeInTheDocument();
    expect(screen.getAllByText('4,135').length).toBeGreaterThan(0);
  });

  it('runs a full detection and saves it to history', async () => {
    const user = userEvent.setup();
    renderAt('/detect');
    await user.click(await screen.findByRole('button', { name: /prize winner/i }));
    await user.click(screen.getByRole('button', { name: /^analyze$/i }));
    expect(await screen.findByText('SPAM', {}, { timeout: 4000 })).toBeInTheDocument();
    expect(await screen.findByText(/saved to history/i)).toBeInTheDocument();
    await waitFor(() =>
      expect(JSON.parse(window.localStorage.getItem(STORAGE_KEYS.HISTORY))).toHaveLength(1),
    );
  });

  it('signs in to the demo inbox and scans all 100 emails', async () => {
    const user = userEvent.setup();
    renderAt('/inbox');
    expect(await heading(/inbox scan/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /sign in to demo inbox/i }));
    const analyze = await screen.findByRole(
      'button',
      { name: /analyze all 100 emails/i },
      { timeout: 4000 },
    );
    await user.click(analyze);
    expect(
      await screen.findByText(/agrees with demo labels/i, {}, { timeout: 15000 }),
    ).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /^spam \(\d+\)$/i })).toBeInTheDocument();
    expect(screen.getByText('96%')).toBeInTheDocument();
  }, 20000);
});
