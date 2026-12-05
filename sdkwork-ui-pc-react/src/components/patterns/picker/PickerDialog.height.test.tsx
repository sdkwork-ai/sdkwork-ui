import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PickerDialog } from './PickerDialog';

describe('PickerDialog size contract', () => {
  // The picker occupies a fixed share of the viewport: 80% wide, 80% tall.
  //
  // The share is an inline style, not a utility class, because two things on the
  // same element compete with it:
  //   * the `size` variant puts a `w-[…]` class on `ModalContent`, and Tailwind
  //     emits utilities in an order the caller cannot control, so a `w-[80vw]`
  //     class would sometimes lose;
  //   * `ModalContent` is capped by `max-h-[min(88vh,56rem)]`, and a content box
  //     taller than its parent's cap is simply clipped — which is exactly how
  //     this dialog shipped with a footer the operator could never reach (it
  //     asked for 96vh while the parent refused to grow past 88vh).
  it('sizes the content box to 80% of the viewport on both axes', () => {
    render(
      <PickerDialog open title="Pick" footer={<div>footer</div>}>
        <div>body</div>
      </PickerDialog>,
    );

    const content = document.querySelector('[data-sdk-region="picker-dialog-content"]') as HTMLElement | null;
    expect(content).not.toBeNull();
    expect(content?.style.width).toBe('80vw');
    expect(content?.style.height).toBe('80vh');
  });

  // The height must also lift the modal's own cap, or the box is clipped no
  // matter which height it asks for.
  it('removes the smaller max-height cap so the height is not clipped', () => {
    render(
      <PickerDialog open title="Pick" footer={<div>footer</div>}>
        <div>body</div>
      </PickerDialog>,
    );

    const content = document.querySelector('[data-sdk-region="picker-dialog-content"]') as HTMLElement | null;
    expect(content?.style.maxHeight).toBe('80vh');
  });

  it('keeps the footer inside the bounded surface so the confirm action stays reachable', () => {
    render(
      <PickerDialog open title="Pick" footer={<div>footer</div>}>
        <div>body</div>
      </PickerDialog>,
    );

    const surface = document.querySelector('[data-sdk-region="picker-dialog-surface"]');
    const footer = document.querySelector('[data-slot="picker-dialog-footer"]');
    expect(surface).not.toBeNull();
    expect(footer).not.toBeNull();
    expect(surface?.contains(footer)).toBe(true);
    // The surface fills the content row; it must not size itself independently.
    expect(surface?.className ?? '').not.toMatch(/\bh-full\b/);
    expect(surface?.className ?? '').toContain('min-h-0');
  });
});
