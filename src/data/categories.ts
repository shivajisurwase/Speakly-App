import type { Category, Subcategory } from '@/types/learning';

/** `[id, English name, Marathi name]`, so the lists below stay readable. */
const list = (...rows: [string, string, string][]): Subcategory[] => rows.map(([id, name, nameMr]) => ({ id, name, nameMr }));

/** Vocabulary. Each id is used in `category` of the words in words.json. */
export const CATEGORIES: Category[] = [
  {
    id: 'daily-life',
    name: 'Daily Life',
    nameMr: 'दैनंदिन जीवन',
    subcategories: list(
      ['common-words', 'Common daily words', 'रोजचे सामान्य शब्द'],
      ['morning-routine', 'Morning routine', 'सकाळची दिनचर्या'],
      ['food-and-drinks', 'Food and drinks', 'खाणे-पिणे'],
      ['shopping', 'Shopping', 'खरेदी'],
      ['travel', 'Travel', 'प्रवास'],
      ['transportation', 'Transportation', 'वाहतूक'],
      ['time-and-dates', 'Time and dates', 'वेळ आणि तारखा'],
      ['weather', 'Weather', 'हवामान'],
      ['health-and-fitness', 'Health and fitness', 'आरोग्य आणि तंदुरुस्ती']
    ),
  },
  {
    id: 'family-home',
    name: 'Family and Home',
    nameMr: 'कुटुंब आणि घर',
    subcategories: list(
      ['family-relationships', 'Family relationships', 'नातेसंबंध'],
      ['household-items', 'Household items', 'घरातील वस्तू'],
      ['kitchen', 'Kitchen vocabulary', 'स्वयंपाकघर'],
      ['cleaning', 'Cleaning', 'साफसफाई'],
      ['home-activities', 'Home activities', 'घरातील कामे'],
      ['family-conversations', 'Family conversations', 'कौटुंबिक संवाद']
    ),
  },
  {
    id: 'friends-social',
    name: 'Friends and Social Life',
    nameMr: 'मित्र आणि सामाजिक जीवन',
    subcategories: list(
      ['talking-with-friends', 'Talking with friends', 'मित्रांशी गप्पा'],
      ['making-plans', 'Making plans', 'बेत ठरवणे'],
      ['invitations', 'Invitations', 'आमंत्रणे'],
      ['greetings', 'Greetings', 'अभिवादन'],
      ['feelings-and-emotions', 'Feelings and emotions', 'भावना'],
      ['social-media', 'Social media', 'सोशल मीडिया']
    ),
  },
  {
    id: 'office',
    name: 'Office and Professional',
    nameMr: 'ऑफिस आणि व्यावसायिक',
    subcategories: list(
      ['office-communication', 'Office communication', 'ऑफिसमधील संवाद'],
      ['meetings', 'Meetings', 'मीटिंग'],
      ['emails', 'Emails', 'ईमेल'],
      ['project-discussions', 'Project discussions', 'प्रोजेक्टवरील चर्चा'],
      ['team-communication', 'Team communication', 'टीममधील संवाद'],
      ['management', 'Management', 'व्यवस्थापन'],
      ['leadership', 'Leadership', 'नेतृत्व'],
      ['deadlines', 'Deadlines', 'कामाची मुदत'],
      ['client-communication', 'Client communication', 'ग्राहकांशी संवाद']
    ),
  },
  {
    id: 'technical',
    name: 'Technical English',
    nameMr: 'तांत्रिक इंग्रजी',
    subcategories: list(
      ['javascript', 'JavaScript', 'जावास्क्रिप्ट'],
      ['react', 'React.js', 'रिअ‍ॅक्ट'],
      ['nextjs', 'Next.js', 'नेक्स्ट जेएस'],
      ['html-css', 'HTML and CSS', 'एचटीएमएल आणि सीएसएस'],
      ['frontend', 'Frontend development', 'फ्रंटएंड डेव्हलपमेंट'],
      ['backend', 'Backend development', 'बॅकएंड डेव्हलपमेंट'],
      ['api', 'API terminology', 'एपीआय संज्ञा'],
      ['database', 'Database terminology', 'डेटाबेस संज्ञा'],
      ['software-development', 'Software development', 'सॉफ्टवेअर डेव्हलपमेंट'],
      ['git-and-deployment', 'Git and deployment', 'गिट आणि डिप्लॉयमेंट']
    ),
  },
  {
    id: 'interview',
    name: 'Interview English',
    nameMr: 'मुलाखतीचे इंग्रजी',
    subcategories: list(
      ['hr-interview', 'HR interview', 'एचआर मुलाखत'],
      ['technical-interview', 'Technical interview', 'तांत्रिक मुलाखत'],
      ['self-introduction', 'Self-introduction', 'स्वतःची ओळख'],
      ['experience', 'Explaining experience', 'अनुभव सांगणे'],
      ['project-explanation', 'Explaining a project', 'प्रोजेक्ट समजावून सांगणे'],
      ['strengths-and-weaknesses', 'Strengths and weaknesses', 'बलस्थाने आणि कमतरता'],
      ['salary', 'Salary discussions', 'पगाराबद्दल चर्चा'],
      ['job-change', 'Job change', 'नोकरी बदलणे']
    ),
  },
  {
    id: 'advanced',
    name: 'Advanced English',
    nameMr: 'प्रगत इंग्रजी',
    subcategories: list(
      ['professional-vocabulary', 'Professional vocabulary', 'व्यावसायिक शब्दसंग्रह'],
      ['business-english', 'Business English', 'बिझनेस इंग्रजी'],
      ['advanced-verbs', 'Advanced verbs', 'प्रगत क्रियापदे'],
      ['phrasal-verbs', 'Phrasal verbs', 'फ्रेजल व्हर्ब्ज'],
      ['idioms', 'Idioms', 'वाक्प्रचार'],
      ['synonyms', 'Synonyms', 'समानार्थी शब्द'],
      ['antonyms', 'Antonyms', 'विरुद्धार्थी शब्द'],
      ['confused-words', 'Commonly confused words', 'गोंधळात टाकणारे शब्द']
    ),
  },
];

export const SENTENCE_CATEGORIES = list(
  ['daily-conversation', 'Daily conversation', 'रोजचे संभाषण'],
  ['morning-conversation', 'Morning conversation', 'सकाळचे संभाषण'],
  ['family-conversation', 'Family conversation', 'कुटुंबातील संभाषण'],
  ['friends-conversation', 'Talking with friends', 'मित्रांशी संभाषण'],
  ['office-conversation', 'Office conversation', 'ऑफिसमधील संभाषण'],
  ['meeting-conversation', 'Meeting conversation', 'मीटिंगमधील संभाषण'],
  ['phone-conversation', 'Phone conversation', 'फोनवरील संभाषण'],
  ['shopping-conversation', 'Shopping conversation', 'खरेदी करतानाचे संभाषण'],
  ['travel-conversation', 'Travel conversation', 'प्रवासातील संभाषण'],
  ['asking-questions', 'Asking questions', 'प्रश्न विचारणे'],
  ['giving-suggestions', 'Giving suggestions', 'सूचना देणे'],
  ['making-requests', 'Requesting something', 'विनंती करणे'],
  ['agreeing-disagreeing', 'Agreeing and disagreeing', 'सहमती आणि असहमती'],
  ['expressing-feelings', 'Expressing feelings', 'भावना व्यक्त करणे'],
  ['professional-communication', 'Professional communication', 'व्यावसायिक संवाद'],
  ['greetings-politeness', 'Greetings and politeness', 'अभिवादन आणि सौजन्य'],
  ['home-housework', 'Home and housework', 'घर आणि घरकाम'],
  ['food-restaurant', 'Food and restaurant', 'जेवण आणि हॉटेल'],
  ['time-weather', 'Time and weather', 'वेळ आणि हवामान'],
  ['health-doctor', 'Health and doctor', 'आरोग्य आणि डॉक्टर'],
  ['bank-money', 'Bank and money', 'बँक आणि पैसे'],
  ['school-education', 'School and education', 'शाळा आणि शिक्षण'],
  ['directions-transport', 'Directions and transport', 'रस्ता आणि वाहतूक'],
  ['emergency-help', 'Emergency and help', 'आपत्कालीन मदत'],
  ['hobbies-entertainment', 'Hobbies and entertainment', 'छंद आणि मनोरंजन']
);

export const INTERVIEW_CATEGORIES = list(
  ['self-introduction', 'Self-introduction', 'स्वतःची ओळख'],
  ['about-yourself', 'Tell me about yourself', 'तुमच्याबद्दल सांगा'],
  ['current-project', 'Your current project', 'सध्याचा प्रोजेक्ट'],
  ['responsibilities', 'Your responsibilities', 'जबाबदाऱ्या'],
  ['experience', 'Your experience', 'अनुभव'],
  ['strengths-weaknesses', 'Strengths and weaknesses', 'बलस्थाने आणि कमतरता'],
  ['job-change', 'Why change your job?', 'नोकरी का बदलायची?'],
  ['why-hire-you', 'Why should we hire you?', 'तुम्हालाच का निवडावे?'],
  ['salary-expectations', 'Salary expectations', 'पगाराची अपेक्षा'],
  ['team-handling', 'Team handling', 'टीम सांभाळणे'],
  ['problem-solving', 'Problem solving', 'समस्या सोडवणे'],
  ['technical-discussion', 'Technical discussion', 'तांत्रिक चर्चा'],
  ['hr-communication', 'HR communication', 'एचआरशी संवाद']
);
