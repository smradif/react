import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useLanguage } from '../../../i18n/LanguageProvider';
import { Brand } from './Brand';

vi.mock('../../../i18n/LanguageProvider', () => ({ useLanguage: vi.fn() }));

describe('Brand', () => {
  it('renders the translated brand link', () => {
    vi.mocked(useLanguage).mockReturnValue({
      language: 'en',
      setLanguage: vi.fn(),
      t: (key) => key,
    });
    render(<Brand />);

    expect(screen.getByRole('link', { name: 'header.homeAria' })).toHaveTextContent('header.neon');
  });
});
