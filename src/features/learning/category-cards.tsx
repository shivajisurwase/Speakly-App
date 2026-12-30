'use client';

import { useTranslation } from 'react-i18next';
import { CARD_GRID } from '@/components/learning/bits';
import { RowCard } from '@/components/learning/cards';
import { CategoryIcon } from '@/components/learning/category-icon';
import { useAppSelector } from '@/store/hooks';
import { selectLearnedWords } from '@/store/slices/progress-slice';

export type CategoryItem = { id: string; name: string; nameMr: string; wordIds: string[] };

/** Categories with how many of their words are learned. */
export function CategoryCards({ items }: { items: CategoryItem[] }) {
  const { t } = useTranslation('Categories');
  const learned = new Set(useAppSelector(selectLearnedWords));

  return (
    <ul className={CARD_GRID}>
      {items.map(({ id, name, nameMr, wordIds }) => {
        const done = wordIds.filter((wordId) => learned.has(wordId)).length;
        const label = t('learnedOf', { done, total: wordIds.length });
        return (
          <li key={id} className="grid min-w-0">
            <RowCard href={`/categories/${id}`} title={name} titleMr={nameMr} text={label} icon={<CategoryIcon id={id} />} progress={{ value: done / wordIds.length, label }} />
          </li>
        );
      })}
    </ul>
  );
}
