import type { GrammarTopic } from '@/types/learning';

export const sentenceGrammar: GrammarTopic[] = [
  {
    id: 'sentence-structure',
    title: 'Sentence Structure',
    titleMr: 'वाक्यरचना',
    level: 'beginner',
    explanation:
      'An English sentence usually starts with the subject, then the verb, then the object. Place and time normally come at the end. The order is important because it shows who does the action.',
    explanationMr:
      'मराठीत क्रियापद साधारणपणे वाक्याच्या शेवटी येते: "मी चहा पितो." इंग्रजीत मात्र क्रियापद कर्त्यानंतर लगेच येते: "I drink tea." मराठीत विभक्ती प्रत्ययांमुळे कर्ता आणि कर्म ओळखता येतात, पण इंग्रजीत ते शब्दांच्या क्रमावरून कळतात.',
    rules: [
      { en: 'Put the subject first, then the verb, then the object.', mr: 'आधी कर्ता, मग क्रियापद आणि त्यानंतर कर्म लिहा.' },
      { en: 'Every full sentence needs a subject and a verb.', mr: 'प्रत्येक पूर्ण वाक्यात कर्ता आणि क्रियापद असावे लागते.' },
      { en: 'Place usually comes before time at the end of the sentence.', mr: 'वाक्याच्या शेवटी साधारणपणे आधी स्थळ आणि मग वेळ येते.' },
      { en: 'Use "it" as the subject for weather, time and distance.', mr: 'हवामान, वेळ आणि अंतर सांगताना "it" हा कर्ता वापरा.' },
    ],
    structure: ['Subject + verb + object', 'Subject + verb + object + place + time', 'Subject + be + adjective / noun'],
    positive: [
      { en: 'My sister teaches maths at a school.', mr: 'माझी बहीण शाळेत गणित शिकवते.' },
      { en: 'We met our friends at the station yesterday.', mr: 'आम्ही काल स्टेशनवर आमच्या मित्रांना भेटलो.' },
      { en: 'It is very hot today.', mr: 'आज खूप गरम आहे.' },
    ],
    negative: [
      { en: 'My father does not drink coffee at night.', mr: 'माझे बाबा रात्री कॉफी पीत नाहीत.' },
      { en: 'The children did not finish their homework.', mr: 'मुलांनी त्यांचा गृहपाठ पूर्ण केला नाही.' },
    ],
    questions: [
      { en: 'Do you take the bus to work every day?', mr: 'तुम्ही रोज बसने कामावर जाता का?' },
      { en: 'Did Rahul send the report this morning?', mr: 'राहुलने आज सकाळी रिपोर्ट पाठवला का?' },
    ],
    mistakes: [
      { wrong: 'I tea drink every morning.', right: 'I drink tea every morning.', reasonMr: 'मराठीप्रमाणे कर्म आधी घेतले आहे. इंग्रजीत क्रियापद कर्मापूर्वी येते.' },
      { wrong: 'Is raining outside.', right: 'It is raining outside.', reasonMr: 'मराठीत "बाहेर पाऊस पडतोय" असे म्हणतो, पण इंग्रजीत इथे "it" हा कर्ता लागतोच.' },
      { wrong: 'I very much like this song.', right: 'I like this song very much.', reasonMr: 'मराठीत "खूप" क्रियापदाच्या आधी येते, पण इंग्रजीत "very much" साधारणपणे कर्मानंतर येते.' },
    ],
    exercises: [
      { prompt: 'Put the words in order: cricket / play / the boys / on Sunday', answer: 'The boys play cricket on Sunday.' },
      { prompt: 'Correct the sentence: She a letter wrote.', answer: 'She wrote a letter.' },
      { prompt: 'Translate into English: मी ऑफिसमध्ये जेवतो.', answer: 'I have lunch at the office.' },
      { prompt: 'Add the missing subject: ___ is ten o’clock now.', answer: 'It is ten o’clock now.' },
    ],
    quiz: [
      {
        question: 'Which sentence has the correct word order?',
        options: ['She vegetables buys at the market.', 'Buys she vegetables at the market.', 'She buys vegetables at the market.', 'She at the market vegetables buys.'],
        answer: 2,
        explanationMr: 'योग्य क्रम असा आहे: कर्ता (She) + क्रियापद (buys) + कर्म (vegetables) + स्थळ (at the market).',
      },
      {
        question: 'Choose the correct word: ___ is five kilometres from here to the airport.',
        options: ['It', 'There', 'This', 'Here'],
        answer: 0,
        explanationMr: 'अंतर सांगताना इंग्रजीत "it" हा कर्ता वापरतात.',
      },
      {
        question: 'In "Amit repaired the old bicycle", what is the object?',
        options: ['Amit', 'repaired', 'old', 'the old bicycle'],
        answer: 3,
        explanationMr: 'अमितने काय दुरुस्त केले? जुनी सायकल. म्हणून "the old bicycle" हे कर्म आहे.',
      },
    ],
  },
  {
    id: 'subject-verb-agreement',
    title: 'Subject-Verb Agreement',
    titleMr: 'कर्ता आणि क्रियापदाचा मेळ',
    level: 'beginner',
    explanation:
      'The verb must match its subject. A singular subject takes a singular verb, and a plural subject takes a plural verb. In the simple present, we add -s or -es to the verb after he, she, it or a singular noun.',
    explanationMr:
      'मराठीत क्रियापद लिंग आणि वचनानुसार बदलते: "तो जातो, ती जाते, ते जातात." इंग्रजीत लिंगानुसार बदल होत नाही; "he goes" आणि "she goes" सारखेच असते. साध्या वर्तमानकाळात he, she, it किंवा एकवचनी नाम असेल तर क्रियापदाला -s किंवा -es लावतात.',
    rules: [
      { en: 'Add -s or -es to the verb after he, she, it and singular nouns.', mr: 'he, she, it आणि एकवचनी नामानंतर क्रियापदाला -s किंवा -es लावा.' },
      { en: 'Use the base verb after I, you, we, they and plural nouns.', mr: 'I, you, we, they आणि अनेकवचनी नामानंतर क्रियापदाचे मूळ रूप वापरा.' },
      { en: 'Everyone, someone, nobody and each take a singular verb.', mr: 'everyone, someone, nobody आणि each यांच्यानंतर एकवचनी क्रियापद येते.' },
      { en: 'Two subjects joined by "and" usually take a plural verb.', mr: '"and" ने जोडलेल्या दोन कर्त्यांसाठी साधारणपणे अनेकवचनी क्रियापद वापरतात.' },
      { en: 'In "one of the + plural noun", the verb is singular.', mr: '"one of the + अनेकवचनी नाम" या रचनेत क्रियापद एकवचनी असते.' },
    ],
    structure: ['He / She / It / singular noun + verb-s', 'I / You / We / They / plural noun + base verb', 'One of the + plural noun + singular verb'],
    positive: [
      { en: 'My mother works in a bank.', mr: 'माझी आई बँकेत काम करते.' },
      { en: 'Everyone is ready for the meeting.', mr: 'मीटिंगसाठी सगळे तयार आहेत.' },
      { en: 'Neha and Priya live in the same building.', mr: 'नेहा आणि प्रिया एकाच इमारतीत राहतात.' },
    ],
    negative: [
      { en: 'He does not eat spicy food.', mr: 'तो तिखट पदार्थ खात नाही.' },
      { en: 'These shoes do not fit me.', mr: 'हे बूट मला बसत नाहीत.' },
      { en: 'Nobody knows the answer.', mr: 'कोणालाच उत्तर माहीत नाही.' },
    ],
    questions: [
      { en: 'Does your brother play the guitar?', mr: 'तुझा भाऊ गिटार वाजवतो का?' },
      { en: 'Are the documents on your desk?', mr: 'कागदपत्रे तुमच्या डेस्कवर आहेत का?' },
    ],
    mistakes: [
      { wrong: 'She go to college by train.', right: 'She goes to college by train.', reasonMr: 'कर्ता "she" असल्यामुळे साध्या वर्तमानकाळात "go" ऐवजी "goes" वापरावे लागते.' },
      { wrong: 'Everyone are waiting outside.', right: 'Everyone is waiting outside.', reasonMr: 'मराठीत "सगळे वाट पाहत आहेत" हे अनेकवचन आहे, पण इंग्रजीत "everyone" सोबत एकवचनी क्रियापद येते.' },
      { wrong: 'One of my friend live in Nashik.', right: 'One of my friends lives in Nashik.', reasonMr: '"one of my" नंतर नाम अनेकवचनी (friends) आणि क्रियापद एकवचनी (lives) असते.' },
    ],
    exercises: [
      { prompt: 'Fill in the blank with the simple present of "watch": My grandfather ___ the news every evening.', answer: 'watches' },
      { prompt: 'Choose is or are: The keys ___ in my bag.', answer: 'are' },
      { prompt: 'Correct the sentence: Each student have a tablet.', answer: 'Each student has a tablet.' },
      { prompt: 'Rewrite with "He": I finish work at six.', answer: 'He finishes work at six.' },
    ],
    quiz: [
      {
        question: 'One of the lifts ___ not working.',
        options: ['are', 'is', 'were', 'have'],
        answer: 1,
        explanationMr: 'इथे मुख्य कर्ता "one" हा एकवचनी आहे, म्हणून "is" येते.',
      },
      {
        question: 'My parents ___ in a small village.',
        options: ['lives', 'is living', 'has lived', 'live'],
        answer: 3,
        explanationMr: '"My parents" हा कर्ता अनेकवचनी आहे, म्हणून क्रियापदाला -s लागत नाही.',
      },
      {
        question: 'Which sentence is correct?',
        options: ['Somebody is at the door.', 'Somebody are at the door.', 'Somebody were at the door.', 'Somebody have come to the door.'],
        answer: 0,
        explanationMr: '"Somebody" सोबत नेहमी एकवचनी क्रियापद वापरतात, म्हणून "is" बरोबर आहे.',
      },
    ],
  },
  {
    id: 'negative-sentences',
    title: 'Negative Sentences',
    titleMr: 'नकारार्थी वाक्ये',
    level: 'beginner',
    explanation:
      'We make a sentence negative by putting "not" after a helping verb or after am, is, are, was or were. If there is no helping verb, we use do not, does not or did not. The main verb after these stays in its base form.',
    explanationMr:
      'मराठीत "नाही" साधारणपणे क्रियापदानंतर, वाक्याच्या शेवटी येते: "मी जात नाही." इंग्रजीत "not" सहायक क्रियापदानंतर आणि मुख्य क्रियापदाच्या आधी येते: "I do not go." वाक्यात सहायक क्रियापद नसेल तर do, does किंवा did घ्यावे लागते.',
    rules: [
      { en: 'Put "not" after am, is, are, was, were and helping verbs such as can or will.', mr: 'am, is, are, was, were तसेच can, will यांसारख्या सहायक क्रियापदांनंतर "not" लिहा.' },
      { en: 'In the simple present, use "do not" or "does not" with the base verb.', mr: 'साध्या वर्तमानकाळात "do not" किंवा "does not" नंतर क्रियापदाचे मूळ रूप वापरा.' },
      { en: 'In the simple past, use "did not" with the base verb.', mr: 'साध्या भूतकाळात "did not" नंतर क्रियापदाचे मूळ रूप वापरा.' },
      { en: 'Do not use two negative words for one negative meaning.', mr: 'एकाच नकारासाठी दोन नकारार्थी शब्द वापरू नका.' },
    ],
    structure: ['Subject + be / helping verb + not + rest', 'Subject + do / does + not + base verb', 'Subject + did + not + base verb'],
    positive: [
      { en: 'I like loud music.', mr: 'मला मोठ्या आवाजातले संगीत आवडते.' },
      { en: 'She came to the party.', mr: 'ती पार्टीला आली.' },
      { en: 'He can drive a truck.', mr: 'त्याला ट्रक चालवता येतो.' },
    ],
    negative: [
      { en: 'I do not like loud music.', mr: 'मला मोठ्या आवाजातले संगीत आवडत नाही.' },
      { en: 'She did not come to the party.', mr: 'ती पार्टीला आली नाही.' },
      { en: 'He cannot drive a truck.', mr: 'त्याला ट्रक चालवता येत नाही.' },
    ],
    questions: [
      { en: "Don't you want some water?", mr: 'तुला पाणी नको का?' },
      { en: "Isn't this your umbrella?", mr: 'ही तुमची छत्री नाही का?' },
      { en: "Why didn't you call me?", mr: 'तू मला फोन का केला नाहीस?' },
    ],
    mistakes: [
      { wrong: 'I not understand this question.', right: 'I do not understand this question.', reasonMr: 'मराठीत फक्त "नाही" पुरेसे असते, पण इंग्रजीत "not" आधी "do" हे सहायक क्रियापद लागते.' },
      { wrong: 'She did not went to school.', right: 'She did not go to school.', reasonMr: '"did" मधूनच भूतकाळ कळतो, म्हणून त्यानंतर "went" नाही तर "go" हे मूळ रूप येते.' },
      { wrong: "I don't know nothing about it.", right: "I don't know anything about it.", reasonMr: 'मराठीत "काहीच माहीत नाही" असे म्हणतो, पण इंग्रजीत "not" सोबत "nothing" ऐवजी "anything" वापरतात.' },
    ],
    exercises: [
      { prompt: 'Make it negative: The shop opens on Sunday.', answer: 'The shop does not open on Sunday.' },
      { prompt: 'Make it negative: They are at home.', answer: 'They are not at home.' },
      { prompt: 'Make it negative: We watched the match.', answer: 'We did not watch the match.' },
      { prompt: 'Correct the sentence: He do not eats meat.', answer: 'He does not eat meat.' },
    ],
    quiz: [
      {
        question: 'He ___ his phone at work.',
        options: ['not uses', 'does not uses', 'do not use', 'does not use'],
        answer: 3,
        explanationMr: '"He" सोबत "does not" येते आणि त्यानंतर "use" हे मूळ रूप वापरतात.',
      },
      {
        question: 'Choose the negative of "I saw your message."',
        options: ['I did not saw your message.', 'I did not see your message.', 'I not saw your message.', 'I was not see your message.'],
        answer: 1,
        explanationMr: 'साध्या भूतकाळात "did not" नंतर "see" हे मूळ रूप येते.',
      },
      {
        question: 'There is ___ in the fridge. It is empty.',
        options: ['anything', 'something', 'nothing', 'everything'],
        answer: 2,
        explanationMr: 'वाक्यात "not" नाही आणि फ्रिज रिकामा आहे, म्हणून "nothing" (काहीच नाही) बरोबर आहे.',
      },
    ],
  },
  {
    id: 'question-formation',
    title: 'Question Formation',
    titleMr: 'प्रश्न तयार करणे',
    level: 'beginner',
    explanation:
      'In a yes/no question, the helping verb comes before the subject. If there is no helping verb, we start with do, does or did. We answer these questions with yes or no.',
    explanationMr:
      'मराठीत वाक्याच्या शेवटी "का" लावला की प्रश्न तयार होतो: "तू येणार आहेस का?" इंग्रजीत "का" साठी वेगळा शब्द नसतो; त्याऐवजी सहायक क्रियापद कर्त्याच्या आधी येते: "Are you coming?" सहायक क्रियापद नसेल तर वाक्याची सुरुवात Do, Does किंवा Did ने करतात.',
    rules: [
      { en: 'Move am, is, are, was, were, can or will before the subject.', mr: 'am, is, are, was, were, can किंवा will कर्त्याच्या आधी आणा.' },
      { en: 'Use do or does for simple present questions and did for simple past questions.', mr: 'साध्या वर्तमानकाळातील प्रश्नांसाठी do किंवा does, तर साध्या भूतकाळातील प्रश्नांसाठी did वापरा.' },
      { en: 'After do, does and did, use the base verb.', mr: 'do, does आणि did वापरल्यावर मुख्य क्रियापद मूळ रूपात ठेवा.' },
      { en: 'Repeat the helping verb in a short answer: Yes, I do. / No, I don’t.', mr: 'छोट्या उत्तरात तेच सहायक क्रियापद पुन्हा वापरा: Yes, I do. / No, I don’t.' },
    ],
    structure: ['Am / Is / Are / Was / Were + subject + rest?', 'Do / Does / Did + subject + base verb?', 'Can / Will / Should + subject + base verb?', 'Have / Has + subject + past participle?'],
    positive: [
      { en: 'You speak English at work.', mr: 'तुम्ही कामावर इंग्रजी बोलता.' },
      { en: 'The train is late.', mr: 'ट्रेनला उशीर झाला आहे.' },
      { en: 'Sameer has paid the bill.', mr: 'समीरने बिल भरले आहे.' },
    ],
    negative: [
      { en: 'You do not speak English at work.', mr: 'तुम्ही कामावर इंग्रजी बोलत नाही.' },
      { en: 'Sameer has not paid the bill.', mr: 'समीरने बिल भरलेले नाही.' },
    ],
    questions: [
      { en: 'Do you speak English at work?', mr: 'तुम्ही कामावर इंग्रजी बोलता का?' },
      { en: 'Is the train late?', mr: 'ट्रेनला उशीर झाला आहे का?' },
      { en: 'Has Sameer paid the bill?', mr: 'समीरने बिल भरले आहे का?' },
    ],
    mistakes: [
      { wrong: 'You are coming with us?', right: 'Are you coming with us?', reasonMr: 'मराठीत शब्दांचा क्रम तसाच राहतो, पण इंग्रजी प्रश्नात "are" कर्त्याच्या आधी येते.' },
      { wrong: 'Did you completed the work?', right: 'Did you complete the work?', reasonMr: '"Did" मध्येच भूतकाळ आहे, म्हणून त्यानंतर "complete" हे मूळ रूप वापरावे.' },
      { wrong: 'Do she work here?', right: 'Does she work here?', reasonMr: 'कर्ता "she" असेल तर "do" ऐवजी "does" वापरतात.' },
    ],
    exercises: [
      { prompt: 'Make a yes/no question: They live near the school.', answer: 'Do they live near the school?' },
      { prompt: 'Make a yes/no question: She can swim.', answer: 'Can she swim?' },
      { prompt: 'Make a yes/no question: He bought a new laptop.', answer: 'Did he buy a new laptop?' },
      { prompt: 'Translate into English: तुला भूक लागली आहे का?', answer: 'Are you hungry?' },
    ],
    quiz: [
      {
        question: '___ your uncle live in Kolhapur?',
        options: ['Does', 'Do', 'Is', 'Are'],
        answer: 0,
        explanationMr: '"Your uncle" हा एकवचनी कर्ता आहे आणि "live" हे मूळ रूप आहे, म्हणून "Does" येते.',
      },
      {
        question: 'Which question is correct?',
        options: ['Did they went home?', 'They did go home?', 'Did they go home?', 'Do they went home?'],
        answer: 2,
        explanationMr: '"Did" + कर्ता + मूळ क्रियापद ही रचना बरोबर आहे.',
      },
      {
        question: 'Choose the correct short answer: Can you ride a bike?',
        options: ['Yes, I do.', 'Yes, I can.', 'Yes, I am.', 'Yes, I ride.'],
        answer: 1,
        explanationMr: 'प्रश्नात "can" आहे, म्हणून छोट्या उत्तरातही "can" वापरतात.',
      },
    ],
  },
  {
    id: 'wh-questions',
    title: 'Wh- Questions',
    titleMr: 'Wh- प्रश्न (काय, कोण, कुठे, कधी, का, कसे)',
    level: 'beginner',
    explanation:
      'We use what, who, where, when, why, which and how to ask for information. The question word comes first, then the helping verb, then the subject. We do not answer these questions with yes or no.',
    explanationMr:
      'मराठीत प्रश्नार्थक शब्द बहुतेक वेळा क्रियापदाजवळ येतो: "तू कुठे राहतोस?" इंग्रजीत तो वाक्याच्या सुरुवातीला येतो आणि त्यानंतर सहायक क्रियापद लागते: "Where do you live?" अशा प्रश्नांचे उत्तर "हो" किंवा "नाही" असे नसून त्यात माहिती द्यावी लागते.',
    rules: [
      { en: 'Start the question with the question word.', mr: 'प्रश्नाची सुरुवात प्रश्नार्थक शब्दाने करा.' },
      { en: 'Put the helping verb between the question word and the subject.', mr: 'प्रश्नार्थक शब्द आणि कर्ता यांच्यामध्ये सहायक क्रियापद ठेवा.' },
      { en: 'When who or what is the subject, do not use do, does or did.', mr: 'who किंवा what हाच कर्ता असेल तर do, does किंवा did वापरू नका.' },
      { en: 'Use "how many" with things you can count and "how much" with things you cannot count.', mr: 'मोजता येणाऱ्या गोष्टींसाठी "how many" आणि मोजता न येणाऱ्या गोष्टींसाठी "how much" वापरा.' },
    ],
    structure: ['Wh- word + do / does / did + subject + base verb?', 'Wh- word + be + subject + rest?', 'Who / What (subject) + verb + rest?'],
    positive: [
      { en: 'I know where she lives.', mr: 'ती कुठे राहते हे मला माहीत आहे.' },
      { en: 'Tell me what you need.', mr: 'तुला काय हवे आहे ते मला सांग.' },
      { en: 'He explained how the machine works.', mr: 'मशीन कसे चालते हे त्याने समजावून सांगितले.' },
    ],
    negative: [
      { en: "Why don't you take a break?", mr: 'तू थोडी विश्रांती का घेत नाहीस?' },
      { en: "Who didn't sign the form?", mr: 'फॉर्मवर कोणी सही केली नाही?' },
      { en: "I don't know when the bus leaves.", mr: 'बस कधी सुटते हे मला माहीत नाही.' },
    ],
    questions: [
      { en: 'Where do you live?', mr: 'तुम्ही कुठे राहता?' },
      { en: 'What time does the film start?', mr: 'चित्रपट किती वाजता सुरू होतो?' },
      { en: 'Who called you last night?', mr: 'काल रात्री तुला कोणी फोन केला?' },
    ],
    mistakes: [
      { wrong: 'Where you are going?', right: 'Where are you going?', reasonMr: 'प्रश्नात "are" हे सहायक क्रियापद "you" या कर्त्याच्या आधी यायला हवे.' },
      { wrong: 'What means this word?', right: 'What does this word mean?', reasonMr: 'मुख्य क्रियापदाचा प्रश्न करताना "does" लागते आणि "mean" मूळ रूपात शेवटी येते.' },
      { wrong: 'What is your good name?', right: 'What is your name?', reasonMr: '"good name" हे "शुभ नाव" याचे शब्दशः भाषांतर आहे. इंग्रजीत फक्त "your name" असे म्हणतात.' },
    ],
    exercises: [
      { prompt: 'Fill in the question word: ___ is your birthday? It is in June.', answer: 'When' },
      { prompt: 'Ask a question about the place: She works in a hospital.', answer: 'Where does she work?' },
      { prompt: 'Correct the sentence: Why he is angry?', answer: 'Why is he angry?' },
      { prompt: 'Translate into English: तुम्ही ऑफिसला कसे जाता?', answer: 'How do you go to the office?' },
    ],
    quiz: [
      {
        question: '___ sugar do you take in your tea?',
        options: ['How many', 'How long', 'How often', 'How much'],
        answer: 3,
        explanationMr: '"Sugar" हे इंग्रजीत न मोजता येणारे नाम आहे, म्हणून "how much" वापरतात.',
      },
      {
        question: 'Which question is correct?',
        options: ['Who does teach you music?', 'Who teaches you music?', 'Who you teaches music?', 'Who do teaches you music?'],
        answer: 1,
        explanationMr: 'इथे "who" हाच कर्ता आहे, म्हणून "does" न वापरता थेट "teaches" येते.',
      },
      {
        question: '"___ are you late?" "Because I missed the bus."',
        options: ['Why', 'When', 'Where', 'Which'],
        answer: 0,
        explanationMr: 'उत्तरात "because" ने कारण सांगितले आहे, म्हणून प्रश्न "Why" (का) ने सुरू होतो.',
      },
    ],
  },
  {
    id: 'question-tags',
    title: 'Question Tags',
    titleMr: 'वाक्याच्या शेवटचे छोटे प्रश्न (Question Tags)',
    level: 'intermediate',
    explanation:
      'A question tag is a short question at the end of a sentence. We use it to check information or to ask someone to agree. A positive sentence takes a negative tag, and a negative sentence takes a positive tag.',
    explanationMr:
      'मराठीत आपण कोणत्याही वाक्याच्या शेवटी "ना?" किंवा "बरोबर ना?" असे म्हणतो आणि ते कधीच बदलत नाही. इंग्रजीत मात्र tag हा वाक्यातील सहायक क्रियापद, काळ आणि कर्त्यानुसार बदलतो. वाक्य होकारार्थी असेल तर tag नकारार्थी असतो आणि वाक्य नकारार्थी असेल तर tag होकारार्थी असतो.',
    rules: [
      { en: 'Use the same helping verb in the tag as in the sentence.', mr: 'वाक्यात असलेले सहायक क्रियापदच tag मध्ये वापरा.' },
      { en: 'If there is no helping verb, use do, does or did in the tag.', mr: 'वाक्यात सहायक क्रियापद नसेल तर tag मध्ये do, does किंवा did वापरा.' },
      { en: 'Use a pronoun in the tag, not a name or a noun.', mr: 'Tag मध्ये नाव किंवा नाम न वापरता सर्वनाम वापरा.' },
      { en: 'The tag for "I am" is "aren’t I?".', mr: '"I am" या वाक्यासाठी "aren’t I?" हा tag वापरतात.' },
    ],
    structure: ['Positive sentence, + helping verb + n’t + pronoun?', 'Negative sentence, + helping verb + pronoun?'],
    positive: [
      { en: "You are from Satara, aren't you?", mr: 'तुम्ही साताऱ्याचे आहात ना?' },
      { en: "She plays tennis, doesn't she?", mr: 'ती टेनिस खेळते ना?' },
      { en: "Rohan sent the email, didn't he?", mr: 'रोहनने ईमेल पाठवला ना?' },
    ],
    negative: [
      { en: "It isn't cold today, is it?", mr: 'आज थंडी नाहीये ना?' },
      { en: "You don't eat eggs, do you?", mr: 'तू अंडी खात नाहीस ना?' },
      { en: "They haven't left yet, have they?", mr: 'ते अजून निघाले नाहीत ना?' },
    ],
    questions: [
      { en: "This is your seat, isn't it?", mr: 'ही तुमची सीट आहे ना?' },
      { en: "You can't hear me, can you?", mr: 'तुम्हाला माझा आवाज ऐकू येत नाहीये ना?' },
    ],
    mistakes: [
      { wrong: "You work here, isn't it?", right: "You work here, don't you?", reasonMr: 'मराठीत "ना?" सगळीकडे चालते, पण इंग्रजीत "isn’t it?" प्रत्येक वाक्याला लावता येत नाही. इथे "you work" साठी "don’t you?" हवे.' },
      { wrong: "Meena is a nurse, isn't Meena?", right: "Meena is a nurse, isn't she?", reasonMr: 'Tag मध्ये नाव पुन्हा न वापरता "she" हे सर्वनाम वापरतात.' },
      { wrong: "He can't swim, can't he?", right: "He can't swim, can he?", reasonMr: 'वाक्य नकारार्थी असल्यामुळे tag होकारार्थी असायला हवा.' },
    ],
    exercises: [
      { prompt: 'Add a question tag: The food was good, ___?', answer: "wasn't it" },
      { prompt: 'Add a question tag: You will help me, ___?', answer: "won't you" },
      { prompt: 'Add a question tag: They did not win, ___?', answer: 'did they' },
      { prompt: "Correct the sentence: Your son likes football, isn't it?", answer: "Your son likes football, doesn't he?" },
    ],
    quiz: [
      {
        question: 'You have finished your lunch, ___?',
        options: ["didn't you", 'have you', "haven't you", "don't you"],
        answer: 2,
        explanationMr: 'वाक्यात "have" हे सहायक क्रियापद आहे आणि वाक्य होकारार्थी आहे, म्हणून tag "haven’t you" आहे.',
      },
      {
        question: "Your sister doesn't drive, ___?",
        options: ['does she', "doesn't she", 'is she', 'do she'],
        answer: 0,
        explanationMr: 'नकारार्थी वाक्यानंतर होकारार्थी tag येतो आणि "your sister" साठी "she" वापरतात.',
      },
      {
        question: 'I am on the list, ___?',
        options: ['am I', "isn't I", "don't I", "aren't I"],
        answer: 3,
        explanationMr: '"I am" ने सुरू होणाऱ्या होकारार्थी वाक्यासाठी "aren’t I" हा tag वापरतात.',
      },
    ],
  },
  {
    id: 'imperative-sentences',
    title: 'Imperative Sentences',
    titleMr: 'आज्ञार्थी वाक्ये',
    level: 'beginner',
    explanation:
      'We use imperative sentences to give orders, instructions, advice and invitations. They start with the base verb, and the subject "you" is not said. Add "please" to sound polite.',
    explanationMr:
      'मराठीत आज्ञार्थी क्रियापद ऐकणाऱ्या व्यक्तीनुसार बदलते: "बस" किंवा "बसा". इंग्रजीत दोन्हींसाठी "Sit" हेच रूप असते, म्हणून आदर दाखवण्यासाठी "please" किंवा "Could you...?" वापरतात. "you" हा कर्ता वाक्यात बोलत नाहीत.',
    rules: [
      { en: 'Start with the base form of the verb.', mr: 'वाक्याची सुरुवात क्रियापदाच्या मूळ रूपाने करा.' },
      { en: 'For a negative order, use "do not" or "don’t" before the verb.', mr: 'नकारार्थी आज्ञेसाठी क्रियापदाच्या आधी "do not" किंवा "don’t" वापरा.' },
      { en: 'Use "please" to make an order polite.', mr: 'आज्ञा नम्रपणे सांगण्यासाठी "please" वापरा.' },
      { en: 'Use "let’s" to suggest doing something together.', mr: 'एकत्र काहीतरी करूया असे सुचवण्यासाठी "let’s" वापरा.' },
    ],
    structure: ['Base verb + rest', 'Do not / Don’t + base verb + rest', 'Let’s + base verb + rest', 'Can / Could + you + base verb + rest?'],
    positive: [
      { en: 'Turn left at the signal.', mr: 'सिग्नलला डावीकडे वळा.' },
      { en: 'Please fill in this form.', mr: 'कृपया हा फॉर्म भरा.' },
      { en: "Let's order some food.", mr: 'चला, काहीतरी खायला मागवूया.' },
    ],
    negative: [
      { en: "Don't touch the hot pan.", mr: 'गरम कढईला हात लावू नकोस.' },
      { en: 'Please do not park here.', mr: 'कृपया इथे गाडी पार्क करू नका.' },
      { en: "Let's not waste time.", mr: 'उगाच वेळ वाया घालवायला नको.' },
    ],
    questions: [
      { en: 'Could you open the window, please?', mr: 'कृपया खिडकी उघडता का?' },
      { en: 'Pass me the salt, will you?', mr: 'मला जरा मीठ देतोस का?' },
    ],
    mistakes: [
      { wrong: 'Please to sit here.', right: 'Please sit here.', reasonMr: 'आज्ञार्थी वाक्यात "please" नंतर "to" न लावता थेट मूळ क्रियापद येते.' },
      { wrong: 'Not open this file.', right: "Don't open this file.", reasonMr: 'मराठीतील "नको/नका" साठी फक्त "not" पुरत नाही; "don’t" किंवा "do not" वापरावे लागते.' },
      { wrong: 'Open the light, please.', right: 'Turn on the light, please.', reasonMr: 'लाइट, पंखा किंवा टीव्ही सुरू करण्यासाठी इंग्रजीत "open" नाही तर "turn on" किंवा "switch on" म्हणतात.' },
    ],
    exercises: [
      { prompt: 'Make it negative: Run in the corridor.', answer: "Don't run in the corridor." },
      { prompt: 'Make an imperative: You should drink more water.', answer: 'Drink more water.' },
      { prompt: 'Correct the sentence: Please to wait outside.', answer: 'Please wait outside.' },
      { prompt: 'Translate into English using "Let’s": चला, निघूया.', answer: "Let's go." },
    ],
    quiz: [
      {
        question: 'Which sentence is an imperative?',
        options: ['You are quiet.', 'Be quiet, please.', 'Is he quiet?', 'They were quiet.'],
        answer: 1,
        explanationMr: '"Be quiet, please." हे मूळ क्रियापदाने सुरू होते आणि सूचना देते, म्हणून ते आज्ञार्थी वाक्य आहे.',
      },
      {
        question: '___ late for the interview.',
        options: ['Not be', "Don't", "Don't be", "Doesn't be"],
        answer: 2,
        explanationMr: '"late" हे विशेषण आहे, म्हणून नकारार्थी आज्ञेत "Don’t" नंतर "be" लागते.',
      },
      {
        question: "Let's ___ a cab to the station.",
        options: ['take', 'to take', 'taking', 'took'],
        answer: 0,
        explanationMr: '"Let’s" नंतर नेहमी क्रियापदाचे मूळ रूप येते.',
      },
    ],
  },
  {
    id: 'active-passive-voice',
    title: 'Active and Passive Voice',
    titleMr: 'कर्तरी आणि कर्मणी प्रयोग',
    level: 'advanced',
    explanation:
      'In the active voice, the subject does the action. In the passive voice, the subject receives the action. We use the passive when the action or the result is more important than the person who did it.',
    explanationMr:
      'Active voice मध्ये कर्ता कृती करतो, तर passive voice मध्ये ज्याच्यावर कृती होते ते वाक्याच्या सुरुवातीला येते. "The letter was posted" याचा अर्थ "पत्र पोस्ट केले गेले" असा होतो; मराठीतील "-ले गेले / -ले जाते" या रचनेशी तो जुळतो. मात्र मराठीतील "त्याने पत्र लिहिले" या वाक्याचे इंग्रजी भाषांतर active असते: "He wrote a letter."',
    rules: [
      { en: 'Make the passive with a form of "be" and the past participle.', mr: '"be" चे योग्य रूप आणि क्रियापदाचे तिसरे रूप (past participle) वापरून passive तयार करा.' },
      { en: 'The object of the active sentence becomes the subject of the passive sentence.', mr: 'Active वाक्यातील कर्म हे passive वाक्याचा कर्ता बनते.' },
      { en: 'The form of "be" shows the tense.', mr: '"be" च्या रूपावरून काळ कळतो.' },
      { en: 'Use "by" only when it is important to say who did the action.', mr: 'कृती कोणी केली हे सांगणे महत्त्वाचे असेल तरच "by" वापरा.' },
      { en: 'Verbs without an object, such as go, happen and arrive, have no passive.', mr: 'go, happen, arrive यांसारख्या अकर्मक क्रियापदांचा passive होत नाही.' },
    ],
    structure: ['Active: subject + verb + object', 'Passive (present): object + am / is / are + past participle', 'Passive (past): object + was / were + past participle', 'Passive (modal): object + will / can / must + be + past participle'],
    positive: [
      { en: 'The office is cleaned every morning.', mr: 'ऑफिस रोज सकाळी स्वच्छ केले जाते.' },
      { en: 'This bridge was built by local workers.', mr: 'हा पूल स्थानिक कामगारांकडून बांधला गेला.' },
      { en: 'The results will be announced tomorrow.', mr: 'निकाल उद्या जाहीर केला जाईल.' },
    ],
    negative: [
      { en: 'The parcel was not delivered on time.', mr: 'पार्सल वेळेवर पोहोचवले गेले नाही.' },
      { en: 'Mobile phones are not allowed in the exam hall.', mr: 'परीक्षेच्या हॉलमध्ये मोबाइल फोनला परवानगी नाही.' },
    ],
    questions: [
      { en: 'Was the window broken last night?', mr: 'काल रात्री खिडकी फोडली गेली का?' },
      { en: 'When will the road be repaired?', mr: 'रस्ता कधी दुरुस्त केला जाईल?' },
    ],
    mistakes: [
      { wrong: 'The meeting was cancel yesterday.', right: 'The meeting was cancelled yesterday.', reasonMr: 'Passive मध्ये "was" नंतर मूळ रूप नाही तर तिसरे रूप "cancelled" लागते.' },
      { wrong: 'The accident was happened at night.', right: 'The accident happened at night.', reasonMr: '"happen" हे अकर्मक क्रियापद आहे, म्हणून त्याचा passive होत नाही.' },
      { wrong: 'The cake made by my mother yesterday.', right: 'The cake was made by my mother yesterday.', reasonMr: 'मराठीत "आईने केक केला" यात वेगळे सहायक क्रियापद नसते, पण इंग्रजी passive मध्ये "was" लागतेच.' },
    ],
    exercises: [
      { prompt: 'Change to passive: The gardener waters the plants.', answer: 'The plants are watered by the gardener.' },
      { prompt: 'Change to passive: Someone stole my bicycle.', answer: 'My bicycle was stolen.' },
      { prompt: 'Change to active: The song was sung by Kavita.', answer: 'Kavita sang the song.' },
      { prompt: 'Fill in the passive of "send" with "will": The tickets ___ by email.', answer: 'will be sent' },
    ],
    quiz: [
      {
        question: 'Rice ___ in many parts of Konkan.',
        options: ['grows by', 'is growing', 'is grow', 'is grown'],
        answer: 3,
        explanationMr: 'भात पिकवला जातो, म्हणून "is" + तिसरे रूप "grown" ही passive रचना बरोबर आहे.',
      },
      {
        question: 'Choose the passive of "The manager approved my leave."',
        options: ['My leave was approved by the manager.', 'My leave is approved by the manager.', 'My leave approved by the manager.', 'My leave has approved the manager.'],
        answer: 0,
        explanationMr: '"approved" हा साधा भूतकाळ आहे, म्हणून passive मध्ये "was approved" येते.',
      },
      {
        question: 'Which sentence is in the active voice?',
        options: ['The door was locked.', 'Dinner is being cooked.', 'The dog chased the cat.', 'The files were deleted.'],
        answer: 2,
        explanationMr: '"The dog" हा कर्ता स्वतः पाठलाग करण्याची कृती करतो, म्हणून हे वाक्य active आहे.',
      },
    ],
  },
  {
    id: 'direct-indirect-speech',
    title: 'Direct and Indirect Speech',
    titleMr: 'प्रत्यक्ष आणि अप्रत्यक्ष कथन',
    level: 'advanced',
    explanation:
      'Direct speech gives the exact words of a person inside quotation marks. Indirect speech reports the same idea without quotation marks. When the reporting verb is in the past, we usually move the tense one step back and change pronouns and time words.',
    explanationMr:
      'मराठीत अप्रत्यक्ष कथनातही काळ बहुधा बदलत नाही: "ती म्हणाली की ती थकली आहे." इंग्रजीत "said" भूतकाळात असल्यामुळे पुढचे क्रियापदही साधारणपणे भूतकाळात जाते: "She said that she was tired." मराठीतील "की" साठी इंग्रजीत "that" येते आणि ते बोलताना वगळले तरी चालते.',
    rules: [
      { en: 'After a past reporting verb, change present to past: am / is to was, will to would, can to could.', mr: 'सांगणारे क्रियापद भूतकाळात असेल तर वर्तमानकाळाचा भूतकाळ करा: am / is चे was, will चे would, can चे could.' },
      { en: 'Change pronouns and time words: I to he or she, today to that day, tomorrow to the next day.', mr: 'सर्वनामे आणि वेळदर्शक शब्द बदला: I चे he किंवा she, today चे that day, tomorrow चे the next day.' },
      { en: 'Report a yes/no question with "if" or "whether" and use normal word order.', mr: 'हो/नाही प्रकारचा प्रश्न सांगताना "if" किंवा "whether" वापरा आणि शब्दांचा क्रम साध्या वाक्यासारखा ठेवा.' },
      { en: 'Report an order with told or asked + person + to + verb.', mr: 'आज्ञा सांगताना told किंवा asked + व्यक्ती + to + क्रियापद ही रचना वापरा.' },
      { en: 'You can keep the present tense for facts that are still true.', mr: 'अजूनही खऱ्या असलेल्या गोष्टींसाठी वर्तमानकाळ तसाच ठेवता येतो.' },
    ],
    structure: ['Subject + said (that) + sentence', 'Subject + told + person + (that) + sentence', 'Subject + asked + (person) + if / wh- word + subject + verb', 'Subject + told / asked + person + (not) to + base verb'],
    positive: [
      { en: 'Asha said, "I am tired."', mr: 'आशा म्हणाली, "मी थकले आहे."' },
      { en: 'Asha said that she was tired.', mr: 'आशा म्हणाली की ती थकली आहे.' },
      { en: 'The teacher told us to open our books.', mr: 'शिक्षकांनी आम्हाला पुस्तके उघडायला सांगितले.' },
    ],
    negative: [
      { en: 'Vikas said that he did not know the address.', mr: 'विकास म्हणाला की त्याला पत्ता माहीत नाही.' },
      { en: 'The doctor told me not to eat oily food.', mr: 'डॉक्टरांनी मला तेलकट पदार्थ न खाण्यास सांगितले.' },
    ],
    questions: [
      { en: 'She asked, "Where do you work?"', mr: 'तिने विचारले, "तुम्ही कुठे काम करता?"' },
      { en: 'She asked me where I worked.', mr: 'मी कुठे काम करतो, असे तिने मला विचारले.' },
      { en: 'Did he say that he would come?', mr: 'तो येईल असे तो म्हणाला का?' },
    ],
    mistakes: [
      { wrong: 'He said me that he was busy.', right: 'He told me that he was busy.', reasonMr: '"मला" असे व्यक्तीला उद्देशून सांगताना "told me" वापरतात. "said" वापरायचे असेल तर "said to me" म्हणावे लागते.' },
      { wrong: 'She asked me where was I going.', right: 'She asked me where I was going.', reasonMr: 'अप्रत्यक्ष प्रश्नात क्रम साध्या वाक्यासारखा असतो, म्हणून "I" हा कर्ता "was" च्या आधी येतो.' },
      { wrong: 'He asked that am I ready.', right: 'He asked if I was ready.', reasonMr: 'हो/नाही प्रकारच्या प्रश्नात "that" नाही तर "if" किंवा "whether" वापरतात.' },
    ],
    exercises: [
      { prompt: 'Change to indirect speech: Ravi said, "I like this city."', answer: 'Ravi said that he liked that city.' },
      { prompt: 'Change to indirect speech: She said to me, "Close the door."', answer: 'She told me to close the door.' },
      { prompt: 'Change to indirect speech: He asked me, "Do you need help?"', answer: 'He asked me if I needed help.' },
      { prompt: 'Change to direct speech: Pooja said that she would call later.', answer: 'Pooja said, "I will call later."' },
    ],
    quiz: [
      {
        question: 'Nitin said, "I can fix it." Nitin said that he ___ fix it.',
        options: ['can to', 'could', 'will', 'has'],
        answer: 1,
        explanationMr: '"said" भूतकाळात आहे, म्हणून "can" चे "could" होते.',
      },
      {
        question: 'My boss ___ me to finish the report.',
        options: ['said', 'spoke', 'told', 'talked'],
        answer: 2,
        explanationMr: 'व्यक्तीला काही करायला सांगितले हे दाखवण्यासाठी "told + व्यक्ती + to" ही रचना वापरतात.',
      },
      {
        question: 'Choose the indirect form: She asked me, "Are you married?"',
        options: ['She asked me if I was married.', 'She asked me that I was married.', 'She asked me was I married.', 'She asked me if was I married.'],
        answer: 0,
        explanationMr: 'हो/नाही प्रकारच्या प्रश्नात "if" येते आणि त्यानंतर कर्ता + क्रियापद असा क्रम असतो.',
      },
    ],
  },
  {
    id: 'conditional-sentences',
    title: 'Conditional Sentences',
    titleMr: 'संकेतार्थी वाक्ये (जर-तर)',
    level: 'advanced',
    explanation:
      'Conditional sentences say that one thing depends on another. The "if" part gives the condition and the other part gives the result. The verb forms show whether the situation is always true, possible, imaginary or already past.',
    explanationMr:
      'मराठीत आपण "जर... तर..." वापरतो. इंग्रजीत "जर" साठी "if" येते, पण "तर" साठी सहसा वेगळा शब्द वापरत नाहीत. मराठीत "पाऊस पडला तर" असे भूतकाळी रूप येते, पण इंग्रजीत शक्य असलेल्या भविष्यातील गोष्टीसाठी "if" नंतर साधा वर्तमानकाळ वापरतात: "If it rains, we will stay at home."',
    rules: [
      { en: 'Zero conditional: use the simple present in both parts for facts.', mr: 'Zero conditional: नेहमी खऱ्या असणाऱ्या गोष्टींसाठी दोन्ही भागांत साधा वर्तमानकाळ वापरा.' },
      { en: 'First conditional: use if + simple present, then will + verb, for a real possibility.', mr: 'First conditional: खरोखर शक्य असलेल्या गोष्टीसाठी if + साधा वर्तमानकाळ आणि नंतर will + क्रियापद वापरा.' },
      { en: 'Second conditional: use if + simple past, then would + verb, for an imaginary situation now.', mr: 'Second conditional: सध्याच्या काल्पनिक परिस्थितीसाठी if + साधा भूतकाळ आणि नंतर would + क्रियापद वापरा.' },
      { en: 'Third conditional: use if + had + past participle, then would have + past participle, for the past that cannot change.', mr: 'Third conditional: भूतकाळात न घडलेल्या गोष्टीसाठी if + had + तिसरे रूप आणि नंतर would have + तिसरे रूप वापरा.' },
      { en: 'Use a comma when the "if" part comes first.', mr: '"if" चा भाग आधी आला तर त्यानंतर स्वल्पविराम द्या.' },
    ],
    structure: ['If + simple present, simple present', 'If + simple present, will + base verb', 'If + simple past, would + base verb', 'If + had + past participle, would have + past participle'],
    positive: [
      { en: 'If you heat ice, it melts.', mr: 'बर्फ गरम केला तर तो वितळतो.' },
      { en: 'If I get the job, I will move to Pune.', mr: 'मला ती नोकरी मिळाली तर मी पुण्याला राहायला जाईन.' },
      { en: 'If I had more time, I would learn to paint.', mr: 'माझ्याकडे जास्त वेळ असता तर मी चित्रकला शिकलो असतो.' },
    ],
    negative: [
      { en: "If you don't hurry, you will miss the train.", mr: 'तू घाई केली नाहीस तर तुझी ट्रेन चुकेल.' },
      { en: "If we had left early, we wouldn't have been late.", mr: 'आम्ही लवकर निघालो असतो तर आम्हाला उशीर झाला नसता.' },
      { en: "I wouldn't buy that phone if I were you.", mr: 'मी तुझ्या जागी असतो तर तो फोन घेतला नसता.' },
    ],
    questions: [
      { en: 'What will you do if it rains tomorrow?', mr: 'उद्या पाऊस पडला तर तू काय करशील?' },
      { en: 'Would you help me if I asked you?', mr: 'मी तुला विचारले तर तू मला मदत करशील का?' },
    ],
    mistakes: [
      { wrong: 'If it will rain, we will cancel the trip.', right: 'If it rains, we will cancel the trip.', reasonMr: 'भविष्याबद्दल बोलत असलो तरी "if" च्या भागात "will" न वापरता साधा वर्तमानकाळ वापरतात.' },
      { wrong: 'If I would have money, I would buy a car.', right: 'If I had money, I would buy a car.', reasonMr: 'काल्पनिक परिस्थितीत "would" फक्त परिणामाच्या भागात येते; "if" च्या भागात "had" हा साधा भूतकाळ येतो.' },
      { wrong: 'If you had told me, I would come yesterday.', right: 'If you had told me, I would have come yesterday.', reasonMr: '"आलो असतो" ही भूतकाळात न घडलेली गोष्ट आहे, म्हणून "would have come" वापरावे लागते.' },
    ],
    exercises: [
      { prompt: 'Fill in the correct form of "study": If you ___ hard, you will pass.', answer: 'study' },
      { prompt: 'Fill in the correct form of "be": If I ___ rich, I would travel the world.', answer: 'were' },
      { prompt: 'Correct the sentence: If she will call, I will tell her.', answer: 'If she calls, I will tell her.' },
      { prompt: 'Complete with the third conditional of "help": If I had known, I ___ you.', answer: 'would have helped' },
    ],
    quiz: [
      {
        question: 'If you ___ water to 100°C at sea level, it boils.',
        options: ['will heat', 'heated', 'would heat', 'heat'],
        answer: 3,
        explanationMr: 'हे नेहमी खरे असणारे तथ्य आहे, म्हणून दोन्ही भागांत साधा वर्तमानकाळ येतो.',
      },
      {
        question: 'If I ___ his number, I would call him right now.',
        options: ['have', 'had', 'will have', 'would have'],
        answer: 1,
        explanationMr: 'नंबर माझ्याकडे नाही, म्हणजे ही काल्पनिक परिस्थिती आहे. म्हणून "if" नंतर "had" येते.',
      },
      {
        question: 'They missed the flight. If they had taken a taxi, they ___ it.',
        options: ["won't miss", "don't miss", "wouldn't have missed", "hadn't missed"],
        answer: 2,
        explanationMr: '"if + had taken" हा third conditional आहे, म्हणून परिणामाच्या भागात "wouldn’t have missed" येते.',
      },
    ],
  },
  {
    id: 'used-to',
    title: 'Used to',
    titleMr: 'Used to (पूर्वीच्या सवयी आणि स्थिती)',
    level: 'intermediate',
    explanation:
      'We use "used to" for habits and situations that were true in the past but are not true now. After "used to", we use the base verb. "Be used to" is different: it means that something is normal for you.',
    explanationMr:
      'मराठीतील "मी खेळायचो", "ती राहायची" अशा रूपांसाठी इंग्रजीत "used to" वापरतात. यातून पूर्वी असलेली पण आता नसलेली सवय किंवा स्थिती कळते. "be used to" चा अर्थ मात्र वेगळा आहे: एखाद्या गोष्टीची सवय असणे.',
    rules: [
      { en: 'Use "used to" + base verb for past habits and past situations.', mr: 'पूर्वीच्या सवयी आणि स्थितीसाठी "used to" + मूळ क्रियापद वापरा.' },
      { en: 'In negatives and questions with did, write "use to" without -d.', mr: '"did" असलेल्या नकारार्थी वाक्यांत आणि प्रश्नांत -d न लावता "use to" लिहा.' },
      { en: 'Use the simple present with "usually" for present habits, not "used to".', mr: 'सध्याच्या सवयींसाठी "used to" नाही, तर "usually" सोबत साधा वर्तमानकाळ वापरा.' },
      { en: 'After "be used to", use a noun or a verb with -ing.', mr: '"be used to" नंतर नाम किंवा क्रियापदाचे -ing रूप वापरा.' },
    ],
    structure: ['Subject + used to + base verb', 'Subject + did not + use to + base verb', 'Did + subject + use to + base verb?', 'Subject + be + used to + noun / verb-ing'],
    positive: [
      { en: 'I used to play cricket every evening.', mr: 'मी रोज संध्याकाळी क्रिकेट खेळायचो.' },
      { en: 'There used to be a cinema on this road.', mr: 'या रस्त्यावर पूर्वी एक चित्रपटगृह होते.' },
      { en: 'My grandmother used to tell us stories.', mr: 'माझी आजी आम्हाला गोष्टी सांगायची.' },
    ],
    negative: [
      { en: "I didn't use to like vegetables.", mr: 'मला पूर्वी भाज्या आवडायच्या नाहीत.' },
      { en: "He didn't use to wear glasses.", mr: 'तो पूर्वी चष्मा लावायचा नाही.' },
    ],
    questions: [
      { en: 'Did you use to live in Nagpur?', mr: 'तुम्ही पूर्वी नागपूरला राहायचात का?' },
      { en: 'What did you use to do after school?', mr: 'शाळा सुटल्यावर तू काय करायचास?' },
    ],
    mistakes: [
      { wrong: 'I used to playing chess with my father.', right: 'I used to play chess with my father.', reasonMr: 'पूर्वीची सवय सांगताना "used to" नंतर -ing न लावता मूळ क्रियापद येते.' },
      { wrong: 'Did you used to work here?', right: 'Did you use to work here?', reasonMr: '"Did" मध्ये भूतकाळ आधीच आहे, म्हणून त्यानंतर "use to" लिहितात.' },
      { wrong: 'I use to wake up at six these days.', right: 'I usually wake up at six these days.', reasonMr: 'सध्याची सवय सांगण्यासाठी "use to" वापरत नाहीत; "usually" आणि साधा वर्तमानकाळ वापरतात.' },
    ],
    exercises: [
      { prompt: 'Rewrite with "used to": We lived in a village, but now we live in a city.', answer: 'We used to live in a village.' },
      { prompt: 'Make it negative: She used to drink coffee.', answer: "She didn't use to drink coffee." },
      { prompt: 'Make a yes/no question: They used to be neighbours.', answer: 'Did they use to be neighbours?' },
      { prompt: 'Fill in the correct form of "drive": I am used to ___ in heavy traffic.', answer: 'driving' },
    ],
    quiz: [
      {
        question: 'My uncle ___ smoke, but he stopped last year.',
        options: ['used to', 'uses to', 'is used to', 'use to'],
        answer: 0,
        explanationMr: 'ही पूर्वीची सवय होती आणि आता नाही, म्हणून "used to" + मूळ क्रियापद येते.',
      },
      {
        question: 'I work nights, so I am used to ___ during the day.',
        options: ['sleep', 'slept', 'sleeping', 'have slept'],
        answer: 2,
        explanationMr: '"am used to" म्हणजे सवय असणे; त्यानंतर क्रियापदाचे -ing रूप येते.',
      },
      {
        question: 'What does "She used to teach here" mean?',
        options: ['She teaches here every day.', 'She will teach here soon.', 'She wants to teach here.', 'She taught here before, but not now.'],
        answer: 3,
        explanationMr: '"used to" मधून पूर्वी असलेली पण आता नसलेली गोष्ट कळते: ती पूर्वी इथे शिकवायची.',
      },
    ],
  },
];
