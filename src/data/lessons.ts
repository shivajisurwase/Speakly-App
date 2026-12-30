import type { Level } from '@/types/learning';

/** A lesson joins words, sentences and one grammar topic from the other datasets by their ids. */
export type Lesson = {
  id: string;
  level: Level;
  title: string;
  titleMr: string;
  wordCategory: string;
  grammarTopic: string;
  sentenceCategory: string;
};

const lessons = (level: Level, ...rows: [string, string, string, string, string, string][]): Lesson[] =>
  rows.map(([id, title, titleMr, wordCategory, grammarTopic, sentenceCategory]) => ({
    id, level, title, titleMr, wordCategory, grammarTopic, sentenceCategory,
  }));

export const LESSONS: Lesson[] = [
  ...lessons(
    'beginner',
    ['first-words', 'Your first words', 'पहिले शब्द', 'common-words', 'parts-of-speech', 'daily-conversation'],
    ['start-your-day', 'Start your day', 'दिवसाची सुरुवात', 'morning-routine', 'simple-present', 'morning-conversation'],
    ['meet-and-greet', 'Meet and greet', 'भेट आणि अभिवादन', 'greetings', 'pronouns', 'asking-questions'],
    ['my-family', 'My family', 'माझे कुटुंब', 'family-relationships', 'possessives', 'family-conversation'],
    ['food-time', 'Food time', 'जेवणाची वेळ', 'food-and-drinks', 'countable-uncountable-nouns', 'family-conversation'],
    ['around-the-house', 'Around the house', 'घरात आजूबाजूला', 'household-items', 'there-is-there-are', 'daily-conversation'],
    ['going-shopping', 'Going shopping', 'खरेदीला जाऊया', 'shopping', 'articles', 'shopping-conversation'],
    ['what-time-is-it', 'Time and dates', 'वेळ आणि तारखा', 'time-and-dates', 'prepositions-of-time', 'daily-conversation'],
    ['getting-around', 'Getting around', 'ये-जा करणे', 'transportation', 'prepositions-of-place', 'travel-conversation'],
    ['how-do-you-feel', 'How do you feel?', 'तुम्हाला कसे वाटते?', 'feelings-and-emotions', 'adjectives', 'expressing-feelings']
  ),
  ...lessons(
    'intermediate',
    ['travel-with-confidence', 'Travel with confidence', 'आत्मविश्वासाने प्रवास', 'travel', 'going-to-future', 'travel-conversation'],
    ['staying-healthy', 'Staying healthy', 'निरोगी राहणे', 'health-and-fitness', 'modal-verbs', 'giving-suggestions'],
    ['making-plans', 'Making plans', 'बेत ठरवणे', 'making-plans', 'question-formation', 'friends-conversation'],
    ['office-basics', 'Office basics', 'ऑफिसची मूलतत्त्वे', 'office-communication', 'wh-questions', 'office-conversation'],
    ['better-emails', 'Write better emails', 'चांगले ईमेल लिहा', 'emails', 'punctuation-capitalization', 'making-requests'],
    ['join-the-meeting', 'Join the meeting', 'मीटिंगमध्ये सहभाग', 'meetings', 'present-continuous', 'meeting-conversation'],
    ['meet-the-deadline', 'Meet the deadline', 'वेळेत काम पूर्ण करा', 'deadlines', 'present-perfect', 'phone-conversation'],
    ['introduce-yourself', 'Introduce yourself', 'स्वतःची ओळख करून द्या', 'self-introduction', 'present-perfect-continuous', 'professional-communication'],
    ['talk-about-experience', 'Talk about your experience', 'तुमचा अनुभव सांगा', 'experience', 'simple-past', 'professional-communication'],
    ['everyday-phrasal-verbs', 'Everyday phrasal verbs', 'रोजचे फ्रेजल व्हर्ब्ज', 'phrasal-verbs', 'gerunds', 'friends-conversation']
  ),
  ...lessons(
    'advanced',
    ['lead-a-team', 'Lead a team', 'टीमचे नेतृत्व करा', 'leadership', 'conditional-sentences', 'meeting-conversation'],
    ['win-the-client', 'Win the client', 'ग्राहकाचा विश्वास जिंका', 'client-communication', 'active-passive-voice', 'professional-communication'],
    ['explain-your-project', 'Explain your project', 'तुमचा प्रोजेक्ट समजावा', 'project-explanation', 'relative-clauses', 'professional-communication'],
    ['talk-tech', 'Talk about technology', 'तंत्रज्ञानाबद्दल बोला', 'software-development', 'past-perfect', 'office-conversation'],
    ['salary-talk', 'Talk about salary', 'पगाराबद्दल बोला', 'salary', 'direct-indirect-speech', 'making-requests'],
    ['business-english', 'Business English', 'बिझनेस इंग्रजी', 'business-english', 'comparatives-superlatives', 'agreeing-disagreeing'],
    ['speak-with-idioms', 'Speak with idioms', 'वाक्प्रचार वापरा', 'idioms', 'question-tags', 'friends-conversation'],
    ['confusing-words', 'Never confuse these words', 'या शब्दांत गोंधळू नका', 'confused-words', 'subject-verb-agreement', 'agreeing-disagreeing']
  ),
];
