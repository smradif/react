import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Dropdown } from './Dropdown';

describe('Dropdown', () => {
  it('renders options and reports changes', () => {
    const onChange = vi.fn();
    render(
      <Dropdown
        name="size"
        value="12"
        title="Board size"
        options={[{ text: '8', value: '8' }, { text: '12', value: '12' }]}
        onChange={onChange}
      />,
    );

    const select = screen.getByRole('combobox', { name: 'Board size' });
    expect(select).toHaveValue('12');
    fireEvent.change(select, { target: { value: '8' } });
    expect(onChange).toHaveBeenCalledOnce();
  });
});
