import type { GrammarTopic } from '@/types/learning';

export const usageGrammar: GrammarTopic[] = [
  {
    id: 'demonstratives',
    title: 'Demonstratives (this, that, these, those)',
    titleMr: 'दर्शक शब्द (this, that, these, those)',
    level: 'beginner',
    explanation:
      'Demonstratives point to people or things. Use this and these for things near you, and that and those for things far from you. This and that are singular; these and those are plural.',
    explanationMr:
      'दर्शक शब्द व्यक्ती किंवा वस्तूकडे निर्देश करतात. जवळच्या गोष्टींसाठी this/these आणि दूरच्या गोष्टींसाठी that/those वापरतात. मराठीत "हा, ही, हे" लिंगानुसार बदलतात, पण इंग्रजीत लिंगाचा फरक पडत नाही; फक्त एकवचन की अनेकवचन एवढेच पाहावे लागते.',
    rules: [
      { en: 'Use this for one thing or person near you.', mr: 'जवळच्या एका वस्तूसाठी किंवा व्यक्तीसाठी this वापरा.' },
      { en: 'Use that for one thing or person far from you.', mr: 'दूरच्या एका वस्तूसाठी किंवा व्यक्तीसाठी that वापरा.' },
      { en: 'Use these for many things near you and those for many things far away.', mr: 'जवळच्या अनेक वस्तूंसाठी these आणि दूरच्या अनेक वस्तूंसाठी those वापरा.' },
      { en: 'Use is with this and that, and are with these and those.', mr: 'this आणि that सोबत is, तर these आणि those सोबत are वापरा.' },
    ],
    structure: ['This / That + is + singular noun', 'These / Those + are + plural noun', 'this / that / these / those + noun + verb'],
    positive: [
      { en: 'This is my new phone.', mr: 'हा माझा नवीन फोन आहे.' },
      { en: 'That building is very old.', mr: 'ती इमारत खूप जुनी आहे.' },
      { en: 'These mangoes are from Ratnagiri.', mr: 'हे आंबे रत्नागिरीचे आहेत.' },
    ],
    negative: [
      { en: 'This is not my bag.', mr: 'ही माझी बॅग नाही.' },
      { en: "Those shoes don't fit me.", mr: 'ते बूट मला बसत नाहीत.' },
      { en: "These files aren't complete.", mr: 'या फाइल्स पूर्ण नाहीत.' },
    ],
    questions: [
      { en: 'Is that your brother?', mr: 'तो तुझा भाऊ आहे का?' },
      { en: 'How much are these bananas?', mr: 'ही केळी कितीला आहेत?' },
      { en: 'Whose keys are those?', mr: 'त्या चाव्या कोणाच्या आहेत?' },
    ],
    mistakes: [
      { wrong: 'This books are mine.', right: 'These books are mine.', reasonMr: 'books अनेकवचनी आहे, म्हणून this ऐवजी these वापरावे.' },
      { wrong: 'Those is my friends.', right: 'Those are my friends.', reasonMr: 'those अनेकवचनी असल्यामुळे त्याच्यासोबत is नाही, तर are येते.' },
      { wrong: 'These furniture is expensive.', right: 'This furniture is expensive.', reasonMr: 'furniture हे न मोजता येणारे नाम आहे. ते नेहमी एकवचनी असते, म्हणून this वापरतात.' },
    ],
    exercises: [
      { prompt: 'Fill in the blank with this or these: ___ shirts are too small for me.', answer: 'These shirts are too small for me.' },
      { prompt: 'Change to the plural: That is a good school.', answer: 'Those are good schools.' },
      { prompt: 'Correct the sentence: That boys are playing cricket.', answer: 'Those boys are playing cricket.' },
      { prompt: 'Change to the singular: These are my reports.', answer: 'This is my report.' },
    ],
    quiz: [
      {
        question: 'Look at ___ stars up in the sky!',
        options: ['this', 'that', 'those', 'these'],
        answer: 2,
        explanationMr: 'तारे अनेक आहेत आणि दूर आहेत, म्हणून those वापरतात.',
      },
      {
        question: 'You are holding one pen. What do you say?',
        options: ['This is my pen.', 'Those are my pen.', 'These is my pen.', 'That are my pen.'],
        answer: 0,
        explanationMr: 'पेन एक आहे आणि तुमच्या हातात, म्हणजे जवळ आहे, म्हणून this is वापरतात.',
      },
      {
        question: 'Which sentence is correct?',
        options: ['These room is clean.', 'This rooms are clean.', 'Those room are clean.', 'These rooms are clean.'],
        answer: 3,
        explanationMr: 'these सोबत अनेकवचनी नाम (rooms) आणि are हे क्रियापद येते.',
      },
    ],
  },
  {
    id: 'quantifiers',
    title: 'Quantifiers (some, any, much, many, few, little)',
    titleMr: 'प्रमाणदर्शक शब्द (some, any, much, many, few, little)',
    level: 'intermediate',
    explanation:
      'Quantifiers tell us how much or how many. Some go with countable nouns, such as many books, and some go with uncountable nouns, such as much water. Words like some, any and a lot of go with both.',
    explanationMr:
      'प्रमाणदर्शक शब्द संख्या किंवा प्रमाण सांगतात. मराठीत "खूप पुस्तके" आणि "खूप पाणी" या दोन्हींसाठी "खूप" हा एकच शब्द चालतो. इंग्रजीत मात्र मोजता येणाऱ्या नामांसाठी many/few आणि न मोजता येणाऱ्या नामांसाठी much/little वापरतात.',
    rules: [
      { en: 'Use many and a few with countable plural nouns.', mr: 'मोजता येणाऱ्या अनेकवचनी नामांसोबत many आणि a few वापरा.' },
      { en: 'Use much and a little with uncountable nouns.', mr: 'न मोजता येणाऱ्या नामांसोबत much आणि a little वापरा.' },
      { en: 'Use some mostly in positive sentences, and any mostly in negatives and questions.', mr: 'some बहुधा होकारार्थी वाक्यांत, तर any बहुधा नकारार्थी आणि प्रश्नार्थक वाक्यांत वापरतात.' },
      { en: 'Use some in questions when you offer or ask for something.', mr: 'काही देऊ करताना किंवा मागताना प्रश्नातही some वापरतात.' },
      { en: 'A few and a little mean "some"; few and little mean "almost none".', mr: 'a few आणि a little म्हणजे "थोडे तरी"; few आणि little म्हणजे "जवळजवळ नाहीच".' },
    ],
    structure: [
      'many / a few / few + plural countable noun',
      'much / a little / little + uncountable noun',
      'some / any / a lot of + plural or uncountable noun',
    ],
    positive: [
      { en: 'I have a few questions about the project.', mr: 'मला प्रोजेक्टबद्दल काही प्रश्न आहेत.' },
      { en: 'There is a little milk in the fridge.', mr: 'फ्रिजमध्ये थोडे दूध आहे.' },
      { en: 'She has a lot of friends in Mumbai.', mr: 'तिला मुंबईत खूप मित्रमैत्रिणी आहेत.' },
    ],
    negative: [
      { en: "We don't have much time.", mr: 'आपल्याकडे जास्त वेळ नाही.' },
      { en: "There aren't many people on the bus today.", mr: 'आज बसमध्ये जास्त लोक नाहीत.' },
      { en: "I don't have any money with me.", mr: 'माझ्याजवळ अजिबात पैसे नाहीत.' },
    ],
    questions: [
      { en: 'How many leaves do you have this year?', mr: 'या वर्षी तुमच्या किती सुट्ट्या आहेत?' },
      { en: 'How much sugar do you take in your tea?', mr: 'तुम्ही चहात किती साखर घेता?' },
      { en: 'Would you like some water?', mr: 'तुम्हाला थोडे पाणी हवे आहे का?' },
    ],
    mistakes: [
      { wrong: 'How much people came to the wedding?', right: 'How many people came to the wedding?', reasonMr: 'people मोजता येतात, म्हणून much नाही, तर many वापरावे. मराठीतील "किती" दोन्हींसाठी चालतो, त्यामुळे ही चूक होते.' },
      { wrong: 'He gave me many advices.', right: 'He gave me a lot of advice.', reasonMr: 'advice हे न मोजता येणारे नाम आहे. त्याला s लागत नाही आणि त्याच्यासोबत many येत नाही.' },
      { wrong: "I don't have some idea.", right: "I don't have any idea.", reasonMr: 'नकारार्थी वाक्यात "काहीच/अजिबात" या अर्थाने any वापरतात.' },
    ],
    exercises: [
      { prompt: 'Fill in the blank with much or many: How ___ rooms are there in your house?', answer: 'How many rooms are there in your house?' },
      { prompt: 'Make the sentence negative: I have some free time today.', answer: "I don't have any free time today." },
      { prompt: 'Correct the sentence: There is a few water in the bottle.', answer: 'There is a little water in the bottle.' },
      { prompt: 'Fill in the blank with few or a few: I have ___ good friends here, so I am never lonely.', answer: 'I have a few good friends here, so I am never lonely.' },
    ],
    quiz: [
      {
        question: "Hurry up! We don't have ___ time.",
        options: ['many', 'much', 'few', 'a few'],
        answer: 1,
        explanationMr: 'time (वेळ) येथे न मोजता येणारे नाम आहे आणि वाक्य नकारार्थी आहे, म्हणून much येते.',
      },
      {
        question: 'Only ___ students passed the difficult test.',
        options: ['a little', 'much', 'any', 'a few'],
        answer: 3,
        explanationMr: 'students मोजता येतात, म्हणून a few वापरतात. a little आणि much न मोजता येणाऱ्या नामांसाठी आहेत.',
      },
      {
        question: 'Are there ___ messages for me?',
        options: ['any', 'much', 'a little', 'little'],
        answer: 0,
        explanationMr: 'प्रश्नार्थक वाक्यात अनेकवचनी नामासोबत any वापरतात. बाकीचे पर्याय न मोजता येणाऱ्या नामांसाठी आहेत.',
      },
    ],
  },
  {
    id: 'comparatives-superlatives',
    title: 'Comparatives and Superlatives',
    titleMr: 'तुलनादर्शक आणि श्रेष्ठतादर्शक रूपे',
    level: 'beginner',
    explanation:
      'Use a comparative to compare two people or things: taller, more useful. Use a superlative to say that one is at the top or bottom of a group: the tallest, the most useful.',
    explanationMr:
      'दोन व्यक्ती किंवा वस्तूंची तुलना करताना comparative आणि गटात एक सर्वांत वरचा किंवा खालचा आहे हे सांगताना superlative वापरतात. मराठीत विशेषण बदलत नाही; आपण "पेक्षा" आणि "सर्वांत" हे शब्द जोडतो. इंग्रजीत विशेषणाचे रूपच बदलते: tall, taller, tallest.',
    rules: [
      { en: 'Add -er and -est to short adjectives: small, smaller, smallest.', mr: 'लहान विशेषणांना -er आणि -est जोडा: small, smaller, smallest.' },
      { en: 'Use more and most with long adjectives: more expensive, most expensive.', mr: 'मोठ्या विशेषणांआधी more आणि most वापरा: more expensive, most expensive.' },
      { en: 'Use than after a comparative and the before a superlative.', mr: 'comparative नंतर than आणि superlative आधी the वापरा.' },
      { en: 'Learn the irregular forms: good, better, best; bad, worse, worst.', mr: 'अनियमित रूपे पाठ करा: good, better, best; bad, worse, worst.' },
    ],
    structure: ['A + is + adjective-er + than + B', 'A + is + more + adjective + than + B', 'A + is + the + adjective-est / most + adjective + in / of + group'],
    positive: [
      { en: 'My sister is taller than me.', mr: 'माझी बहीण माझ्यापेक्षा उंच आहे.' },
      { en: 'This phone is more expensive than that one.', mr: 'हा फोन त्या फोनपेक्षा महाग आहे.' },
      { en: 'She is the best player in our team.', mr: 'ती आमच्या संघातील सर्वांत चांगली खेळाडू आहे.' },
    ],
    negative: [
      { en: 'Today is not hotter than yesterday.', mr: 'आज कालपेक्षा जास्त गरम नाही.' },
      { en: "This isn't the cheapest hotel in the city.", mr: 'हे शहरातील सर्वांत स्वस्त हॉटेल नाही.' },
    ],
    questions: [
      { en: 'Is the train faster than the bus?', mr: 'ट्रेन बसपेक्षा वेगवान आहे का?' },
      { en: 'Which is the most difficult subject for you?', mr: 'तुझ्यासाठी सर्वांत कठीण विषय कोणता आहे?' },
      { en: 'Who is older, you or your brother?', mr: 'मोठा कोण आहे, तू की तुझा भाऊ?' },
    ],
    mistakes: [
      { wrong: 'He is more taller than me.', right: 'He is taller than me.', reasonMr: 'taller मध्ये "अधिक" हा अर्थ आधीच आहे, म्हणून त्याच्याआधी पुन्हा more लावू नये.' },
      { wrong: 'Pune is smaller from Mumbai.', right: 'Pune is smaller than Mumbai.', reasonMr: 'मराठीतील "पेक्षा" साठी तुलनेत from नाही, तर than वापरतात.' },
      { wrong: 'This is most beautiful place in Konkan.', right: 'This is the most beautiful place in Konkan.', reasonMr: 'superlative आधी the लागतो. मराठीत असा शब्द नसल्यामुळे तो अनेकदा राहून जातो.' },
    ],
    exercises: [
      { prompt: 'Write the correct form of the word in brackets: My bag is ___ than yours. (heavy)', answer: 'My bag is heavier than yours.' },
      { prompt: 'Write the correct form of the word in brackets: This is the ___ film I have ever seen. (bad)', answer: 'This is the worst film I have ever seen.' },
      { prompt: 'Correct the sentence: English is more easy than French for me.', answer: 'English is easier than French for me.' },
      { prompt: 'Join the sentences using a comparative: Riya is 20 years old. Neha is 25 years old.', answer: 'Neha is older than Riya.' },
    ],
    quiz: [
      {
        question: 'Your handwriting is ___ than mine.',
        options: ['good', 'best', 'more good', 'better'],
        answer: 3,
        explanationMr: 'good चे comparative रूप better आहे; more good असे म्हणत नाहीत.',
      },
      {
        question: 'Which sentence is correct?',
        options: [
          'She is most intelligent girl in the class.',
          'She is the most intelligent girl in the class.',
          'She is the intelligentest girl in the class.',
          'She is the more intelligent girl of all the class.',
        ],
        answer: 1,
        explanationMr: 'intelligent हे मोठे विशेषण आहे, म्हणून the most intelligent असे रूप होते.',
      },
      {
        question: 'Travelling by train is ___ than travelling by plane.',
        options: ['cheaper', 'cheapest', 'more cheaper', 'the cheap'],
        answer: 0,
        explanationMr: 'than वापरून दोन गोष्टींची तुलना केली आहे, म्हणून cheaper येते. more cheaper चुकीचे आहे.',
      },
    ],
  },
  {
    id: 'adverbs-of-frequency',
    title: 'Adverbs of Frequency (always, usually, often, never)',
    titleMr: 'वारंवारतादर्शक क्रियाविशेषणे (always, usually, often, never)',
    level: 'beginner',
    explanation:
      'Adverbs of frequency tell us how often something happens. Common ones are always, usually, often, sometimes, rarely and never. They go before the main verb but after the verb be.',
    explanationMr:
      'एखादी गोष्ट किती वेळा घडते हे ही क्रियाविशेषणे सांगतात: नेहमी, सहसा, अनेकदा, कधीकधी, क्वचित, कधीच नाही. मराठीत "मी कधीच खोटे बोलत नाही" असे दोन नकारदर्शक शब्द चालतात, पण इंग्रजीत never सोबत not वापरत नाहीत.',
    rules: [
      { en: 'Put the adverb before the main verb: I always walk.', mr: 'क्रियाविशेषण मुख्य क्रियापदाच्या आधी ठेवा: I always walk.' },
      { en: 'Put the adverb after am, is, are, was and were: He is often late.', mr: 'am, is, are, was, were नंतर क्रियाविशेषण येते: He is often late.' },
      { en: 'Put it between the helping verb and the main verb: I have never seen snow.', mr: 'सहायक क्रियापद आणि मुख्य क्रियापद यांच्या मध्ये ठेवा: I have never seen snow.' },
      { en: 'Never and rarely are already negative, so do not add not.', mr: 'never आणि rarely यांतच नकाराचा अर्थ आहे, म्हणून त्यांच्यासोबत not लावू नका.' },
    ],
    structure: ['Subject + adverb + main verb', 'Subject + am / is / are + adverb + ...', 'Subject + helping verb + adverb + main verb'],
    positive: [
      { en: 'I always drink tea in the morning.', mr: 'मी नेहमी सकाळी चहा पितो.' },
      { en: 'My father is usually at home on Sundays.', mr: 'माझे वडील रविवारी सहसा घरी असतात.' },
      { en: 'We sometimes eat out on weekends.', mr: 'आम्ही कधीकधी शनिवार-रविवारी बाहेर जेवतो.' },
    ],
    negative: [
      { en: 'She never comes late to the office.', mr: 'ती ऑफिसला कधीच उशिरा येत नाही.' },
      { en: "I don't usually watch TV at night.", mr: 'मी सहसा रात्री टीव्ही पाहत नाही.' },
      { en: "The buses aren't always on time.", mr: 'बस नेहमीच वेळेवर नसतात.' },
    ],
    questions: [
      { en: 'Do you often travel for work?', mr: 'तुम्ही कामासाठी अनेकदा प्रवास करता का?' },
      { en: 'How often do you call your parents?', mr: 'तू आईवडिलांना किती वेळा फोन करतोस?' },
      { en: 'Is he always this quiet?', mr: 'तो नेहमीच इतका शांत असतो का?' },
    ],
    mistakes: [
      { wrong: "I don't never eat meat.", right: 'I never eat meat.', reasonMr: 'मराठीत "कधीच ... नाही" असे म्हणतो, पण इंग्रजीत never मध्येच नकार आहे. त्यामुळे don\'t नको.' },
      { wrong: 'He comes always late.', right: 'He always comes late.', reasonMr: 'always हे मुख्य क्रियापदाच्या (comes) आधी येते, नंतर नाही.' },
      { wrong: 'She always is busy.', right: 'She is always busy.', reasonMr: 'is, am, are असताना क्रियाविशेषण त्यांच्यानंतर येते.' },
    ],
    exercises: [
      { prompt: 'Put the adverb in the right place: I go to the gym in the evening. (usually)', answer: 'I usually go to the gym in the evening.' },
      { prompt: 'Put the adverb in the right place: They are helpful. (always)', answer: 'They are always helpful.' },
      { prompt: 'Correct the sentence: He does not never call me.', answer: 'He never calls me.' },
      { prompt: 'Put the words in order: often / you / do / cook / how / ?', answer: 'How often do you cook?' },
    ],
    quiz: [
      {
        question: 'Which sentence is correct?',
        options: ['I am never angry with him.', 'I never am angry with him.', 'I am not never angry with him.', 'Never I am angry with him.'],
        answer: 0,
        explanationMr: 'am नंतर never येते आणि never सोबत not लागत नाही.',
      },
      {
        question: 'Amit loves reading. He ___ books at night.',
        options: ['reads often', 'is often read', 'often reads', 'often is reads'],
        answer: 2,
        explanationMr: 'often हे मुख्य क्रियापद reads च्या आधी येते.',
      },
      {
        question: '"I rarely eat sweets" means:',
        options: ['I eat sweets every day.', 'I eat sweets very few times.', 'I eat sweets after every meal.', 'I eat sweets quite often.'],
        answer: 1,
        explanationMr: 'rarely म्हणजे क्वचित, म्हणजेच खूप कमी वेळा.',
      },
    ],
  },
  {
    id: 'prepositions-of-time',
    title: 'Prepositions of Time (at, on, in)',
    titleMr: 'वेळदर्शक शब्दयोगी अव्यये (at, on, in)',
    level: 'beginner',
    explanation:
      'We use at, on and in to say when something happens. Use at for a clock time, on for a day or date, and in for longer periods such as months, years and seasons.',
    explanationMr:
      'एखादी गोष्ट कधी घडते हे सांगण्यासाठी at, on आणि in वापरतात. मराठीत "सोमवारी", "मेमध्ये", "पाच वाजता" असे प्रत्यय किंवा शब्द नंतर येतात, पण इंग्रजीत हे शब्द वेळेच्या आधी येतात: on Monday, in May, at five o\'clock.',
    rules: [
      { en: "Use at for clock times and for night: at 6 o'clock, at night.", mr: "घड्याळातील वेळ आणि रात्र यांसाठी at वापरा: at 6 o'clock, at night." },
      { en: 'Use on for days and dates: on Monday, on 15 August.', mr: 'वार आणि तारखांसाठी on वापरा: on Monday, on 15 August.' },
      { en: 'Use in for months, years, seasons and parts of the day: in June, in 2020, in the morning.', mr: 'महिने, वर्षे, ऋतू आणि दिवसाचे भाग यांसाठी in वापरा: in June, in 2020, in the morning.' },
      { en: 'Do not use at, on or in before next, last, this and every.', mr: 'next, last, this आणि every यांच्या आधी at, on किंवा in वापरू नका.' },
    ],
    structure: ['at + clock time / night', 'on + day / date', 'in + month / year / season / the morning'],
    positive: [
      { en: 'The meeting starts at ten in the morning.', mr: 'मीटिंग सकाळी दहा वाजता सुरू होते.' },
      { en: 'My birthday is on 12 March.', mr: 'माझा वाढदिवस १२ मार्चला असतो.' },
      { en: 'It rains a lot here in July.', mr: 'इथे जुलैमध्ये खूप पाऊस पडतो.' },
    ],
    negative: [
      { en: "The shop doesn't open on Mondays.", mr: 'दुकान सोमवारी उघडत नाही.' },
      { en: "I don't drink coffee at night.", mr: 'मी रात्री कॉफी पीत नाही.' },
      { en: "We didn't go to our village in May.", mr: 'आम्ही मेमध्ये गावी गेलो नाही.' },
    ],
    questions: [
      { en: 'Can we meet on Friday?', mr: 'आपण शुक्रवारी भेटू शकतो का?' },
      { en: 'Do you get up at six?', mr: 'तू सहा वाजता उठतोस का?' },
      { en: 'Did you join this company in 2022?', mr: 'तुम्ही २०२२ मध्ये या कंपनीत रुजू झालात का?' },
    ],
    mistakes: [
      { wrong: 'I will come in Sunday.', right: 'I will come on Sunday.', reasonMr: 'वाराच्या नावाआधी in नाही, तर on येते.' },
      { wrong: 'She was born on 1998.', right: 'She was born in 1998.', reasonMr: 'फक्त वर्ष सांगताना in वापरतात. पूर्ण तारीख असेल तरच on येते.' },
      { wrong: 'I will call you on next Monday.', right: 'I will call you next Monday.', reasonMr: 'next असताना on ची गरज नसते. मराठीत "पुढच्या सोमवारी" म्हणतो म्हणून on लावण्याची चूक होते.' },
    ],
    exercises: [
      { prompt: 'Fill in the blank with at, on or in: My exam is ___ 5 April.', answer: 'My exam is on 5 April.' },
      { prompt: 'Fill in the blank with at, on or in: The film begins ___ 9:30.', answer: 'The film begins at 9:30.' },
      { prompt: 'Correct the sentence: We play cricket at the evening.', answer: 'We play cricket in the evening.' },
      { prompt: 'Correct the sentence: I met him in last week.', answer: 'I met him last week.' },
    ],
    quiz: [
      {
        question: 'We get mangoes ___ summer.',
        options: ['at', 'on', 'in', 'to'],
        answer: 2,
        explanationMr: 'ऋतूंच्या नावांआधी in वापरतात: in summer.',
      },
      {
        question: 'The bank is closed ___ 26 January.',
        options: ['in', 'on', 'at', 'from'],
        answer: 1,
        explanationMr: '26 January ही विशिष्ट तारीख आहे, म्हणून on येते.',
      },
      {
        question: 'Which sentence is correct?',
        options: ['The train leaves on 7 p.m.', 'The train leaves in 7 p.m.', 'The train leaves 7 p.m. at.', 'The train leaves at 7 p.m.'],
        answer: 3,
        explanationMr: 'घड्याळातील वेळेआधी at वापरतात: at 7 p.m.',
      },
    ],
  },
  {
    id: 'prepositions-of-place',
    title: 'Prepositions of Place (in, on, at, under, between)',
    titleMr: 'स्थळदर्शक शब्दयोगी अव्यये (in, on, at, under, between)',
    level: 'beginner',
    explanation:
      'Prepositions of place tell us where someone or something is. Use in for inside a space, on for a surface, and at for a point. Other common ones are under, behind, between and next to.',
    explanationMr:
      'एखादी व्यक्ती किंवा वस्तू कुठे आहे हे ही अव्यये सांगतात. मराठीत "टेबलावर", "खोलीत", "झाडाखाली" असे हे शब्द नामाच्या नंतर जोडले जातात. इंग्रजीत ते नामाच्या आधी येतात: on the table, in the room, under the tree.',
    rules: [
      { en: 'Use in for inside a space, a city or a country: in the box, in Nashik.', mr: 'जागेच्या आत, शहरात किंवा देशात यासाठी in वापरा: in the box, in Nashik.' },
      { en: 'Use on for a surface: on the wall, on the table.', mr: 'पृष्ठभागावर असलेल्या गोष्टींसाठी on वापरा: on the wall, on the table.' },
      { en: 'Use at for a point or a meeting place: at the bus stop, at the door.', mr: 'विशिष्ट ठिकाण किंवा भेटण्याची जागा यासाठी at वापरा: at the bus stop, at the door.' },
      { en: 'Use between for two things and among for a group.', mr: 'दोन गोष्टींच्या मध्ये between आणि अनेकांमध्ये among वापरा.' },
    ],
    structure: ['Subject + be + preposition + the + place', 'in + room / box / city', 'on + surface', 'at + point / address'],
    positive: [
      { en: 'Your glasses are on the table.', mr: 'तुमचा चष्मा टेबलावर आहे.' },
      { en: 'I am waiting at the bus stop.', mr: 'मी बस स्टॉपवर थांबलो आहे.' },
      { en: 'The bank is between the school and the temple.', mr: 'बँक शाळा आणि मंदिर यांच्या मध्ये आहे.' },
    ],
    negative: [
      { en: "The keys aren't in my pocket.", mr: 'चाव्या माझ्या खिशात नाहीत.' },
      { en: 'Do not park in front of the gate.', mr: 'गेटसमोर गाडी लावू नका.' },
      { en: 'There is nobody at the door.', mr: 'दारात कोणीही नाही.' },
    ],
    questions: [
      { en: 'Is the cat under the bed?', mr: 'मांजर पलंगाखाली आहे का?' },
      { en: 'Do you live in Pune?', mr: 'तुम्ही पुण्यात राहता का?' },
      { en: 'Who is sitting next to you?', mr: 'तुझ्या शेजारी कोण बसले आहे?' },
    ],
    mistakes: [
      { wrong: 'The clock is in the wall.', right: 'The clock is on the wall.', reasonMr: 'घड्याळ भिंतीच्या पृष्ठभागावर असते, आत नाही, म्हणून on वापरावे.' },
      { wrong: 'I am in the bus. I will call you later.', right: 'I am on the bus. I will call you later.', reasonMr: 'मराठीत "बसमध्ये" म्हणतो, पण इंग्रजीत bus, train, plane साठी on आणि car, taxi साठी in वापरतात.' },
      { wrong: 'He is standing in the back of the door.', right: 'He is standing behind the door.', reasonMr: '"च्या मागे" यासाठी इंग्रजीत behind हा एकच शब्द पुरेसा आहे.' },
    ],
    exercises: [
      { prompt: 'Fill in the blank with in, on or at: There are two pictures ___ the wall.', answer: 'There are two pictures on the wall.' },
      { prompt: 'Fill in the blank with in, on or at: The vegetables are ___ the fridge.', answer: 'The vegetables are in the fridge.' },
      { prompt: 'Correct the sentence: My shop is among the bank and the post office.', answer: 'My shop is between the bank and the post office.' },
      { prompt: 'Translate into English: पुस्तक खुर्चीखाली आहे.', answer: 'The book is under the chair.' },
    ],
    quiz: [
      {
        question: 'Someone is ___ the door. Please open it.',
        options: ['at', 'between', 'among', 'on'],
        answer: 0,
        explanationMr: 'दार हे येथे एक विशिष्ट ठिकाण आहे, म्हणून at the door असे म्हणतात.',
      },
      {
        question: 'My parents live ___ Kolhapur.',
        options: ['on', 'at', 'under', 'in'],
        answer: 3,
        explanationMr: 'शहरांच्या नावांआधी in वापरतात.',
      },
      {
        question: 'Which sentence is correct?',
        options: ['The plates are the table on.', 'The plates are on the table.', 'The plates are between the table.', 'The plates on are the table.'],
        answer: 1,
        explanationMr: 'इंग्रजीत preposition नामाच्या आधी येते आणि पृष्ठभागासाठी on वापरतात.',
      },
    ],
  },
  {
    id: 'helping-verbs',
    title: 'Helping Verbs (be, do, have)',
    titleMr: 'सहायक क्रियापदे (be, do, have)',
    level: 'beginner',
    explanation:
      'Helping verbs work with a main verb. Be, do and have help us make tenses, negatives and questions. For example, do helps to make a question in "Do you like tea?"',
    explanationMr:
      'सहायक क्रियापदे मुख्य क्रियापदाला मदत करतात आणि काळ, नकार व प्रश्न तयार करतात. मराठीत शेवटी "का" लावून प्रश्न होतो, उदा. "तुला चहा आवडतो का?" इंग्रजीत मात्र सहायक क्रियापद कर्त्याच्या आधी येते: Do you like tea?',
    rules: [
      { en: 'Use am, is, are, was or were with verb + ing for an action in progress.', mr: 'चालू असलेल्या क्रियेसाठी am, is, are, was, were सोबत क्रियापदाचे -ing रूप वापरा.' },
      { en: 'Use have, has or had with the third form of the verb.', mr: 'have, has, had सोबत क्रियापदाचे तिसरे रूप वापरा.' },
      { en: 'Use do, does or did for negatives and questions in the simple tenses.', mr: 'साध्या काळांत नकार आणि प्रश्न तयार करण्यासाठी do, does, did वापरा.' },
      { en: 'After do, does and did, use the base form of the main verb.', mr: 'do, does, did नंतर मुख्य क्रियापदाचे मूळ रूप येते.' },
    ],
    structure: ['Subject + am / is / are + verb-ing', 'Subject + have / has + third form', "Subject + don't / doesn't / didn't + base verb", 'Do / Does / Did + subject + base verb?'],
    positive: [
      { en: 'She is cooking dinner.', mr: 'ती रात्रीचे जेवण बनवत आहे.' },
      { en: 'I have finished my work.', mr: 'मी माझे काम पूर्ण केले आहे.' },
      { en: 'They were waiting outside.', mr: 'ते बाहेर थांबले होते.' },
    ],
    negative: [
      { en: "He doesn't eat spicy food.", mr: 'तो तिखट पदार्थ खात नाही.' },
      { en: "We haven't received the parcel.", mr: 'आम्हाला पार्सल मिळालेले नाही.' },
      { en: "I didn't hear the bell.", mr: 'मला बेल ऐकू आली नाही.' },
    ],
    questions: [
      { en: 'Does this bus go to Thane?', mr: 'ही बस ठाण्याला जाते का?' },
      { en: 'Have you had lunch?', mr: 'तुम्ही दुपारचे जेवण केले का?' },
      { en: 'Are you listening to me?', mr: 'तू माझे ऐकत आहेस का?' },
    ],
    mistakes: [
      { wrong: 'He did not went to school.', right: 'He did not go to school.', reasonMr: 'did मध्येच भूतकाळ आहे, म्हणून त्यानंतर क्रियापदाचे मूळ रूप (go) येते.' },
      { wrong: 'You are coming tomorrow?', right: 'Are you coming tomorrow?', reasonMr: 'मराठीत फक्त स्वर बदलून किंवा "का" लावून प्रश्न होतो, पण इंग्रजीत सहायक क्रियापद कर्त्याआधी येते.' },
      { wrong: "She don't like coffee.", right: "She doesn't like coffee.", reasonMr: 'he, she, it सोबत don\'t नाही, तर doesn\'t वापरतात.' },
    ],
    exercises: [
      { prompt: 'Make the sentence negative: He plays the guitar.', answer: "He doesn't play the guitar." },
      { prompt: 'Change to a question: They have seen this film.', answer: 'Have they seen this film?' },
      { prompt: 'Correct the sentence: Did you saw my message?', answer: 'Did you see my message?' },
      { prompt: 'Fill in the blank with is, does or has: The baby ___ sleeping.', answer: 'The baby is sleeping.' },
    ],
    quiz: [
      {
        question: '___ your sister work in a bank?',
        options: ['Do', 'Is', 'Has', 'Does'],
        answer: 3,
        explanationMr: 'your sister हा तृतीय पुरुषी एकवचनी कर्ता आहे आणि work हे मूळ रूप आहे, म्हणून Does येते.',
      },
      {
        question: 'I ___ already paid the bill.',
        options: ['am', 'do', 'have', 'did'],
        answer: 2,
        explanationMr: 'paid हे येथे तिसरे रूप आहे आणि already वरून क्रिया पूर्ण झाल्याचे कळते, म्हणून have येते.',
      },
      {
        question: 'Which sentence is correct?',
        options: ["We didn't knew the answer.", "We didn't know the answer.", "We don't knew the answer.", "We doesn't know the answer."],
        answer: 1,
        explanationMr: "didn't नंतर क्रियापदाचे मूळ रूप know येते.",
      },
    ],
  },
  {
    id: 'modal-verbs',
    title: 'Modal Verbs (can, could, should, must, may, might)',
    titleMr: 'मोडल क्रियापदे (can, could, should, must, may, might)',
    level: 'intermediate',
    explanation:
      'Modal verbs show ability, permission, advice, duty or possibility. They come before the base form of the main verb. They do not change with he, she or it.',
    explanationMr:
      'मोडल क्रियापदे क्षमता, परवानगी, सल्ला, बंधन किंवा शक्यता दाखवतात. मराठीत "शकतो, शकते, शकतात" असे कर्त्यानुसार रूप बदलते, पण इंग्रजीत can सर्व कर्त्यांसाठी सारखाच राहतो. "पाहिजे" साठी संदर्भानुसार should किंवा must वापरतात.',
    rules: [
      { en: 'Use the base form after a modal, without to: She can swim.', mr: 'मोडलनंतर to न लावता क्रियापदाचे मूळ रूप वापरा: She can swim.' },
      { en: 'Use can for ability, and could for past ability or a polite request.', mr: 'क्षमतेसाठी can, तर भूतकाळातील क्षमता किंवा नम्र विनंतीसाठी could वापरा.' },
      { en: 'Use should for advice and must for something that is necessary.', mr: 'सल्ल्यासाठी should आणि अत्यावश्यक गोष्टीसाठी must वापरा.' },
      { en: 'Use may or might for something that is possible but not certain.', mr: 'शक्य असलेल्या पण खात्री नसलेल्या गोष्टीसाठी may किंवा might वापरा.' },
      { en: 'Mustn\'t means "it is not allowed"; don\'t have to means "it is not necessary".', mr: "mustn't म्हणजे \"करता कामा नये\"; don't have to म्हणजे \"करण्याची गरज नाही\"." },
    ],
    structure: ['Subject + modal + base verb', 'Subject + modal + not + base verb', 'Modal + subject + base verb?'],
    positive: [
      { en: 'My grandmother can speak three languages.', mr: 'माझी आजी तीन भाषा बोलू शकते.' },
      { en: 'You should see a doctor.', mr: 'तुम्ही डॉक्टरांना दाखवायला हवे.' },
      { en: 'It might rain this evening.', mr: 'आज संध्याकाळी कदाचित पाऊस पडेल.' },
    ],
    negative: [
      { en: "I can't find my wallet.", mr: 'मला माझे पाकीट सापडत नाही.' },
      { en: "You mustn't use your phone while driving.", mr: 'गाडी चालवताना फोन वापरता कामा नये.' },
      { en: "You shouldn't skip breakfast.", mr: 'तुम्ही सकाळचा नाश्ता टाळू नये.' },
    ],
    questions: [
      { en: 'Could you please repeat that?', mr: 'तुम्ही ते कृपया पुन्हा सांगाल का?' },
      { en: 'May I come in?', mr: 'मी आत येऊ का?' },
      { en: 'Should we book the tickets now?', mr: 'आपण आताच तिकिटे बुक करायला हवीत का?' },
    ],
    mistakes: [
      { wrong: 'He can to drive a car.', right: 'He can drive a car.', reasonMr: 'can नंतर to लागत नाही; थेट क्रियापदाचे मूळ रूप येते.' },
      { wrong: 'She cans sing well.', right: 'She can sing well.', reasonMr: 'मराठीत "शकतो/शकते" असे रूप बदलते, पण इंग्रजीत मोडलला s लागत नाही.' },
      { wrong: 'You must to wear a helmet.', right: 'You must wear a helmet.', reasonMr: 'must नंतर to येत नाही. to हवा असेल तर have to वापरतात: You have to wear a helmet.' },
    ],
    exercises: [
      { prompt: 'Correct the sentence: He should goes home now.', answer: 'He should go home now.' },
      { prompt: 'Give advice using should: Your friend has a headache. (take some rest)', answer: 'You should take some rest.' },
      { prompt: 'Change to a question: I can use your laptop.', answer: 'Can I use your laptop?' },
      { prompt: "Fill in the blank with mustn't or don't have to: Tomorrow is a holiday, so you ___ get up early.", answer: "Tomorrow is a holiday, so you don't have to get up early." },
    ],
    quiz: [
      {
        question: 'When I was young, I ___ run very fast.',
        options: ['can', 'could', 'may', 'must'],
        answer: 1,
        explanationMr: 'लहानपणीची म्हणजे भूतकाळातील क्षमता सांगितली आहे, म्हणून could वापरतात.',
      },
      {
        question: 'Which sentence gives advice?',
        options: ['You should drink more water.', 'You might be right.', 'You can swim very well.', 'You may leave now.'],
        answer: 0,
        explanationMr: 'should चा उपयोग सल्ला देण्यासाठी होतो. might शक्यता, can क्षमता आणि may परवानगी दाखवते.',
      },
      {
        question: "I'm not sure, but Sameer ___ come to the party.",
        options: ['must to', 'cans', 'might', 'should to'],
        answer: 2,
        explanationMr: "I'm not sure वरून खात्री नसल्याचे कळते, म्हणून might येते. मोडलला to किंवा s लागत नाही.",
      },
    ],
  },
  {
    id: 'gerunds',
    title: 'Gerunds (verb + ing as a noun)',
    titleMr: 'क्रियावाचक नाम (Gerund: verb + ing)',
    level: 'intermediate',
    explanation:
      'A gerund is a verb with -ing that works like a noun. It can be the subject or the object of a sentence, as in "Swimming is fun" and "I enjoy swimming". We also use it after prepositions.',
    explanationMr:
      'क्रियापदाला -ing लावून नामासारखे वापरले की त्याला gerund म्हणतात. मराठीत "पोहणे", "वाचणे", "चालणे" ही रूपे जसे नामाचे काम करतात, तसेच swimming, reading, walking करतात. उदा. "चालणे आरोग्यासाठी चांगले असते" म्हणजे Walking is good for health.',
    rules: [
      { en: 'A gerund can be the subject. It takes a singular verb: Reading helps.', mr: 'gerund वाक्याचा कर्ता असू शकतो. त्याच्यासोबत एकवचनी क्रियापद येते: Reading helps.' },
      { en: 'Use a gerund after enjoy, avoid, finish, mind, keep and suggest.', mr: 'enjoy, avoid, finish, mind, keep, suggest यांच्यानंतर gerund वापरा.' },
      { en: 'Use a gerund after a preposition: good at cooking, before leaving.', mr: 'preposition नंतर gerund वापरा: good at cooking, before leaving.' },
      { en: 'Put not before the gerund to make it negative: not sleeping.', mr: 'नकारासाठी gerund च्या आधी not लावा: not sleeping.' },
    ],
    structure: ['Verb-ing + singular verb', 'Subject + enjoy / avoid / finish + verb-ing', 'Preposition + verb-ing'],
    positive: [
      { en: 'Walking is good for your health.', mr: 'चालणे आरोग्यासाठी चांगले असते.' },
      { en: 'I enjoy listening to old songs.', mr: 'मला जुनी गाणी ऐकायला आवडतात.' },
      { en: 'She is good at solving problems.', mr: 'ती समस्या सोडवण्यात हुशार आहे.' },
    ],
    negative: [
      { en: "I don't mind waiting for you.", mr: 'तुझी वाट पाहायला माझी हरकत नाही.' },
      { en: 'Not sleeping enough is bad for you.', mr: 'पुरेशी झोप न घेणे तुमच्यासाठी वाईट आहे.' },
      { en: "He hasn't finished writing the report.", mr: 'त्याने अहवाल लिहून पूर्ण केलेला नाही.' },
    ],
    questions: [
      { en: 'Do you enjoy cooking?', mr: 'तुला स्वयंपाक करायला आवडतो का?' },
      { en: 'Would you mind closing the window?', mr: 'तुम्ही खिडकी बंद कराल का?' },
      { en: 'Are you interested in learning English?', mr: 'तुम्हाला इंग्रजी शिकण्यात रस आहे का?' },
    ],
    mistakes: [
      { wrong: 'I enjoy to read books.', right: 'I enjoy reading books.', reasonMr: 'मराठीत "वाचायला आवडते" म्हणतो म्हणून to read असे वाटते, पण enjoy नंतर नेहमी -ing रूप येते.' },
      { wrong: 'He is good in sing.', right: 'He is good at singing.', reasonMr: 'good नंतर at येते आणि preposition नंतर क्रियापदाचे -ing रूप लागते.' },
      { wrong: 'I look forward to meet you.', right: 'I look forward to meeting you.', reasonMr: 'look forward to मधील to हे preposition आहे, म्हणून त्यानंतर meeting येते.' },
    ],
    exercises: [
      { prompt: 'Write the correct form of the verb in brackets: Please avoid ___ oily food. (eat)', answer: 'Please avoid eating oily food.' },
      { prompt: 'Start the sentence with a gerund: It is easy to learn this game.', answer: 'Learning this game is easy.' },
      { prompt: 'Correct the sentence: Thank you for help me.', answer: 'Thank you for helping me.' },
      { prompt: 'Write the correct form of the verb in brackets: Wash your hands before ___. (eat)', answer: 'Wash your hands before eating.' },
    ],
    quiz: [
      {
        question: 'Have you finished ___ the kitchen?',
        options: ['clean', 'to clean', 'cleaned', 'cleaning'],
        answer: 3,
        explanationMr: 'finish नंतर क्रियापदाचे -ing रूप येते: finished cleaning.',
      },
      {
        question: '___ early is a good habit.',
        options: ['Getting up', 'Get up', 'Got up', 'Gets up'],
        answer: 0,
        explanationMr: 'वाक्याचा कर्ता म्हणून gerund (Getting up) वापरतात.',
      },
      {
        question: 'In which sentence is the -ing word a gerund?',
        options: ['The boy is running.', 'They were painting the wall.', 'Painting is my hobby.', 'I am reading now.'],
        answer: 2,
        explanationMr: 'Painting हा येथे कर्ता, म्हणजे नाम आहे. इतर वाक्यांत -ing रूप चालू क्रिया दाखवते.',
      },
    ],
  },
  {
    id: 'infinitives',
    title: 'Infinitives (to + verb)',
    titleMr: 'Infinitive (to + क्रियापद)',
    level: 'intermediate',
    explanation:
      'An infinitive is to plus the base form of a verb, such as to go or to learn. We use it to show purpose, and after some verbs and adjectives. The verb after to never changes.',
    explanationMr:
      'to आणि क्रियापदाचे मूळ रूप मिळून infinitive होते, उदा. to go, to learn. मराठीत हेतू सांगताना "शिकण्यासाठी", "भेटायला" अशी रूपे वापरतो; इंग्रजीत त्यासाठी to learn, to meet असे म्हणतात. to नंतरचे क्रियापद कधीही बदलत नाही.',
    rules: [
      { en: 'Use an infinitive to show purpose: I went to buy milk.', mr: 'हेतू सांगण्यासाठी infinitive वापरा: I went to buy milk.' },
      { en: 'Use it after want, need, decide, hope, plan, agree and learn.', mr: 'want, need, decide, hope, plan, agree, learn यांच्यानंतर infinitive वापरा.' },
      { en: 'Use it after many adjectives: happy to help, easy to use.', mr: 'अनेक विशेषणांनंतर infinitive येते: happy to help, easy to use.' },
      { en: 'Use not before to for the negative: Try not to be late.', mr: 'नकारासाठी to च्या आधी not लावा: Try not to be late.' },
      { en: 'After let and make, use the base verb without to.', mr: 'let आणि make नंतर to न लावता मूळ क्रियापद वापरा.' },
    ],
    structure: ['Subject + want / need / decide + to + base verb', 'Subject + be + adjective + to + base verb', 'Subject + verb + not + to + base verb', 'let / make + object + base verb'],
    positive: [
      { en: 'I want to improve my English.', mr: 'मला माझे इंग्रजी सुधारायचे आहे.' },
      { en: 'She went to Nagpur to meet her aunt.', mr: 'ती मावशीला भेटायला नागपूरला गेली.' },
      { en: 'This app is easy to use.', mr: 'हे ॲप वापरायला सोपे आहे.' },
    ],
    negative: [
      { en: 'He decided not to sell the house.', mr: 'त्याने घर न विकण्याचा निर्णय घेतला.' },
      { en: "I don't want to argue with you.", mr: 'मला तुझ्याशी वाद घालायचा नाही.' },
      { en: 'Try not to worry.', mr: 'काळजी न करण्याचा प्रयत्न कर.' },
    ],
    questions: [
      { en: 'Do you need to leave now?', mr: 'तुम्हाला आता निघायची गरज आहे का?' },
      { en: 'Would you like to join us?', mr: 'तुम्हाला आमच्यासोबत यायला आवडेल का?' },
      { en: 'Did you forget to lock the door?', mr: 'तू दार लॉक करायला विसरलास का?' },
    ],
    mistakes: [
      { wrong: 'I went to market for buy vegetables.', right: 'I went to the market to buy vegetables.', reasonMr: '"खरेदी करण्यासाठी" मधील "साठी" मुळे for वापरले जाते, पण हेतू सांगताना to + क्रियापद वापरतात.' },
      { wrong: 'She wants to goes home.', right: 'She wants to go home.', reasonMr: 'to नंतर नेहमी क्रियापदाचे मूळ रूप येते; त्याला s, es किंवा ed लागत नाही.' },
      { wrong: 'My mother made me to eat vegetables.', right: 'My mother made me eat vegetables.', reasonMr: 'make + व्यक्ती यानंतर to न लावता क्रियापदाचे मूळ रूप येते.' },
    ],
    exercises: [
      { prompt: 'Write the correct form of the verb in brackets: We decided ___ a new car. (buy)', answer: 'We decided to buy a new car.' },
      { prompt: 'Join the sentences using an infinitive: He is saving money. He wants to study abroad.', answer: 'He is saving money to study abroad.' },
      { prompt: 'Correct the sentence: Let me to help you.', answer: 'Let me help you.' },
      { prompt: 'Correct the sentence: I hope seeing you soon.', answer: 'I hope to see you soon.' },
    ],
    quiz: [
      {
        question: 'I called you ___ you some good news.',
        options: ['for tell', 'to telling', 'to tell', 'for to tell'],
        answer: 2,
        explanationMr: 'फोन करण्याचा हेतू सांगितला आहे, म्हणून to tell वापरतात.',
      },
      {
        question: 'The doctor told him ___ smoke.',
        options: ['to not', 'not to', 'no to', "don't to"],
        answer: 1,
        explanationMr: 'infinitive नकारार्थी करताना not हे to च्या आधी येते: not to smoke.',
      },
      {
        question: 'Which sentence is correct?',
        options: ['He agreed to help us.', 'He agreed helping us.', 'He agreed to helped us.', 'He agreed for help us.'],
        answer: 0,
        explanationMr: 'agree नंतर to + क्रियापदाचे मूळ रूप येते: agreed to help.',
      },
    ],
  },
  {
    id: 'relative-clauses',
    title: 'Relative Clauses (who, which, that, where, whose)',
    titleMr: 'संबंधदर्शक उपवाक्ये (who, which, that, where, whose)',
    level: 'advanced',
    explanation:
      'A relative clause gives more information about a noun. It starts with a word like who, which, that, where or whose. It comes just after the noun that it describes.',
    explanationMr:
      'संबंधदर्शक उपवाक्य नामाबद्दल अधिक माहिती देते. मराठीत "जो मुलगा तिथे उभा आहे, तो माझा भाऊ आहे" अशी जो-तो रचना असते. इंग्रजीत who, which, that नामाच्या लगेच नंतर येतात आणि "तो" साठी वेगळा शब्द लागत नाही: The boy who is standing there is my brother.',
    rules: [
      { en: 'Use who or that for people.', mr: 'व्यक्तींसाठी who किंवा that वापरा.' },
      { en: 'Use which or that for things and animals.', mr: 'वस्तू आणि प्राण्यांसाठी which किंवा that वापरा.' },
      { en: 'Use where for places and whose for possession.', mr: 'ठिकाणांसाठी where आणि मालकी किंवा संबंध दाखवण्यासाठी whose वापरा.' },
      { en: 'You can leave out who, which or that when it is the object: the film (that) I saw.', mr: 'who, which किंवा that कर्म असेल तर ते गाळता येते: the film (that) I saw.' },
      { en: 'Use commas for extra information, and do not use that in such clauses.', mr: 'केवळ अतिरिक्त माहिती देताना स्वल्पविराम वापरा आणि अशा उपवाक्यात that वापरू नका.' },
    ],
    structure: ['person + who / that + verb', 'thing + which / that + (subject) + verb', 'place + where + subject + verb', 'noun + whose + noun + verb'],
    positive: [
      { en: 'The woman who lives next door is a teacher.', mr: 'शेजारी राहणारी बाई शिक्षिका आहे.' },
      { en: 'This is the school where I studied.', mr: 'मी जिथे शिकलो ती शाळा हीच आहे.' },
      { en: 'I have a friend whose father is a farmer.', mr: 'माझा एक मित्र आहे, ज्याचे वडील शेतकरी आहेत.' },
    ],
    negative: [
      { en: "I don't like people who waste water.", mr: 'पाणी वाया घालवणारे लोक मला आवडत नाहीत.' },
      { en: "The laptop that I bought last month doesn't work.", mr: 'मी गेल्या महिन्यात घेतलेला लॅपटॉप चालत नाही.' },
      { en: "This is the only book that I haven't read.", mr: 'मी न वाचलेले हे एकमेव पुस्तक आहे.' },
    ],
    questions: [
      { en: 'Do you know anyone who can fix a fan?', mr: 'पंखा दुरुस्त करू शकणारे कोणी तुमच्या ओळखीचे आहे का?' },
      { en: 'Is this the bus that goes to Satara?', mr: 'साताऱ्याला जाणारी बस हीच आहे का?' },
      { en: 'What is the name of the hotel where you stayed?', mr: 'तुम्ही ज्या हॉटेलमध्ये राहिलात त्याचे नाव काय?' },
    ],
    mistakes: [
      { wrong: 'The man who called me he is my uncle.', right: 'The man who called me is my uncle.', reasonMr: 'मराठीत "ज्याने फोन केला, तो" असे म्हणतो, पण इंग्रजीत who नंतर पुन्हा he वापरत नाहीत.' },
      { wrong: 'This is the phone which I bought it yesterday.', right: 'This is the phone which I bought yesterday.', reasonMr: 'which हे phone च्या जागी आले आहे, म्हणून शेवटी पुन्हा it नको.' },
      { wrong: 'The people which work here are friendly.', right: 'The people who work here are friendly.', reasonMr: 'व्यक्तींसाठी which नाही, तर who वापरतात.' },
    ],
    exercises: [
      { prompt: 'Fill in the blank with who, which or where: This is the shop ___ I buy my clothes.', answer: 'This is the shop where I buy my clothes.' },
      { prompt: 'Join the sentences using who: I met a girl. She speaks five languages.', answer: 'I met a girl who speaks five languages.' },
      { prompt: 'Correct the sentence: The cake that you made it was delicious.', answer: 'The cake that you made was delicious.' },
      { prompt: 'Join the sentences using whose: That is the boy. His bicycle was stolen.', answer: 'That is the boy whose bicycle was stolen.' },
    ],
    quiz: [
      {
        question: 'The student ___ won the prize is from our village.',
        options: ['who', 'which', 'where', 'whose'],
        answer: 0,
        explanationMr: 'student ही व्यक्ती आहे आणि won चा कर्ता हवा आहे, म्हणून who येते.',
      },
      {
        question: 'My brother, ___ lives in Delhi, is visiting us.',
        options: ['that', 'which', 'whose', 'who'],
        answer: 3,
        explanationMr: 'स्वल्पविरामांमधील अतिरिक्त माहितीत that चालत नाही. व्यक्तीसाठी who वापरतात.',
      },
      {
        question: 'Which sentence is correct?',
        options: [
          'The film which I saw it was boring.',
          'The film where I saw was boring.',
          'The film I saw was boring.',
          'The film who I saw was boring.',
        ],
        answer: 2,
        explanationMr: 'that/which येथे कर्म आहे, म्हणून ते गाळता येते: The film I saw. पुन्हा it वापरत नाहीत.',
      },
    ],
  },
  {
    id: 'there-is-there-are',
    title: 'There is / There are',
    titleMr: 'There is / There are ची रचना',
    level: 'beginner',
    explanation:
      'Use there is and there are to say that something exists or is in a place. Use there is with a singular or uncountable noun, and there are with a plural noun. For the past, use there was and there were.',
    explanationMr:
      'एखादी गोष्ट अस्तित्वात आहे किंवा एखाद्या ठिकाणी आहे हे सांगण्यासाठी there is/there are वापरतात. मराठीत आपण "टेबलावर एक पुस्तक आहे" असे थेट म्हणतो; इंग्रजीत वाक्य There is ने सुरू होते. येथे there चा अर्थ "तिथे" असा होत नाही.',
    rules: [
      { en: 'Use there is with a singular noun or an uncountable noun.', mr: 'एकवचनी किंवा न मोजता येणाऱ्या नामासोबत there is वापरा.' },
      { en: 'Use there are with a plural noun.', mr: 'अनेकवचनी नामासोबत there are वापरा.' },
      { en: 'For a question, put is or are before there: Is there a bank here?', mr: 'प्रश्नासाठी is किंवा are हे there च्या आधी ठेवा: Is there a bank here?' },
      { en: 'Use there was and there were for the past, and there will be for the future.', mr: 'भूतकाळासाठी there was/there were आणि भविष्यकाळासाठी there will be वापरा.' },
    ],
    structure: ['There is + a / an + singular noun + place', 'There are + plural noun + place', "There isn't / aren't + noun", 'Is / Are + there + noun?'],
    positive: [
      { en: 'There is a medical shop near my house.', mr: 'माझ्या घराजवळ एक मेडिकल दुकान आहे.' },
      { en: 'There are five people in my family.', mr: 'माझ्या कुटुंबात पाच माणसे आहेत.' },
      { en: 'There was a lot of traffic this morning.', mr: 'आज सकाळी खूप ट्रॅफिक होते.' },
    ],
    negative: [
      { en: "There isn't any sugar in the jar.", mr: 'बरणीत अजिबात साखर नाही.' },
      { en: "There aren't any empty seats.", mr: 'एकही सीट रिकामी नाही.' },
      { en: 'There is no network here.', mr: 'इथे नेटवर्क नाही.' },
    ],
    questions: [
      { en: 'Is there an ATM nearby?', mr: 'जवळपास एटीएम आहे का?' },
      { en: 'Are there any questions?', mr: 'काही प्रश्न आहेत का?' },
      { en: 'How many students are there in your class?', mr: 'तुमच्या वर्गात किती विद्यार्थी आहेत?' },
    ],
    mistakes: [
      { wrong: 'In my village is a river.', right: 'There is a river in my village.', reasonMr: '"माझ्या गावात एक नदी आहे" याचे शब्दशः भाषांतर चुकते. इंग्रजीत There is ने सुरुवात करावी.' },
      { wrong: 'There is many shops in this street.', right: 'There are many shops in this street.', reasonMr: 'shops अनेकवचनी आहे, म्हणून there are वापरावे.' },
      { wrong: 'It has a problem in the report.', right: 'There is a problem in the report.', reasonMr: 'काहीतरी आहे किंवा अस्तित्वात आहे असे सांगताना it has नाही, तर there is वापरतात.' },
    ],
    exercises: [
      { prompt: 'Fill in the blank with is or are: There ___ two chairs in the room.', answer: 'There are two chairs in the room.' },
      { prompt: 'Change to a question: There is a lift in this building.', answer: 'Is there a lift in this building?' },
      { prompt: 'Make the sentence negative: There are some eggs in the fridge.', answer: "There aren't any eggs in the fridge." },
      { prompt: 'Change to the past: There is a meeting at three.', answer: 'There was a meeting at three.' },
    ],
    quiz: [
      {
        question: '___ any good hospitals in this area?',
        options: ['Is there', 'Are there', 'There are', 'Have there'],
        answer: 1,
        explanationMr: 'hospitals अनेकवचनी आहे आणि वाक्य प्रश्नार्थक आहे, म्हणून Are there येते.',
      },
      {
        question: 'There ___ some water in the bucket.',
        options: ['are', 'have', 'were', 'is'],
        answer: 3,
        explanationMr: 'water हे न मोजता येणारे नाम आहे, म्हणून there is वापरतात.',
      },
      {
        question: 'Which sentence is correct?',
        options: [
          'There were many guests at the wedding.',
          'There was many guests at the wedding.',
          'It had many guests at the wedding.',
          'Many guests there at the wedding.',
        ],
        answer: 0,
        explanationMr: 'guests अनेकवचनी आहे आणि घटना भूतकाळातील आहे, म्हणून there were येते.',
      },
    ],
  },
  {
    id: 'punctuation-capitalization',
    title: 'Punctuation and Capital Letters',
    titleMr: 'विरामचिन्हे आणि कॅपिटल अक्षरे',
    level: 'beginner',
    explanation:
      'Punctuation marks make writing clear. Every sentence starts with a capital letter and ends with a full stop, a question mark or an exclamation mark. Names, days, months and the word I also need capital letters.',
    explanationMr:
      'विरामचिन्हांमुळे लिखाण स्पष्ट होते. मराठीच्या देवनागरी लिपीत लहान आणि मोठी (कॅपिटल) अक्षरे नसतात, त्यामुळे इंग्रजी लिहिताना याकडे खास लक्ष द्यावे लागते. वाक्याची सुरुवात, नावे, वार, महिने आणि I हे नेहमी कॅपिटल अक्षराने लिहितात.',
    rules: [
      { en: 'Start every sentence with a capital letter.', mr: 'प्रत्येक वाक्याची सुरुवात कॅपिटल अक्षराने करा.' },
      { en: 'Use capital letters for names, places, languages, days and months, and for I.', mr: 'नावे, ठिकाणे, भाषा, वार, महिने आणि I यांसाठी कॅपिटल अक्षर वापरा.' },
      { en: 'End a statement with a full stop and a question with a question mark.', mr: 'विधानाच्या शेवटी पूर्णविराम आणि प्रश्नाच्या शेवटी प्रश्नचिन्ह द्या.' },
      { en: 'Use commas to separate the items in a list.', mr: 'यादीतील गोष्टी वेगळ्या करण्यासाठी स्वल्पविराम वापरा.' },
      { en: "Use an apostrophe for short forms and possession: don't, Meera's bag.", mr: "संक्षिप्त रूपे आणि मालकी दाखवण्यासाठी apostrophe (') वापरा: don't, Meera's bag." },
    ],
    structure: ['Capital letter + statement + .', 'Capital letter + question + ?', 'item, item and item', "name + 's + noun"],
    positive: [
      { en: 'My friend Asha lives in Nashik.', mr: 'माझी मैत्रीण आशा नाशिकमध्ये राहते.' },
      { en: 'I bought rice, sugar, tea and oil.', mr: 'मी तांदूळ, साखर, चहा आणि तेल विकत घेतले.' },
      { en: "Rahul's exam is on Monday.", mr: 'राहुलची परीक्षा सोमवारी आहे.' },
    ],
    negative: [
      { en: "I don't work on Sundays.", mr: 'मी रविवारी काम करत नाही.' },
      { en: "No, that isn't Priya's car.", mr: 'नाही, ती प्रियाची कार नाही.' },
      { en: "We can't meet in April, but we can meet in May.", mr: 'आपण एप्रिलमध्ये भेटू शकत नाही, पण मेमध्ये भेटू शकतो.' },
    ],
    questions: [
      { en: 'Do you speak English, Hindi or Marathi?', mr: 'तुम्ही इंग्रजी, हिंदी की मराठी बोलता?' },
      { en: "What's your name?", mr: 'तुझे नाव काय आहे?' },
      { en: 'Anil, are you coming to Mumbai on Friday?', mr: 'अनिल, तू शुक्रवारी मुंबईला येतोयस का?' },
    ],
    mistakes: [
      { wrong: 'My brother and i speak marathi.', right: 'My brother and I speak Marathi.', reasonMr: 'I आणि भाषांची नावे नेहमी कॅपिटल अक्षराने लिहितात. देवनागरीत कॅपिटल अक्षरे नसल्यामुळे हे विसरले जाते.' },
      { wrong: 'The dog wagged it\'s tail.', right: 'The dog wagged its tail.', reasonMr: "it's म्हणजे it is किंवा it has. \"त्याचे/त्याची\" या अर्थाने apostrophe शिवाय its लिहितात." },
      { wrong: 'Where are you going.', right: 'Where are you going?', reasonMr: 'प्रश्नाच्या शेवटी पूर्णविराम नाही, तर प्रश्नचिन्ह येते.' },
    ],
    exercises: [
      { prompt: 'Add capital letters and punctuation: my birthday is in october', answer: 'My birthday is in October.' },
      { prompt: 'Add capital letters and punctuation: do you know sunita', answer: 'Do you know Sunita?' },
      { prompt: 'Add commas where needed: We need pens paper glue and tape.', answer: 'We need pens, paper, glue and tape.' },
      { prompt: 'Write the short form: I do not know the answer.', answer: "I don't know the answer." },
    ],
    quiz: [
      {
        question: 'Which sentence is written correctly?',
        options: ['we met Neha on tuesday.', 'We met neha on Tuesday.', 'We met Neha on Tuesday.', 'We met Neha on tuesday.'],
        answer: 2,
        explanationMr: 'वाक्याची सुरुवात (We), व्यक्तीचे नाव (Neha) आणि वार (Tuesday) कॅपिटल अक्षराने लिहितात.',
      },
      {
        question: 'Which one shows that the book belongs to Kiran?',
        options: ['Kirans book', "Kiran's book", "Kirans' book", 'Kiran book'],
        answer: 1,
        explanationMr: "एका व्यक्तीची मालकी दाखवताना नावानंतर 's लावतात: Kiran's book.",
      },
      {
        question: 'Choose the right mark for the end: "What time does the bank open"',
        options: ['Question mark (?)', 'Full stop (.)', 'Comma (,)', 'Exclamation mark (!)'],
        answer: 0,
        explanationMr: 'What time ने प्रश्न विचारला आहे, म्हणून शेवटी प्रश्नचिन्ह येते.',
      },
    ],
  },
];
