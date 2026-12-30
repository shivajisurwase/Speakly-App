import type { Bilingual } from '@/types/learning';
import { Mr } from './bits';
import { SpeakButton } from './speak-button';

/** English lines, each with its Marathi translation and a listen button. */
export function Examples({ items }: { items: Bilingual[] }) {
  return (
    <ul className="divide-y">
      {items.map(({ en, mr }) => (
        <li key={en} className="flex items-start gap-2 py-3 first:pt-0 last:pb-0">
          <div className="min-w-0 flex-1">
            <p className="text-body text-ink">{en}</p>
            <Mr as="p" className="mt-0.5 text-body-sm text-ink-secondary">
              {mr}
            </Mr>
          </div>
          <SpeakButton text={en} className="-my-2" />
        </li>
      ))}
    </ul>
  );
}
