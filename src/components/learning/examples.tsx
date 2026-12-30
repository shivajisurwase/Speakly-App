import type { Bilingual } from '@/types/learning';
import { SpeakButton } from './speak-button';
import { SpokenMr } from './spoken-mr';

/** English lines, each with its Marathi translation; both can be listened to. */
export function Examples({ items }: { items: Bilingual[] }) {
  return (
    <ul className="divide-y">
      {items.map(({ en, mr }) => (
        <li key={en} className="space-y-2 py-3 first:pt-0 last:pb-0">
          <div className="flex items-start gap-2">
            <p className="min-w-0 flex-1 text-body text-ink">{en}</p>
            <SpeakButton text={en} className="-my-2 -mr-2" />
          </div>
          <SpokenMr className="text-body-sm text-ink-secondary">{mr}</SpokenMr>
        </li>
      ))}
    </ul>
  );
}
