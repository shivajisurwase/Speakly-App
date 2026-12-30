/**
 * Checks the learning data for mistakes TypeScript can't see: duplicates, missing Marathi, wrong answers, small counts.
 * All data: `npm run check:data`. One file: `node scripts/check-data.mjs src/data/words.json`.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const problems = [];
const bad = (where, message) => problems.push(`${where}: ${message}`);
const load = async (file) =>
  file.endsWith('.json')
    ? JSON.parse(readFileSync(resolve(root, file), 'utf8'))
    : (Object.values(await import(pathToFileURL(resolve(root, file)))).find(Array.isArray) ?? []);
const { CATEGORIES, SENTENCE_CATEGORIES } = await import(pathToFileURL(resolve(root, 'src/data/categories.ts')));
const WORD_CATEGORIES = CATEGORIES.flatMap((parent) => parent.subcategories.map(({ id }) => id));

const DEVANAGARI = /[\u0900-\u097F]/;
const LEVELS = ['beginner', 'intermediate', 'advanced'];
const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const isText = (where, value) => (typeof value === 'string' && value.trim() === value && value ? true : (bad(where, 'empty or padded text'), false));
const english = (where, value) => isText(where, value) && !/[a-z]/i.test(value) && bad(where, 'no English');
const marathi = (where, value) => isText(where, value) && !DEVANAGARI.test(value) && bad(where, `no Marathi: ${value}`);
const pairs = (where, list, min) => {
  if (!Array.isArray(list) || list.length < min) return bad(where, `needs at least ${min}`);
  list.forEach((pair, i) => (english(`${where}[${i}].en`, pair.en), marathi(`${where}[${i}].mr`, pair.mr)));
};
const oneOf = (where, value, allowed) => allowed.includes(value) || bad(where, `"${value}" is not one of ${allowed.join(', ')}`);
const unique = (name, values) => {
  const seen = new Set();
  for (const value of values) {
    const key = value.toLowerCase().replace(/[^a-z0-9\u0900-\u097F ]/g, '').trim();
    if (seen.has(key)) bad(name, `duplicate "${value}"`);
    seen.add(key);
  }
};
const question = (where, q) => {
  isText(`${where}.question`, q.question);
  marathi(`${where}.explanationMr`, q.explanationMr);
  if (q.options?.length !== 4 || new Set(q.options).size !== 4) bad(where, 'needs four different options');
  if (![0, 1, 2, 3].includes(q.answer)) bad(where, 'answer must be 0 to 3');
};

const check = {
  vocabulary(items, file) {
    const plan = JSON.parse(readFileSync(resolve(root, 'scripts/word-plan.json'), 'utf8'));
    const found = new Map(items.map((w) => [w.en, w]));
    for (const [category, words] of Object.values(plan).flatMap(Object.entries)) {
      for (const word of words.split('|')) {
        const match = [...found.keys()].find((en) => en.toLowerCase() === word.toLowerCase());
        if (!match) bad(file, `missing "${word}" (${category})`);
        else if (found.get(match).category !== category) bad(file, `"${word}" belongs in ${category}`);
      }
    }
    for (const w of items) {
      const at = `${file} ${w.id}`;
      if (w.id !== slug(w.en)) bad(at, `id should be ${slug(w.en)}`);
      marathi(`${at}.mr`, w.mr);
      marathi(`${at}.pronunciation`, w.pronunciation);
      marathi(`${at}.explanationMr`, w.explanationMr);
      english(`${at}.definition`, w.definition);
      english(`${at}.usage`, w.usage);
      oneOf(`${at}.level`, w.level, LEVELS);
      oneOf(`${at}.category`, w.category, WORD_CATEGORIES);
      oneOf(`${at}.pos`, w.pos, ['noun', 'verb', 'adjective', 'adverb', 'phrasal verb', 'idiom', 'phrase']);
      pairs(`${at}.examples`, w.examples, 2);
      for (const key of ['synonyms', 'antonyms', 'related']) if (!Array.isArray(w[key])) bad(at, `${key} must be a list`);
      if (!w.related?.length) bad(at, 'needs related words');
      if ([...w.synonyms, ...w.antonyms].some((x) => x.toLowerCase() === w.en.toLowerCase())) bad(at, 'lists itself');
    }
  },
  sentences(items, file) {
    for (const s of items) {
      const at = `${file} ${s.id}`;
      english(`${at}.en`, s.en);
      marathi(`${at}.mr`, s.mr);
      english(`${at}.situation`, s.situation);
      oneOf(`${at}.level`, s.level, LEVELS);
      oneOf(`${at}.category`, s.category, SENTENCE_CATEGORIES.map(({ id }) => id));
      oneOf(`${at}.tone`, s.tone, ['formal', 'informal', 'neutral']);
      if (!s.alternatives?.length) bad(at, 'needs alternatives');
    }
    unique(file, items.map((s) => s.en));
  },
  grammar(items, file) {
    for (const g of items) {
      const at = `${file} ${g.id}`;
      english(`${at}.title`, g.title);
      marathi(`${at}.titleMr`, g.titleMr);
      english(`${at}.explanation`, g.explanation);
      marathi(`${at}.explanationMr`, g.explanationMr);
      oneOf(`${at}.level`, g.level, LEVELS);
      pairs(`${at}.rules`, g.rules, 3);
      for (const key of ['positive', 'negative', 'questions']) pairs(`${at}.${key}`, g[key], 2);
      if (!g.structure?.length) bad(at, 'needs structure');
      if (!(g.mistakes?.length >= 2)) bad(at, 'needs 2 mistakes');
      g.mistakes?.forEach((m, i) => (marathi(`${at}.mistakes[${i}]`, m.reasonMr), m.wrong === m.right && bad(at, `mistake ${i} is not a mistake`)));
      if (!(g.exercises?.length >= 3)) bad(at, 'needs 3 exercises');
      g.exercises?.forEach((e, i) => (isText(`${at}.exercises[${i}]`, e.prompt), isText(`${at}.exercises[${i}]`, e.answer)));
      if (!(g.quiz?.length >= 3)) bad(at, 'needs 3 quiz questions');
      g.quiz?.forEach((q, i) => question(`${at}.quiz[${i}]`, q));
    }
  },
  quizzes(items, file) {
    for (const q of items) {
      question(`${file} ${q.id}`, q);
      oneOf(`${file} ${q.id}.kind`, q.kind, ['fill-blank', 'choose-word', 'correction', 'grammar', 'synonym-antonym']);
      oneOf(`${file} ${q.id}.level`, q.level, LEVELS);
    }
    unique(file, items.map((q) => q.question + q.options.toSorted().join()));
  },
  interview(items, file) {
    for (const q of items) {
      const at = `${file} ${q.id}`;
      english(`${at}.question`, q.question);
      marathi(`${at}.questionMr`, q.questionMr);
      english(`${at}.answer`, q.answer);
      marathi(`${at}.explanationMr`, q.explanationMr);
      pairs(`${at}.vocabulary`, q.vocabulary, 3);
      if (!q.alternatives?.length) bad(at, 'needs alternatives');
    }
    unique(file, items.map((q) => q.question));
  },
};

const list = (dir) => (existsSync(resolve(root, dir)) ? readdirSync(resolve(root, dir)).filter((f) => f !== 'index.ts').map((f) => `${dir}/${f}`) : []);
const GROUPS = [
  { kind: 'vocabulary', files: ['src/data/words.json'], min: 1600 },
  { kind: 'sentences', files: ['src/data/sentences.json'], min: 2000 },
  { kind: 'grammar', files: list('src/data/grammar'), min: 50 },
  { kind: 'quizzes', files: ['src/data/quizzes.ts'], min: 100 },
  { kind: 'interview', files: ['src/data/interview-questions.ts'], min: 50 },
];

const only = process.argv[2]?.replaceAll('\\', '/');
for (const { kind, files, min } of GROUPS) {
  const all = [];
  for (const file of files) {
    if (only && !only.endsWith(file)) continue;
    if (!existsSync(resolve(root, file))) {
      bad(file, 'missing');
      continue;
    }
    const items = await load(file);
    check[kind](items, basename(file));
    all.push(...items);
    console.log(`${file}: ${items.length}`);
  }
  unique(`${kind} ids`, all.map((item) => item.id));
  if (!only && all.length < min) bad(kind, `${all.length} items, needs ${min}`);
}

if (!only || only.endsWith('common-words.json')) {
  // Plain "English": "Marathi" pairs. Read as text too, because JSON.parse silently keeps only the last of two equal keys.
  const file = 'src/data/common-words.json';
  const text = readFileSync(resolve(root, file), 'utf8');
  const entries = Object.entries(JSON.parse(text));
  entries.forEach(([en, mr]) => (english(`common-words ${en}`, en), marathi(`common-words ${en}`, mr)));
  unique('common-words', [...text.matchAll(/^\s*"([^"]+)":/gm)].map(([, en]) => en));
  if (entries.length < 2000) bad(file, `${entries.length} words, needs 2000`);
  console.log(`${file}: ${entries.length}`);
}

problems.slice(0, 60).forEach((problem) => console.log(`✗ ${problem}`));
console.log(problems.length ? `${problems.length} problems` : 'No problems');
process.exit(problems.length ? 1 : 0);
