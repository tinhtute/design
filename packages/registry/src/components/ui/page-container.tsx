import React from 'react';
import { cn } from '@/lib/utils';

/** Page container props. */
export interface PageContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Page sections, stacked with the vertical rhythm gap. */
  children?: React.ReactNode;
  /** Additional CSS classes merged via `cn()`. */
  className?: string | undefined;
}

/**
 * Page shell from the DESIGN.md layout grid: centred at a 1400px max width,
 * owning the page padding (24px → 32px → 40px horizontal) and the vertical
 * rhythm between sections. Sections inside add no horizontal padding.
 *
 * @example
 * ```tsx
 * <PageContainer>
 *   <PageHeader title="Workers" />
 *   <Grid variant="3up">…</Grid>
 * </PageContainer>
 * ```
 */
export const PageContainer = React.forwardRef<HTMLDivElement, PageContainerProps>(
  ({ children, className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'mx-auto w-full max-w-350 p-6 md:p-8 lg:px-10 flex flex-col gap-4 md:gap-6',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  ),
);

PageContainer.displayName = 'PageContainer';
