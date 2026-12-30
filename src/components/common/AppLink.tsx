'use client';

import Link, { useLinkStatus, type LinkProps } from 'next/link';
import { createPortal } from 'react-dom';

/** A bar at the top of the window while the next page is on its way. */
export const NavigationBar = () =>
  createPortal(<div aria-hidden className="navigation-bar pointer-events-none fixed inset-x-0 top-0 z-toast h-[3px] origin-left bg-primary" />, document.body);

/** `data-pending` lets the card or menu entry around it react too: `has-[[data-pending]]:…`. */
function Pending() {
  const { pending } = useLinkStatus();
  if (!pending) return null;
  return (
    <>
      <span data-pending hidden />
      <NavigationBar />
    </>
  );
}

/** Use this instead of next/link: it answers a click at once, however long the page takes. */
export function AppLink<T extends string>({ children, ...props }: LinkProps<T>) {
  return (
    <Link {...props}>
      {children}
      <Pending />
    </Link>
  );
}
