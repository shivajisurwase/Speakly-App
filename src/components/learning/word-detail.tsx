import { AppLink } from '@/components/common/AppLink';
import type { ReactNode } from 'react';
import { findWord } from '@/data';
import { getT } from '@/lib/i18n/server';
import type { Word } from '@/types/learning';
import { Mr, Panel } from './bits';
import { BookmarkButton } from './bookmark-button';
import { LearnedButton } from './done-buttons';
import { Examples } from './examples';
import { LevelBadge } from './level-badge';
import { SpeakButton } from './speak-button';
import { SpokenMr } from './spoken-mr';

/** Words as chips; the ones in the dictionary are links. */
function WordChips({ items }: { items: string[] }) {
  const chip = 'inline-flex min-h-8 items-center rounded-pill border px-3 text-body-sm';
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((text) => {
        const word = findWord(text);
        return (
          <li key={text}>
            {word ? (
              <AppLink href={`/dictionary/${word.id}`} className={`${chip} text-brand-teal-text hover:border-primary/40 hover:bg-accent`}>
                {text}
              </AppLink>
            ) : (
              <span className={`${chip} text-ink-secondary`}>{text}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

const Block = ({ title, children }: { title: string; children: ReactNode }) => (
  <Panel className="space-y-2">
    <h2 className="text-label text-ink-muted">{title}</h2>
    {children}
  </Panel>
);

export async function WordDetail({ word }: { word: Word }) {
  const t = await getT('Dictionary');
  const tShared = await getT('Shared');

  return (
    <article className="space-y-4">
      <Panel className="space-y-4">
        <div className="flex items-start gap-2">
          <div className="min-w-0 flex-1">
            <h1 className="break-words text-heading-1 text-ink">{word.en}</h1>
            <p className="mt-1 flex flex-wrap items-center gap-2 text-body-sm text-ink-muted">
              <Mr>/{word.pronunciation}/</Mr>
              <span aria-hidden>·</span>
              {tShared(`pos.${word.pos}`)}
              <LevelBadge level={word.level} />
            </p>
          </div>
          <div className="-mr-2 -mt-1 flex">
            <SpeakButton text={word.en} />
            <BookmarkButton kind="word" id={word.id} name={word.en} />
          </div>
        </div>
        <div>
          <p className="text-label text-ink-muted">{t('meaning')}</p>
          <SpokenMr className="text-heading-2 text-brand-teal-text">{word.mr}</SpokenMr>
        </div>
        <LearnedButton wordId={word.id} />
      </Panel>

      <div className="grid gap-4 md:grid-cols-2">
        <Block title={t('definition')}>
          <p className="text-body text-ink">{word.definition}</p>
        </Block>
        <Block title={t('explanation')}>
          <SpokenMr className="text-body text-ink">{word.explanationMr}</SpokenMr>
        </Block>
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <Block title={t('examples')}>
          <Examples items={word.examples} />
        </Block>
        <Block title={t('usage')}>
          <p className="text-body text-ink">{word.usage}</p>
        </Block>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {(['synonyms', 'antonyms', 'related'] as const).map((key) => (
          <Block key={key} title={t(key)}>
            {word[key].length > 0 ? <WordChips items={word[key]} /> : <p className="text-body-sm text-ink-muted">{t('none')}</p>}
          </Block>
        ))}
      </div>
    </article>
  );
}
