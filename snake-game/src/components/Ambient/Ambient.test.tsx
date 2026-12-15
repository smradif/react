import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Ambient } from './Ambient';

describe('Ambient', () => {
  it('renders both ambient layers', () => {
    const { container } = render(<Ambient />);
    expect(container.querySelectorAll('div')).toHaveLength(2);
  });
});
