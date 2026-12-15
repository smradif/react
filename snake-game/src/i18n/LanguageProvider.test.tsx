import { Component, type ErrorInfo, type ReactNode } from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LanguageProvider, useLanguage } from './LanguageProvider';

const Consumer = () => {
  const { language, setLanguage, t } = useLanguage();
  return (
    <>
      <span>{language}</span>
      <span>{t('title')}</span>
      <button onClick={() => setLanguage('fr')}>fr</button>
    </>
  );
};

class ErrorBoundary extends Component<
  { children: ReactNode },
  { error: Error | null }
> {
  state: { error: Error | null } = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info);
  }

  render() {
    return this.state.error
      ? <span>{this.state.error.message}</span>
      : this.props.children;
  }
}

describe('LanguageProvider', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

   it('sets en as the default language', async () => {
    localStorage.clear();
    localStorage.setItem('neon-snake-language', 'en');
    const fetchMock = vi.fn((input: RequestInfo | URL) =>
      Promise.resolve({
        ok: true,
        json: async () => ({
          title: String(input).includes('/fr.json') ? 'Bonjour' : 'Hello',
        }),
      }),
    );
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    render(<LanguageProvider><Consumer /></LanguageProvider>);
    expect(document.documentElement.lang).toBe('en');
    expect(localStorage.getItem('neon-snake-language')).toBe('en');
  });

  it('sets fr as the default language', async () => {
    localStorage.clear();
    localStorage.setItem('neon-snake-language', 'fr');
    const fetchMock = vi.fn((input: RequestInfo | URL) =>
      Promise.resolve({
        ok: true,
        json: async () => ({
          title: String(input).includes('/fr.json') ? 'Bonjour' : 'Hello',
        }),
      }),
    );
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    render(<LanguageProvider><Consumer /></LanguageProvider>);
    expect(document.documentElement.lang).toBe('fr');
    expect(localStorage.getItem('neon-snake-language')).toBe('fr');
  });

  it('loads translations, exposes context, and changes language', async () => {
    localStorage.clear();
    localStorage.setItem('neon-snake-language', 'en');
    const fetchMock = vi.fn((input: RequestInfo | URL) =>
      Promise.resolve({
        ok: true,
        json: async () => ({
          title: String(input).includes('/fr.json') ? 'Bonjour' : 'Hello',
        }),
      }),
    );
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    render(<LanguageProvider><Consumer /></LanguageProvider>);
    await waitFor(() => expect(screen.getByText('Hello')).toBeInTheDocument());
    expect(document.documentElement.lang).toBe('en');

    fireEvent.click(screen.getByRole('button', { name: 'fr' }));
    await waitFor(() => expect(screen.getByText('Bonjour')).toBeInTheDocument());
    expect(localStorage.getItem('neon-snake-language')).toBe('fr');
  });

  it('throws when the translation request fails', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    globalThis.fetch = vi.fn(() => Promise.resolve({
      ok: false,
      status: 500,
    })) as unknown as typeof fetch;

    render(
      <ErrorBoundary>
        <LanguageProvider><Consumer /></LanguageProvider>
      </ErrorBoundary>,
    );

    await waitFor(() => {
      expect(screen.getByText(
        'Failed to load en translations (500)',
      )).toBeInTheDocument();
    });
    consoleError.mockRestore();
  });

  it('throws when translation data is invalid', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    globalThis.fetch = vi.fn(() => Promise.resolve({
      ok: true,
      json: async () => ({ title: 123 }),
    })) as unknown as typeof fetch;

    render(
      <ErrorBoundary>
        <LanguageProvider><Consumer /></LanguageProvider>
      </ErrorBoundary>,
    );

    await waitFor(() => {
      expect(screen.getByText('Invalid en translation file')).toBeInTheDocument();
    });
    consoleError.mockRestore();
  });

  it('throws when a translation key is missing', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    globalThis.fetch = vi.fn(() => Promise.resolve({
      ok: true,
      json: async () => ({ title: 'Hello' }),
    })) as unknown as typeof fetch;

    const MissingKeyConsumer = () => {
      const { t } = useLanguage();
      return <span>{t('missing')}</span>;
    };

    render(
      <ErrorBoundary>
        <LanguageProvider><MissingKeyConsumer /></LanguageProvider>
      </ErrorBoundary>,
    );

    await waitFor(() => {
      expect(screen.getByText('Missing translation for "missing"')).toBeInTheDocument();
    });
    consoleError.mockRestore();
  });

   it('throws outside the provider', () => {
      const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
      expect(() => render(<Consumer />)).toThrow('useLanguage must be used within LanguageProvider');
      consoleError.mockRestore();
    });
});
