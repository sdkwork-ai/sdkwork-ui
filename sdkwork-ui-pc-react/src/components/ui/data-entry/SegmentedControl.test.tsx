// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { SegmentedControl } from './index';

describe('SegmentedControl', () => {
  afterEach(cleanup);
  it('does not notify for the selected or a disabled option', () => {
    const onChange = vi.fn();
    render(
      <SegmentedControl
        onValueChange={onChange}
        options={[
          { label: 'Active', value: 'active' },
          { disabled: true, label: 'Disabled', value: 'disabled' },
        ]}
        value="active"
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Active' }));
    fireEvent.click(screen.getByRole('button', { name: 'Disabled' }));
    expect(onChange).not.toHaveBeenCalled();
  });
  it('renders options and triggers value changes for desktop segmented selection', () => {
    const onValueChange = vi.fn();

    render(
      <SegmentedControl
        onValueChange={onValueChange}
        options={[
          { label: 'Design', value: 'design' },
          { label: 'Code', value: 'code' },
          { label: 'Preview', value: 'preview' },
        ]}
        value="design"
      />,
    );

    expect(document.body.querySelector('[data-sdk-ui="segmented-control"]')).toHaveAttribute('data-slot', 'segmented-control');
    expect(screen.getByRole('button', { name: 'Design' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Design' })).toHaveAttribute('data-slot', 'segmented-control-option');
    fireEvent.click(screen.getByRole('button', { name: 'Code' }));
    expect(onValueChange).toHaveBeenCalledWith('code');
  });
});
