import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useLanguage } from '../../../../i18n/LanguageProvider';
import { LanguageSelector } from './LanguageSelector';

vi.mock('../../../../i18n/LanguageProvider', () => ({ useLanguage: vi.fn() }));

describe('LanguageSelector', () => {
  it('updates the selected language', () => {
    const setLanguage = vi.fn();
    vi.mocked(useLanguage).mockReturnValue({
      language: 'en',
      setLanguage,
      t: (key) => key,
    });
    render(<LanguageSelector />);

    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'fr' } });
    expect(setLanguage).toHaveBeenCalledWith('fr');
  });
});
