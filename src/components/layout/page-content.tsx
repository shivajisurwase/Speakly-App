import type { ReactNode } from 'react';
import { PageHeader, type PageHeaderProps } from './page-header';

interface PageContentProps {
  /** Stays in view above the scrolling content. */
  header?: PageHeaderProps;
  children: ReactNode;
}

/** The area next to the sidebar. Every page in src/app/(admin) returns one. */
export function PageContent({ header, children }: PageContentProps) {
  return (
    // display: contents, so the header and the scroll area are laid out as direct children of the column.
    <main className="contents">
      {header && (
        // Same padding, background and scrollbar gutter as the scroll area, so the header lines up with the content below it.
        <div className="shrink-0 overflow-hidden bg-surface-page pb-1 pl-2 pr-3 pt-2 [scrollbar-gutter:stable]">
          <PageHeader {...header} />
        </div>
      )}
      {/* relative: absolutely-positioned descendants (e.g. Radix Select's hidden native <select>)
          must be contained here, otherwise they extend the body and add a second scrollbar. */}
      <div className="thin-scrollbar relative min-h-0 flex-1 overflow-y-auto bg-surface-page pb-2 pl-2 pr-3 pt-2 [scrollbar-gutter:stable]">
        {children}
      </div>
    </main>
  );
}
