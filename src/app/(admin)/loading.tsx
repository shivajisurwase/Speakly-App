import { InlineSpinner } from '@/components/common/Spinner';
import { PageContent } from '@/components/layout/page-content';
import { getT } from '@/lib/i18n/server';

/** Shown in the content area while a page loads; the sidebar and header stay usable. */
export default async function Loading() {
  const t = await getT('Common');

  return (
    <PageContent>
      <InlineSpinner size="lg" label={t('loading')} />
    </PageContent>
  );
}
