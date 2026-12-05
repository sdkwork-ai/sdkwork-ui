import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { PickerDialog } from './PickerDialog';

describe('PickerDialog height contract', () => {
  // Regression for the member picker whose footer was clipped away.
  //
  // `ModalContent` is a grid capped by `max-h`, so nothing inside can rely on a
  // percentage height. The dialog therefore has to carry its own definite height
  // utility — and that utility must be one the design system actually emits
  // (Tailwind only generates classes present in its own source, so a caller's
  // arbitrary value such as `h-[min(86vh,54rem)]` silently produces no CSS and
  // the dialog grows until the pager and confirm action fall outside the clip).
  it('gives the content box a definite height instead of relying on percentages', () => {
    render(
      <PickerDialog open title="Pick" footer={<div>footer</div>}>
        <div>body</div>
      </PickerDialog>,
    );

    const content = document.querySelector('[data-sdk-region="picker-dialog-content"]');
    expect(content).not.toBeNull();
    const className = content?.className ?? '';

    // A concrete height utility is present (not a percentage, not nothing).
    expect(className).toMatch(/\bh-\[[^\]]+\]/);
    expect(className).not.toMatch(/\bh-full\b/);

    // And it is the value the design system ships for this size.
    expect(className).toContain('h-[min(96vh,64rem)]');
  });

  it('keeps the footer inside the surface so the confirm action stays reachable', () => {
    render(
      <PickerDialog open title="Pick" footer={<div>footer</div>}>
        <div>body</div>
      </PickerDialog>,
    );

    const surface = document.querySelector('[data-sdk-region="picker-dialog-surface"]');
    const footer = document.querySelector('[data-slot="picker-dialog-footer"]');
    expect(surface).not.toBeNull();
    expect(footer).not.toBeNull();
    // The footer is a child of the surface, which is the clipped, bounded box.
    expect(surface?.contains(footer)).toBe(true);
    // The surface itself must not try to grow past its grid row.
    expect(surface?.className ?? '').not.toMatch(/\bh-full\b/);
    expect(surface?.className ?? '').toContain('min-h-0');
  });
});
