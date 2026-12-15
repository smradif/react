import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useLanguage } from '../../i18n/LanguageProvider';
import { Footer } from './Footer';

vi.mock('../../i18n/LanguageProvider', () => ({
  useLanguage: vi.fn(),
}));

describe('Footer', () => {
  it('renders translated footer text', () => {
    vi.mocked(useLanguage).mockReturnValue({
      language: 'en',
      setLanguage: vi.fn(),
      t: (key) => key,
    });
    render(<Footer />);

    expect(screen.getByText(/builtToPlay/)).toBeInTheDocument();
    expect(screen.getByText('controlsFooter')).toBeInTheDocument();
  });
});
