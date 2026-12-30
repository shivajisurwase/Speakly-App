import { Suspense, type ReactNode } from 'react';
import { BottomNav } from '@/components/layout/bottom-nav';
import { Header } from '@/components/layout/header';
import { Sidebar } from '@/components/layout/sidebar';

/** Every page: sidebar on wide screens, bottom bar on phones. Only the content between the header and the bottom bar scrolls (see LearningPage). */
export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-dvh overflow-hidden">
      <div className="hidden shrink-0 md:block">
        {/* The menus mark the current page, which is unknown while an address without a prerendered page loads. */}
        <Suspense fallback={<div className="h-full w-64 border-r bg-background" />}>
          <Sidebar />
        </Suspense>
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <Header />
        {children}
        <div className="mt-auto shrink-0 md:hidden">
          <Suspense fallback={<div className="h-16 border-t bg-background" />}>
            <BottomNav />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
