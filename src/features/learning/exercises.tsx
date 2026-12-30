'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { GrammarTopic } from '@/types/learning';

/** Exercises to think about first: each answer opens on request. */
export function Exercises({ items }: { items: GrammarTopic['exercises'] }) {
  const { t } = useTranslation('Grammar');
  const [open, setOpen] = useState<number[]>([]);

  return (
    <ol className="divide-y">
      {items.map(({ prompt, answer }, i) => {
        const isOpen = open.includes(i);
        return (
          <li key={prompt} className="flex gap-3 py-3 first:pt-0 last:pb-0">
            <span className="text-label text-ink-muted">{i + 1}.</span>
            <div className="min-w-0 flex-1">
              <p className="text-body text-ink">{prompt}</p>
              {isOpen && <p className="mt-1 rounded-xs bg-success-tint px-3 py-2 text-body-sm text-success-text">{answer}</p>}
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? open.filter((other) => other !== i) : [...open, i])}
                className="mt-1 min-h-8 text-label text-brand-teal-text hover:underline"
              >
                {t(isOpen ? 'hideAnswer' : 'showAnswer')}
              </button>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
