export type SpokenLanguage = 'en' | 'mr';
type VoiceInfo = Pick<SpeechSynthesisVoice, 'name' | 'lang'>;

// Browsers don't say whether a voice is a woman's, so the ones on common devices are known by name.
// Each list is tried in its order. Edge writes the Marathi and Hindi names in Devanagari.
const ENGLISH_VOICES = ['veena', 'heera', 'neerja', 'isha', 'aashi', 'ananya', 'kavya', 'sangeeta'];
const MARATHI_VOICES = ['aarohi', 'आरोही', 'swara', 'स्वरा', 'kalpana', 'कल्पना'];
const HINDI_VOICES = ['swara', 'स्वरा', 'google हिन्दी', 'kalpana', 'कल्पना', 'lekha', 'kanya', 'ananya', 'aarti', 'kavya'];
const OTHER_ENGLISH_VOICES = ['zira', 'aria', 'jenny', 'samantha', 'google uk english female', 'hazel', 'susan', 'karen', 'moira'];
const MEN = /ravi|rishi|prabhat|aarav|arjun|kunal|rehaan|hemant|madhur|मधुर|manohar|मनोहर|\bmale\b|david|mark/;

/** An Indian woman's voice, or the closest this device has. Always the same one on the same device. */
export function chooseVoice<T extends VoiceInfo>(voices: T[], language: SpokenLanguage): T | undefined {
  const inLanguage = (code: string) => voices.filter(({ lang }) => lang.toLowerCase().replace('_', '-').startsWith(code));
  const named = (from: T[], names: string[]) => {
    for (const name of names) {
      const found = from.find((voice) => voice.name.toLowerCase().includes(name));
      if (found) return found;
    }
  };
  // Phones often give no name, only "English India" or "Marathi India"; that is usually a woman's voice.
  const notAMan = (from: T[]) => from.find(({ name }) => !MEN.test(name.toLowerCase()));
  const hindi = inLanguage('hi');

  if (language === 'mr') {
    const marathi = inLanguage('mr');
    // Hindi voices read Marathi too, as both use Devanagari. English ones can't.
    return named([...marathi, ...hindi], MARATHI_VOICES) ?? notAMan(marathi) ?? named(hindi, HINDI_VOICES) ?? notAMan(hindi) ?? marathi[0] ?? hindi[0];
  }
  const english = inLanguage('en-in');
  return named(english, ENGLISH_VOICES) ?? notAMan(english) ?? named(hindi, HINDI_VOICES) ?? named(inLanguage('en'), OTHER_ENGLISH_VOICES) ?? english[0];
}

/** For useSyncExternalStore: browsers load their voices in the background. */
export function onVoicesChange(listener: () => void) {
  if (!('speechSynthesis' in window)) return () => {};
  window.speechSynthesis.addEventListener('voiceschanged', listener);
  return () => window.speechSynthesis.removeEventListener('voiceschanged', listener);
}

/** English always works where speech does. Marathi needs a voice that can read Devanagari. */
export const canSpeak = (language: SpokenLanguage) =>
  'speechSynthesis' in window && (language === 'en' || chooseVoice(window.speechSynthesis.getVoices(), 'mr') !== undefined);

let stopWaiting = () => {};

/** Reads text aloud. Anything still being read stops first. */
export function speak(text: string, language: SpokenLanguage) {
  const synth = window.speechSynthesis;
  stopWaiting();
  synth.cancel();

  const start = () => {
    stopWaiting();
    // Two meanings are written "a / b": a short pause instead of the word "slash".
    const speech = new SpeechSynthesisUtterance(text.replaceAll(' / ', ', '));
    const voice = chooseVoice(synth.getVoices(), language);
    if (voice) speech.voice = voice;
    speech.lang = voice?.lang ?? `${language}-IN`;
    speech.rate = 0.9;
    synth.speak(speech);
  };

  // Without the list of voices, the first word would be read by the default one.
  if (synth.getVoices().length > 0) return start();
  const timer = setTimeout(start, 1500);
  synth.addEventListener('voiceschanged', start);
  stopWaiting = () => {
    clearTimeout(timer);
    synth.removeEventListener('voiceschanged', start);
    stopWaiting = () => {};
  };
}
