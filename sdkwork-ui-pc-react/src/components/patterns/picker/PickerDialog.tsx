import * as React from 'react';
import { cn } from '../../../lib/utils';
import {
  mergePatternSlotProps,
  type PatternSlotProps,
} from '../_internal/slot-props';
import { EmptySearch, InlineAlert, LoadingBlock } from '../../ui/feedback';
import {
  Modal,
  ModalContent,
  type ModalContentProps,
  ModalDescription,
  ModalFooter,
  type ModalFooterProps,
  ModalHeader,
  type ModalHeaderProps,
  ModalTitle,
} from '../../ui/overlays';

export type PickerDialogSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

/**
 * Definite height of the picker content box.
 *
 * `ModalContent` is a grid capped by `max-h`, so its height is *auto* unless a
 * variant sets one: a percentage/`h-full` anywhere inside then resolves against
 * auto and silently does nothing, and a long result list grows the dialog past
 * the cap until the footer (pager and confirm action) is clipped away.
 *
 * The value is deliberately NOT parametrised by `size`. All sizes share the same
 * vertical budget, and the class must be one the design system actually emits:
 * Tailwind only generates utilities for classes present in this package's own
 * source, so a caller-supplied arbitrary value such as `h-[min(86vh,54rem)]`
 * produces no CSS at all — which is exactly how the member picker shipped with a
 * footer that could never be reached. `size` keeps controlling width only.
 */
const PICKER_CONTENT_HEIGHT = 'h-[min(96vh,64rem)]';

export type PickerDialogRegionSlotProps = PatternSlotProps<
  Omit<React.ComponentPropsWithoutRef<'div'>, 'children'>
>;
export type PickerDialogSidebarSlotProps = PatternSlotProps<
  Omit<React.ComponentPropsWithoutRef<'aside'>, 'children'>
>;
export type PickerDialogSurfaceSlotProps = PatternSlotProps<
  Omit<React.ComponentPropsWithoutRef<'div'>, 'children'>
>;

export interface PickerDialogSlotProps {
  body?: PickerDialogRegionSlotProps;
  content?: PatternSlotProps<Omit<ModalContentProps, 'align' | 'children' | 'size'>>;
  filters?: PickerDialogRegionSlotProps;
  /**
   * Footer slot.
   *
   * A slot-supplied `children` replaces the default footer content, so a paged
   * picker can put its pager and its selection summary in one pinned band
   * instead of leaving the pager at the end of the scrolling body, where it
   * falls below the fold whenever a page is full.
   */
  footer?: PatternSlotProps<ModalFooterProps>;
  header?: PatternSlotProps<Omit<ModalHeaderProps, 'children'>>;
  sidebar?: PickerDialogSidebarSlotProps;
  surface?: PickerDialogSurfaceSlotProps;
}

export interface PickerDialogProps extends React.ComponentPropsWithoutRef<typeof Modal> {
  actions?: React.ReactNode;
  badge?: React.ReactNode;
  className?: string;
  description?: React.ReactNode;
  empty?: boolean;
  emptyAction?: React.ReactNode;
  emptyDescription?: React.ReactNode;
  emptyKeyword?: React.ReactNode;
  emptyTitle?: React.ReactNode;
  error?: React.ReactNode;
  errorTitle?: React.ReactNode;
  filters?: React.ReactNode;
  footer?: React.ReactNode;
  loading?: boolean;
  loadingLabel?: React.ReactNode;
  resultsSummary?: React.ReactNode;
  sidebar?: React.ReactNode;
  size?: PickerDialogSize;
  slotProps?: PickerDialogSlotProps;
  title: React.ReactNode;
}

const PickerDialog = React.forwardRef<HTMLDivElement, PickerDialogProps>(({
  actions,
  badge,
  children,
  className,
  description,
  empty = false,
  emptyAction,
  emptyDescription,
  emptyKeyword,
  emptyTitle,
  error,
  errorTitle = 'Unable to load picker data',
  filters,
  footer,
  loading = false,
  loadingLabel = 'Loading options...',
  resultsSummary,
  sidebar,
  size = 'xl',
  slotProps,
  title,
  ...props
}, ref) => {
  const resolvedContent = loading ? (
    <LoadingBlock label={loadingLabel} />
  ) : error ? (
    <InlineAlert
      description={error}
      title={errorTitle}
      tone="danger"
    />
  ) : empty ? (
    <EmptySearch
      actions={emptyAction}
      description={emptyDescription}
      keyword={emptyKeyword}
      title={emptyTitle}
    />
  ) : (
    children
  );

  return (
    <Modal {...props}>
      <ModalContent
        {...(description ? {} : { 'aria-describedby': undefined })}
        {...mergePatternSlotProps<PatternSlotProps<Omit<ModalContentProps, 'align' | 'children' | 'size'>>>(
          {
            className:
              cn(
                'gap-0 overflow-hidden border-[color-mix(in_srgb,var(--sdk-color-border-default)_88%,transparent)] bg-[linear-gradient(180deg,color-mix(in_srgb,var(--sdk-color-surface-panel)_98%,white_2%)_0%,color-mix(in_srgb,var(--sdk-color-surface-panel-muted)_90%,transparent)_100%)]',
                PICKER_CONTENT_HEIGHT,
              ),
            'data-sdk-region': 'picker-dialog-content',
            'data-slot': 'picker-dialog-content',
          },
          slotProps?.content,
        )}
        size={size}
      >
        <div
          ref={ref}
          {...mergePatternSlotProps<PickerDialogSurfaceSlotProps>(
            {
              // No `h-full`/`max-h-full` here. `ModalContent` is a grid whose
              // height is capped by `max-h`, not fixed, so a percentage height on
              // this child resolves against an auto height: it silently does
              // nothing and the surface grows to its content, pushing the footer
              // (and its pager and confirm action) outside the clipped content
              // box. The surface is instead a grid item that fills the single
              // row, and the row is bounded by the content's `max-h`.
              className: cn('flex min-h-0 min-w-0 flex-col overflow-hidden', className),
              'data-sdk-pattern': 'picker-dialog',
              'data-sdk-region': 'picker-dialog-surface',
              'data-slot': 'picker-dialog',
            },
            slotProps?.surface,
          )}
        >
          <ModalHeader
            {...mergePatternSlotProps<PatternSlotProps<Omit<ModalHeaderProps, 'children'>>>(
              {
                className:
                  'gap-3 border-b-[color-mix(in_srgb,var(--sdk-color-border-default)_78%,transparent)] bg-[linear-gradient(180deg,color-mix(in_srgb,var(--sdk-color-surface-panel)_96%,white_4%)_0%,color-mix(in_srgb,var(--sdk-color-surface-panel-muted)_88%,transparent)_100%)] px-5 py-4 xl:px-6',
                'data-sdk-region': 'picker-dialog-header',
                'data-slot': 'picker-dialog-header',
              },
              slotProps?.header,
            )}
          >
            <div className="flex items-start gap-4">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <ModalTitle className="text-[1.35rem] tracking-tight" data-slot="picker-dialog-title">{title}</ModalTitle>
                  {badge ? <div className="shrink-0">{badge}</div> : null}
                  {resultsSummary ? (
                    <div className="text-sm font-medium text-[var(--sdk-color-text-secondary)]" data-slot="picker-dialog-results-summary">
                      {resultsSummary}
                    </div>
                  ) : null}
                </div>
                {description ? (
                  <ModalDescription className="mt-2 max-w-4xl text-sm leading-6" data-slot="picker-dialog-description">
                    {description}
                  </ModalDescription>
                ) : null}
              </div>
              {actions ? <div className="flex shrink-0 items-center gap-2 pr-8" data-slot="picker-dialog-actions">{actions}</div> : null}
            </div>
            {filters ? (
              <div
                {...mergePatternSlotProps<PickerDialogRegionSlotProps>(
                  {
                    className:
                      'flex flex-wrap items-center gap-3 rounded-[var(--sdk-radius-panel)] border border-[color-mix(in_srgb,var(--sdk-color-border-default)_72%,transparent)] bg-[color-mix(in_srgb,var(--sdk-color-surface-panel-muted)_88%,transparent)] px-3 py-3',
                    'data-sdk-region': 'picker-dialog-filters',
                    'data-slot': 'picker-dialog-filters',
                  },
                  slotProps?.filters,
                )}
              >
                {filters}
              </div>
            ) : null}
          </ModalHeader>

          <div className="flex min-h-0 flex-1 overflow-hidden">
            {sidebar ? (
              <aside
                {...mergePatternSlotProps<PickerDialogSidebarSlotProps>(
                  {
                    className:
                      'hidden w-[18rem] shrink-0 border-r border-[color-mix(in_srgb,var(--sdk-color-border-default)_72%,transparent)] bg-[linear-gradient(180deg,color-mix(in_srgb,var(--sdk-color-surface-panel-muted)_92%,transparent)_0%,color-mix(in_srgb,var(--sdk-color-surface-canvas)_86%,transparent)_100%)] lg:flex lg:min-h-0 lg:flex-col',
                    'data-sdk-region': 'picker-dialog-sidebar',
                    'data-slot': 'picker-dialog-sidebar',
                  },
                  slotProps?.sidebar,
                )}
              >
                <div className="min-h-0 flex-1 overflow-y-auto p-5">{sidebar}</div>
              </aside>
            ) : null}

            <div className="min-h-0 min-w-0 flex-1 overflow-y-auto">
              <div
                {...mergePatternSlotProps<PickerDialogRegionSlotProps>(
                  {
                    className: 'min-h-full px-5 py-5 xl:px-6',
                    'data-sdk-region': 'picker-dialog-body',
                    'data-slot': 'picker-dialog-body',
                  },
                  slotProps?.body,
                )}
              >
                {resolvedContent}
              </div>
            </div>
          </div>

          {footer ? (
            <ModalFooter
              {...mergePatternSlotProps<PatternSlotProps<ModalFooterProps>>(
                {
                  className:
                    'border-t-[color-mix(in_srgb,var(--sdk-color-border-default)_78%,transparent)] bg-[linear-gradient(180deg,color-mix(in_srgb,var(--sdk-color-surface-panel)_94%,white_4%)_0%,color-mix(in_srgb,var(--sdk-color-surface-panel-muted)_88%,transparent)_100%)] px-5 py-3.5 xl:px-6',
                  'data-sdk-region': 'picker-dialog-footer',
                  'data-slot': 'picker-dialog-footer',
                },
                slotProps?.footer,
              )}
            >
              {/* A slot-supplied `children` replaces the default footer
                  content; the footer region itself stays mounted either way. */}
              {slotProps?.footer?.children ?? footer}
            </ModalFooter>
          ) : null}
        </div>
      </ModalContent>
    </Modal>
  );
});

export { PickerDialog };
PickerDialog.displayName = 'PickerDialog';
