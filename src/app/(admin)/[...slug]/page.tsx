import { notFound } from 'next/navigation';

/** Catches addresses without a page, so not-found.tsx shows inside the admin layout. */
export default function UnknownPage() {
  notFound();
}
