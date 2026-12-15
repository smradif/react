import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useLanguage } from '../../../i18n/LanguageProvider';
import { Actions } from './Actions';

vi.mock('../../../i18n/LanguageProvider', () => ({ useLanguage: vi.fn() }));
vi.mock('./LanguageSelector', () => ({
  LanguageSelector: () => <div data-testid="language-selector" />,
}));

describe('Actions', () => {
  it('renders arcade mode and language controls', () => {
    vi.mocked(useLanguage).mockReturnValue({
      language: 'en',
      setLanguage: vi.fn(),
      t: (key) => key,
    });
    render(<Actions />);

    expect(screen.getByText('arcadeMode')).toBeInTheDocument();
    expect(screen.getByTestId('language-selector')).toBeInTheDocument();
  });
});
