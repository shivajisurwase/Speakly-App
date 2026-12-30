import { lazy, lazyJson } from '@/lib/load-json';
import type { SearchEntry, SearchKind } from '@/types/summaries';

export const loadSearchIndex = lazyJson<SearchEntry[]>('/search-index.json');

/** What the search looks for. The rest of the index is only for the saved items. */
export type FoundKind = 'word' | 'sentence';
const isFindable = (kind: SearchKind): kind is FoundKind => kind === 'word' || kind === 'sentence';

const PATHS = {
  word: '/dictionary',
  sentence: '/sentences',
  grammar: '/grammar',
  interview: '/interview',
} as const satisfies Record<SearchKind, string>;

export const entryHref = ({ k, id }: Pick<SearchEntry, 'k' | 'id'>) => `${PATHS[k]}/${id}` as const;

/** Lower case, one form for each Marathi letter, and punctuation as spaces. */
export const normalise = (text: string) =>
  text
    .normalize('NFC')
    .toLowerCase()
    .replace(/['’\u200c\u200d]/g, '')
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ')
    .trim();

export type Prepared = { entry: SearchEntry; kind: FoundKind; en: string; mr: string; more: string };

const PART = 200;

/** The words and sentences, ready to search. Prepared in small parts, so the page answers keys and clicks meanwhile. */
export const loadPrepared = lazy(async () => {
  const prepared: Prepared[] = [];
  const index = await loadSearchIndex();
  for (let start = 0; start < index.length; start += PART) {
    for (const entry of index.slice(start, start + PART)) {
      if (!isFindable(entry.k)) continue;
      prepared.push({ entry, kind: entry.k, en: normalise(entry.en), mr: normalise(entry.mr), more: normalise(`${entry.more} ${entry.note}`) });
    }
    await new Promise((resolve) => setTimeout(resolve));
  }
  return prepared;
});

function scoreField(text: string, query: string): number {
  if (text === query) return 100;
  const at = text.indexOf(query);
  if (at < 0) return 0;
  const isWordStart = at === 0 || text[at - 1] === ' ';
  const isWholeWord = isWordStart && (text[at + query.length] ?? ' ') === ' ';
  return (at === 0 ? 70 : isWordStart ? 55 : 30) + (isWholeWord ? 15 : 0);
}

function score({ en, mr, more }: Prepared, query: string, tokens: string[]): number {
  const best = Math.max(scoreField(en, query), scoreField(mr, query));
  // Shorter texts first among equals: "improve" before a sentence that contains it.
  if (best) return best + 10 / (1 + en.length / 10);
  if (more.includes(query)) return 20;
  // Every word somewhere, in any order: "I am going to office" finds "I am going to the office".
  if (tokens.length > 1) {
    const words = `${en} ${mr} ${more}`.split(' ');
    if (tokens.every((token) => words.some((word) => word.startsWith(token)))) return 15;
  }
  return 0;
}

export type SearchGroup = { kind: FoundKind; entries: SearchEntry[] };

/** Matches grouped by kind, the group with the best match first. */
export function searchIndex(index: Prepared[], rawQuery: string): SearchGroup[] {
  const query = normalise(rawQuery);
  if (!query) return [];
  const tokens = query.split(' ');

  const groups = new Map<FoundKind, { best: number; matches: { entry: SearchEntry; score: number }[] }>();
  for (const item of index) {
    const { kind } = item;
    const points = score(item, query, tokens);
    if (!points) continue;
    const group = groups.get(kind) ?? { best: 0, matches: [] };
    group.matches.push({ entry: item.entry, score: points });
    group.best = Math.max(group.best, points);
    groups.set(kind, group);
  }
  return [...groups]
    .sort(([, a], [, b]) => b.best - a.best)
    .map(([kind, { matches }]) => ({
      kind,
      entries: matches.sort((a, b) => b.score - a.score).map(({ entry }) => entry),
    }));
}

/** Words that begin with what has been typed so far. */
export function suggest(index: Prepared[], rawQuery: string, limit = 5): string[] {
  const query = normalise(rawQuery);
  if (!query) return [];
  const found = new Set<string>();
  for (const { entry, kind, en, mr } of index) {
    if (kind !== 'word') continue;
    if (en !== query && en.startsWith(query)) found.add(entry.en);
    else if (mr !== query && mr.startsWith(query)) found.add(entry.mr.split(' / ')[0]);
    if (found.size >= limit) break;
  }
  return [...found];
}

/** Splits `text` into parts, marking the ones that match the query. */
export function highlight(text: string, rawQuery: string): { text: string; match: boolean }[] {
  const query = rawQuery.trim();
  if (!query) return [{ text, match: false }];
  const escape = (part: string) => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const whole = new RegExp(`(${escape(query)})`, 'iu');
  const tokens = query.split(/\s+/).filter((token) => token.length > 1);
  const pattern =
    whole.test(text) || !tokens.length
      ? new RegExp(`(${escape(query)})`, 'giu')
      : new RegExp(`(?<![\\p{L}\\p{M}])(${tokens.map(escape).join('|')})`, 'giu');
  return text
    .split(pattern)
    .map((part, i) => ({ text: part, match: i % 2 === 1 }))
    .filter((part) => part.text);
}
