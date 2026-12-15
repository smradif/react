import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useLanguage } from '../../../i18n/LanguageProvider';
import { GameIntro } from './GameIntro';

vi.mock('../../../i18n/LanguageProvider', () => ({ useLanguage: vi.fn() }));

describe('GameIntro', () => {
  it('renders translated intro content and controls', () => {
    vi.mocked(useLanguage).mockReturnValue({
      language: 'en',
      setLanguage: vi.fn(),
      t: (key) => key,
    });
    render(<GameIntro />);

    expect(screen.getByText('classicReimagined')).toBeInTheDocument();
    expect(screen.getByText('staySharp')).toBeInTheDocument();
    expect(screen.getByText('wasd')).toBeInTheDocument();
  });
});
