import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './Button';

describe('Button', () => {
  it('renders children, applies the requested type, and handles clicks', () => {
    const onClick = vi.fn();
    render(<Button type="primary" title="Save" onClick={onClick}>Save</Button>);

    const button = screen.getByRole('button', { name: 'Save' });
    expect(button.className).toMatch(/primaryButton/);
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });
});
