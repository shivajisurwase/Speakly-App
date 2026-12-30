'use client';

import { RotateCcw, TriangleAlert } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { EmptyState } from '@/components/common/EmptyState';
import { PageContent } from '@/components/layout/page-content';
import { Card } from '@/components/ui/card';

/** A page failed; the sidebar and header keep working. Server errors are logged in src/instrumentation.ts. */
export default function PageError({ retry }: { error: unknown; retry: () => void }) {
  const { t } = useTranslation('Common');

  return (
    <PageContent>
      <Card role="alert">
        <EmptyState
          icon={TriangleAlert}
          size="lg"
          title={t('errorTitle')}
          description={t('errorDescription')}
          action={{ label: t('retry'), icon: RotateCcw, onClick: () => retry() }}
        />
      </Card>
    </PageContent>
  );
}
