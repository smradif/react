import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HomePage } from './HomePage';

describe('HomePage', () => {
  it('renders children inside the page', () => {
    render(<HomePage><span>Content</span></HomePage>);
    expect(screen.getByText('Content')).toBeInTheDocument();
  });
});
