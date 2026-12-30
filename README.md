# Speakly: learn English in Marathi

A mobile-first app for Marathi speakers learning English. All content is in the project and each learner's progress stays
in their own browser, so there is no backend, database, login or API key.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000, or the next free port
```

| Command | What it does |
| --- | --- |
| `npm run build`, then `npm start` | Production build and server |
| `npm run check:data` | Checks the content: duplicates, missing fields, broken links, minimum counts |
| `npm run lint` | ESLint |
| `npm run typecheck` | Route types and TypeScript |

Hosting needs a running Node.js server (20.9 or later).

## Add or change content

Edit the files in `src/data`, then run `npm run check:data`. Lists, search, quizzes and totals pick up the change.

| File | Contents |
| --- | --- |
| `words.json` | The dictionary: words with examples, synonyms and usage, one per line |
| `common-words.json` | 2,000 everyday words as `"English": "Marathi"`. 1,000 of them are also in `words.json`, under Common daily words; the file itself is not used by the app |
| `sentences.json` | 2,000 everyday sentences by situation, one per line |
| `grammar/*.ts` | Grammar topics with rules, examples, common mistakes and exercises |
| `quizzes.ts` | Written quiz questions. Quizzes also use the ones in the grammar topics, and generate more from the words |
| `interview-questions.ts` | Interview questions with sample answers |
| `categories.ts`, `lessons.ts` | Categories, and the lessons for each level |

The types are in `src/types/learning.ts`. An item's `id` is part of its address and of saved progress, so don't change it
after release.

## Where things are

| Path | Contents |
| --- | --- |
| `src/app/(admin)` | All pages, inside the shared layout |
| `src/features` | Search, quiz, lessons, dashboard, saved items, progress and settings |
| `src/components/learning` | Shared cards, word page, bookmark and listen buttons |
| `src/data/index.ts` | The only way into the data; server-only, so the full content is never sent to the browser at once |
| `src/app/search-index.json`, `src/app/quiz-data.json` | Smaller static files the browser loads for search, saved items and quizzes |
| `src/store/slices/progress-slice.ts` | Progress and saved items (Redux), kept in LocalStorage under `learning-progress` |
| `src/store/settings-store.ts` | Settings (Zustand): level, daily goal, Marathi voice. LocalStorage key `speakly-settings` |
| `src/config` | Sidebar and bottom bar entries |
| `src/locales/en.json` | Interface texts |
| `src/styles/tokens.css`, `tailwind.config.mjs` | Colours, sizes and type scale |

## Add a page

1. Create `src/app/(admin)/<name>/page.tsx`.
2. Add it to `src/config/config-menus.ts`, and to `src/config/mobile-menus.ts` if it belongs in the bottom bar.
3. Put its texts in `src/locales/en.json`.
