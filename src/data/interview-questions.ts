import type { InterviewQuestion } from '@/types/learning';

export const interviewQuestions: InterviewQuestion[] = [
  {
    id: 'self-introduction-1',
    category: 'self-introduction',
    question: 'Please introduce yourself.',
    questionMr: 'कृपया तुमची ओळख करून द्या.',
    answer:
      'Good morning, my name is [name] and I am from Pune. I am a software developer with [2] years of experience. I mostly build web applications with React. I am now looking for a role where I can handle bigger projects.',
    explanationMr:
      'या उत्तरात नाव, गाव, अनुभव आणि पुढचे ध्येय एवढेच थोडक्यात सांगितले आहे. ओळख एका मिनिटात संपवा आणि कामाशी संबंधित माहितीवर भर द्या.',
    vocabulary: [
      { en: 'introduce', mr: 'ओळख करून देणे' },
      { en: 'experience', mr: 'अनुभव' },
      { en: 'role', mr: 'भूमिका / पद' },
    ],
    alternatives: [
      'I am [name], a web developer with [2] years of experience in React and JavaScript.',
      'My name is [name]. I build web applications and enjoy solving practical problems.',
    ],
  },
  {
    id: 'self-introduction-2',
    category: 'self-introduction',
    question: 'Can you tell us about your education?',
    questionMr: 'तुमच्या शिक्षणाबद्दल सांगू शकाल का?',
    answer:
      'I completed my degree in computer science in [year]. My favourite subjects were programming and databases. In the final year, I built a library management system with three classmates. That project taught me how to work in a team.',
    explanationMr:
      'येथे पदवी, आवडते विषय आणि शेवटच्या वर्षाचा प्रोजेक्ट सांगितला आहे. सर्व परीक्षांचे गुण सांगत बसू नका. शिक्षणातून काय शिकलात ते सांगा.',
    vocabulary: [
      { en: 'degree', mr: 'पदवी' },
      { en: 'subject', mr: 'विषय' },
      { en: 'classmate', mr: 'वर्गमित्र' },
    ],
    alternatives: [
      'I have a degree in computer science, and my final-year project was a library management system.',
      'I graduated in [year] and then completed a practical course in web development.',
    ],
  },
  {
    id: 'self-introduction-3',
    category: 'self-introduction',
    question: 'How would you introduce yourself to a new client?',
    questionMr: 'नवीन क्लायंटला तुम्ही स्वतःची ओळख कशी करून द्याल?',
    answer:
      'I would keep it short and clear. I would say, "Hello, I am [name], and I will be your main contact for this project." Then I would explain what my team will do. Finally, I would ask the client about their expectations.',
    explanationMr:
      'क्लायंटला तुमचे नाव आणि प्रोजेक्टमधील तुमची जबाबदारी लगेच कळली पाहिजे. स्वतःबद्दल जास्त न बोलता त्यांच्या अपेक्षा विचारा. त्यातून तुमचा व्यावसायिक दृष्टिकोन दिसतो.',
    vocabulary: [
      { en: 'client', mr: 'ग्राहक / क्लायंट' },
      { en: 'main contact', mr: 'संपर्काची मुख्य व्यक्ती' },
      { en: 'expectation', mr: 'अपेक्षा' },
    ],
    alternatives: [
      'I would give my name, explain my role, and ask what matters most to the client.',
      'I would greet the client politely and tell them how I can help on the project.',
    ],
  },
  {
    id: 'self-introduction-4',
    category: 'self-introduction',
    question: 'Which three words describe you best?',
    questionMr: 'कोणते तीन शब्द तुमचे सर्वात चांगले वर्णन करतात?',
    answer:
      'I would say reliable, curious and patient. I am reliable because I finish my work on time. I am curious, so I like to learn how things work. I also stay patient when a problem takes longer than expected.',
    explanationMr:
      'उमेदवाराने तीन गुण निवडले आहेत आणि प्रत्येकासाठी एक छोटे कारण दिले आहे. फक्त शब्द सांगून थांबू नका. कामाशी जोडता येतील असेच गुण निवडा.',
    vocabulary: [
      { en: 'reliable', mr: 'विश्वासार्ह' },
      { en: 'curious', mr: 'जिज्ञासू' },
      { en: 'patient', mr: 'संयमी' },
    ],
    alternatives: [
      'Honest, organised and calm. My colleagues often say this about me.',
      'I am hard-working, friendly and always ready to learn.',
    ],
  },
  {
    id: 'about-yourself-1',
    category: 'about-yourself',
    question: 'Tell me something about yourself that is not on your resume.',
    questionMr: 'तुमच्या रेझ्युमेमध्ये नसलेली एखादी गोष्ट सांगा.',
    answer:
      'I teach basic computer skills to children in my area on Sundays. It has made me better at explaining things in simple words. This also helps me at work when I talk to people who are not technical.',
    explanationMr:
      'उमेदवार रविवारी मुलांना कॉम्प्युटर शिकवतो आणि त्याचा कामात कसा उपयोग होतो ते सांगतो. तुमची एखादी खरी सवय किंवा छंद निवडा. ती गोष्ट कामाच्या एखाद्या कौशल्याशी जोडा.',
    vocabulary: [
      { en: 'resume', mr: 'रेझ्युमे / कामाच्या माहितीचा गोषवारा' },
      { en: 'explain', mr: 'समजावून सांगणे' },
      { en: 'skill', mr: 'कौशल्य' },
    ],
    alternatives: [
      'I run long distances, and it has taught me discipline and patience.',
      'I write short technical notes for my friends, which keeps my own basics strong.',
    ],
  },
  {
    id: 'about-yourself-2',
    category: 'about-yourself',
    question: 'What do you like to do in your free time?',
    questionMr: 'मोकळ्या वेळेत तुम्हाला काय करायला आवडते?',
    answer:
      'I enjoy reading and playing cricket with my friends. Reading helps me relax after work. Cricket keeps me active and teaches me team spirit. I also spend some time learning new tools at the weekend.',
    explanationMr:
      'छंद सांगताना त्यातून काय मिळते तेही सांगितले आहे. खरे छंदच सांगा, कारण त्यावर पुढचा प्रश्न येऊ शकतो.',
    vocabulary: [
      { en: 'free time', mr: 'मोकळा वेळ' },
      { en: 'relax', mr: 'आराम करणे' },
      { en: 'team spirit', mr: 'संघभावना' },
    ],
    alternatives: [
      'I like cooking and trekking because they refresh my mind.',
      'I usually read or listen to music, and I spend Sundays with my family.',
    ],
  },
  {
    id: 'about-yourself-3',
    category: 'about-yourself',
    question: 'What motivates you at work?',
    questionMr: 'कामात तुम्हाला कशामुळे प्रेरणा मिळते?',
    answer:
      "I feel motivated when my work makes someone's job easier. For example, I once built a small report that saved our support team an hour every day. Their thanks meant a lot to me. I also enjoy learning something new in every project.",
    explanationMr:
      'आपल्या कामाचा इतरांना उपयोग झाला की प्रेरणा मिळते, असे या उत्तरात सांगितले आहे. पगार हेच एकमेव कारण सांगू नका. एक खरे आणि छोटे उदाहरण द्या.',
    vocabulary: [
      { en: 'motivate', mr: 'प्रेरणा देणे' },
      { en: 'support team', mr: 'सपोर्ट टीम / साहाय्य करणारी टीम' },
      { en: 'save time', mr: 'वेळ वाचवणे' },
    ],
    alternatives: [
      'Solving a difficult problem with my team gives me real satisfaction.',
      'Clear goals and the chance to learn keep me motivated.',
    ],
  },
  {
    id: 'about-yourself-4',
    category: 'about-yourself',
    question: 'Where do you see yourself in five years?',
    questionMr: 'पाच वर्षांनंतर तुम्ही स्वतःला कुठे पाहता?',
    answer:
      'In five years, I want to be a senior developer who can lead a small team. For that, I am improving my technical and communication skills. I would like to grow with one company and take more responsibility step by step.',
    explanationMr:
      'उमेदवाराला वरिष्ठ डेव्हलपर व्हायचे आहे आणि त्यासाठी तो काय करत आहे तेही सांगतो. वास्तवाला धरून असलेले ध्येय सांगा. ते ध्येय या नोकरीशी सुसंगत असले पाहिजे.',
    vocabulary: [
      { en: 'senior', mr: 'वरिष्ठ' },
      { en: 'lead', mr: 'नेतृत्व करणे' },
      { en: 'step by step', mr: 'टप्प्याटप्प्याने' },
    ],
    alternatives: [
      'I see myself as an expert in my field, helping junior colleagues to grow.',
      'I would like to be leading projects and making important technical decisions.',
    ],
  },
  {
    id: 'current-project-1',
    category: 'current-project',
    question: 'Can you describe your current project?',
    questionMr: 'तुमच्या सध्याच्या प्रोजेक्टबद्दल सांगाल का?',
    answer:
      'I am working on an online booking system for clinics. Patients can choose a doctor and book a time. We use React for the frontend and Node.js for the backend. I am responsible for the booking screens.',
    explanationMr:
      'आधी प्रोजेक्ट कशासाठी आहे, मग टेक्नॉलॉजी आणि शेवटी स्वतःचे काम, असा क्रम येथे ठेवला आहे. प्रोजेक्ट सोप्या शब्दांत सांगा. क्लायंटची गोपनीय माहिती देऊ नका.',
    vocabulary: [
      { en: 'booking system', mr: 'बुकिंग करण्याची प्रणाली' },
      { en: 'current', mr: 'सध्याचा' },
      { en: 'responsible for', mr: 'ची जबाबदारी असलेला' },
    ],
    alternatives: [
      'It is a booking application for clinics, and I develop its user interface.',
      'My current project helps patients book appointments online. I work on the frontend.',
    ],
  },
  {
    id: 'current-project-2',
    category: 'current-project',
    question: 'What is the biggest challenge in your current project?',
    questionMr: 'सध्याच्या प्रोजेक्टमधील सर्वात मोठे आव्हान कोणते आहे?',
    answer:
      'The biggest challenge is that the requirements change often. To manage this, we work in short sprints and show our progress every two weeks. I also write down every change and confirm it with the client. This has reduced confusion a lot.',
    explanationMr:
      'कामाच्या गरजा वारंवार बदलतात, हे आव्हान आणि त्यावरचा उपाय दोन्ही येथे सांगितले आहेत. फक्त अडचण सांगून थांबू नका. तुम्ही ती कशी हाताळता यावर भर द्या.',
    vocabulary: [
      { en: 'challenge', mr: 'आव्हान' },
      { en: 'requirement', mr: 'गरज / आवश्यकता' },
      { en: 'confusion', mr: 'गोंधळ' },
    ],
    alternatives: [
      'Our deadlines are tight, so we plan carefully and finish the most important work first.',
      'The old code is hard to change, so we are improving it in small, safe steps.',
    ],
  },
  {
    id: 'current-project-3',
    category: 'current-project',
    question: 'Which technologies do you use in your project, and why?',
    questionMr: 'तुमच्या प्रोजेक्टमध्ये तुम्ही कोणत्या टेक्नॉलॉजी वापरता आणि का?',
    answer:
      'We use Next.js, TypeScript and a PostgreSQL database. Next.js helps our pages load quickly. TypeScript finds many mistakes before we run the code. We chose PostgreSQL because our data has many relations.',
    explanationMr:
      'प्रत्येक टेक्नॉलॉजीसोबत ती निवडण्याचे कारण दिले आहे. फक्त नावांची यादी सांगू नका. तुम्ही स्वतः वापरलेल्या टेक्नॉलॉजीबद्दलच बोला.',
    vocabulary: [
      { en: 'database', mr: 'डेटाबेस / माहितीचा साठा' },
      { en: 'relation', mr: 'संबंध' },
      { en: 'load', mr: 'लोड होणे' },
    ],
    alternatives: [
      'We use React because the team knows it well and its components are easy to reuse.',
      'Our main tools are Next.js and TypeScript. They give us speed and fewer errors.',
    ],
  },
  {
    id: 'current-project-4',
    category: 'current-project',
    question: 'How does your team track the progress of the project?',
    questionMr: 'तुमची टीम प्रोजेक्टच्या प्रगतीचा मागोवा कसा ठेवते?',
    answer:
      'We have a short meeting every morning. Each person says what is done and what is blocked. All tasks are on a shared board, so everyone can see their status. At the end of each sprint, we review our work together.',
    explanationMr:
      'रोजची छोटी मीटिंग, टास्क बोर्ड आणि स्प्रिंटच्या शेवटी आढावा, अशी कामाची पद्धत येथे सांगितली आहे. तुमची टीम प्रत्यक्षात जे करते तेच क्रमाने सांगा.',
    vocabulary: [
      { en: 'track', mr: 'मागोवा ठेवणे' },
      { en: 'progress', mr: 'प्रगती' },
      { en: 'status', mr: 'सद्यस्थिती' },
      { en: 'review', mr: 'आढावा घेणे' },
    ],
    alternatives: [
      'We use a task board and discuss any delays in our daily meeting.',
      'Our lead shares a weekly report, and we update our tasks every day.',
    ],
  },
  {
    id: 'responsibilities-1',
    category: 'responsibilities',
    question: 'What are your main responsibilities in your present job?',
    questionMr: 'सध्याच्या नोकरीत तुमच्या मुख्य जबाबदाऱ्या कोणत्या आहेत?',
    answer:
      "My main responsibility is to develop new features for our web application. I also fix bugs and review my teammates' code. Once a week, I join a call with the client to discuss progress.",
    explanationMr:
      'मुख्य काम आधी आणि इतर कामे नंतर सांगितली आहेत. तीन-चार महत्त्वाच्या जबाबदाऱ्या पुरेशा आहेत. ज्या पदासाठी मुलाखत आहे त्याच्याशी जुळणारी कामे आधी सांगा.',
    vocabulary: [
      { en: 'responsibility', mr: 'जबाबदारी' },
      { en: 'feature', mr: 'सुविधा / फीचर' },
      { en: 'discuss', mr: 'चर्चा करणे' },
    ],
    alternatives: [
      'I build features, fix bugs and support the testing team before each release.',
      'I handle the frontend work and coordinate with the designers and backend developers.',
    ],
  },
  {
    id: 'responsibilities-2',
    category: 'responsibilities',
    question: 'What does a typical working day look like for you?',
    questionMr: 'तुमचा कामाचा एक नेहमीचा दिवस कसा असतो?',
    answer:
      'I start by checking my messages and tasks. At ten, we have a short team meeting. After that, I write code until lunch. In the afternoon, I review code, test my work and plan the next day.',
    explanationMr:
      'सकाळपासून संध्याकाळपर्यंतचे काम क्रमाने सांगितले आहे. रोजच्या सवयींबद्दल बोलताना simple present tense वापरा.',
    vocabulary: [
      { en: 'typical', mr: 'नेहमीचा' },
      { en: 'task', mr: 'काम / टास्क' },
      { en: 'plan', mr: 'नियोजन करणे' },
    ],
    alternatives: [
      'My mornings are for development, and my afternoons are for meetings and testing.',
      'I plan my tasks first, finish the urgent ones, and update my manager in the evening.',
    ],
  },
  {
    id: 'responsibilities-3',
    category: 'responsibilities',
    question: 'How do you prioritise your work when everything is urgent?',
    questionMr: 'सगळीच कामे तातडीची असतील तर तुम्ही प्राधान्य कसे ठरवता?',
    answer:
      'First, I list all the tasks and check their deadlines. Then I see which task affects the most people. If two tasks are equally important, I ask my manager which one should come first. I also tell the others when they can expect their work.',
    explanationMr:
      'कामांची यादी, त्यांचा परिणाम आणि मॅनेजरशी चर्चा, अशी पद्धत या उत्तरात आहे. तुम्ही घाबरून न जाता विचारपूर्वक निर्णय घेता हे दाखवा.',
    vocabulary: [
      { en: 'prioritise', mr: 'प्राधान्य ठरवणे' },
      { en: 'urgent', mr: 'तातडीचे' },
      { en: 'deadline', mr: 'अंतिम मुदत' },
      { en: 'affect', mr: 'परिणाम करणे' },
    ],
    alternatives: [
      'I compare the impact and the deadline of each task, and then decide the order.',
      'I speak to my manager early, agree on the priorities and focus on one task at a time.',
    ],
  },
  {
    id: 'responsibilities-4',
    category: 'responsibilities',
    question: 'Have you ever taken on work outside your role?',
    questionMr: 'तुमच्या भूमिकेबाहेरचे काम तुम्ही कधी केले आहे का?',
    answer:
      'Yes, I have. Once our tester was on leave just before a release. I wrote the test cases and tested the main features myself. We released on time, and I learned a lot about testing.',
    explanationMr:
      'टेस्टर रजेवर असताना उमेदवाराने स्वतः टेस्टिंग केले, असे हे उदाहरण आहे. परिस्थिती, तुम्ही केलेले काम आणि निकाल या क्रमाने सांगा. तक्रारीचा सूर टाळा.',
    vocabulary: [
      { en: 'on leave', mr: 'रजेवर' },
      { en: 'release', mr: 'प्रकाशन / रिलीज' },
      { en: 'test case', mr: 'चाचणीचा नमुना / टेस्ट केस' },
    ],
    alternatives: [
      'Yes, I trained two new employees although it was not part of my job.',
      'Yes, I often help the support team when customers report a technical problem.',
    ],
  },
  {
    id: 'experience-1',
    category: 'experience',
    question: 'How much work experience do you have?',
    questionMr: 'तुम्हाला किती वर्षांचा कामाचा अनुभव आहे?',
    answer:
      'I have [3] years of experience in web development. I started as a trainee and became a developer after six months. Since then, I have worked on two large projects. Most of my work has been in React and TypeScript.',
    explanationMr:
      'एकूण अनुभव, सुरुवात आणि आतापर्यंतची प्रगती थोडक्यात सांगितली आहे. अनुभवाचा आकडा खरा सांगा. तो रेझ्युमेशी जुळला पाहिजे.',
    vocabulary: [
      { en: 'trainee', mr: 'प्रशिक्षणार्थी' },
      { en: 'since then', mr: 'तेव्हापासून' },
      { en: 'web development', mr: 'वेबसाइट व वेब ॲप तयार करण्याचे काम' },
    ],
    alternatives: [
      'I have worked as a frontend developer for [3] years.',
      'I am a fresher, but I have completed two practical projects and an internship.',
    ],
  },
  {
    id: 'experience-2',
    category: 'experience',
    question: 'What is your greatest professional achievement?',
    questionMr: 'तुमचे सर्वात मोठे व्यावसायिक यश कोणते?',
    answer:
      'Our product page used to take eight seconds to open. I studied the problem, reduced the image sizes and removed unused code. After that, the page opened in about two seconds. The client was very happy with the result.',
    explanationMr:
      'पेज उघडायला लागणारा वेळ आठ सेकंदांवरून दोन सेकंदांवर आणला, हे यश आकड्यांसह सांगितले आहे. समस्या, तुम्ही केलेले काम आणि निकाल असा क्रम ठेवा. आकडे खरे असू द्या.',
    vocabulary: [
      { en: 'achievement', mr: 'यश / कामगिरी' },
      { en: 'reduce', mr: 'कमी करणे' },
      { en: 'unused', mr: 'न वापरलेला' },
    ],
    alternatives: [
      'I led my first release without any major bugs, and I am proud of that.',
      'I automated a weekly report and saved my team several hours of manual work.',
    ],
  },
  {
    id: 'experience-3',
    category: 'experience',
    question: 'Tell me about a mistake you made at work and what you learned.',
    questionMr: 'कामात झालेली एखादी चूक आणि त्यातून तुम्ही काय शिकलात ते सांगा.',
    answer:
      'I once released a change without testing it on a mobile phone. Some users could not see the payment button. I told my manager at once and fixed it within an hour. Now I always test on different screens before a release.',
    explanationMr:
      'उमेदवाराने चूक मान्य केली, ती लगेच दुरुस्त केली आणि सवय बदलली. मी कधीच चुकत नाही, असे म्हणू नका. चुकीतून काय शिकलात यावर उत्तर संपवा.',
    vocabulary: [
      { en: 'mistake', mr: 'चूक' },
      { en: 'at once', mr: 'लगेच' },
      { en: 'fix', mr: 'दुरुस्त करणे' },
    ],
    alternatives: [
      'I once misunderstood a requirement. Since then, I confirm the details in writing.',
      'I gave a very short estimate once. Now I add time for testing and review.',
    ],
  },
  {
    id: 'experience-4',
    category: 'experience',
    question: 'You do not have much experience in this field. How will you manage?',
    questionMr: 'या क्षेत्रात तुम्हाला फारसा अनुभव नाही. तुम्ही कसे सांभाळाल?',
    answer:
      'That is true, but I learn quickly. I have already completed two practice projects in this field. In my last job, I learned a new tool in three weeks and used it in a live project. I will ask questions early and work hard to catch up.',
    explanationMr:
      'अनुभव कमी असल्याचे मान्य करून शिकण्याची तयारी उदाहरणासह दाखवली आहे. बचावात्मक होऊ नका. तुम्ही आधीच काय शिकलात ते सांगा.',
    vocabulary: [
      { en: 'field', mr: 'क्षेत्र' },
      { en: 'quickly', mr: 'पटकन' },
      { en: 'catch up', mr: 'इतरांच्या बरोबरीला येणे' },
    ],
    alternatives: [
      'My basics are strong, and I am ready to put in extra effort in the first few months.',
      'I may be new to this field, but my problem-solving skills will be useful here.',
    ],
  },
  {
    id: 'strengths-weaknesses-1',
    category: 'strengths-weaknesses',
    question: 'What are your strengths?',
    questionMr: 'तुमची बलस्थाने कोणती आहेत?',
    answer:
      'My main strength is that I stay calm under pressure. Last year, our website stopped working during a sale. I checked the logs step by step and found the cause in twenty minutes. I am also good at explaining technical things simply.',
    explanationMr:
      'दडपणाखाली शांत राहणे हे बलस्थान प्रत्यक्ष प्रसंगातून दाखवले आहे. एक किंवा दोन बलस्थाने निवडा. प्रत्येकासाठी पुरावा म्हणून एक उदाहरण द्या.',
    vocabulary: [
      { en: 'strength', mr: 'बलस्थान' },
      { en: 'under pressure', mr: 'दडपणाखाली' },
      { en: 'cause', mr: 'कारण' },
    ],
    alternatives: [
      'I am organised, and I rarely miss a deadline.',
      'My strengths are clear communication and attention to detail.',
    ],
  },
  {
    id: 'strengths-weaknesses-2',
    category: 'strengths-weaknesses',
    question: 'What is your biggest weakness?',
    questionMr: 'तुमचा सर्वात मोठा कमकुवतपणा कोणता?',
    answer:
      'I used to feel nervous when I spoke in front of many people. To improve, I started giving short demos to my own team. Now I feel much more confident. I am still working on it.',
    explanationMr:
      'खरा कमकुवतपणा सांगून त्यावर कसे काम चालू आहे ते स्पष्ट केले आहे. मुख्य कामालाच अडथळा ठरेल असा कमकुवतपणा सांगू नका. सुधारणेसाठी काय करता यावर भर द्या.',
    vocabulary: [
      { en: 'weakness', mr: 'कमकुवतपणा' },
      { en: 'nervous', mr: 'घाबरलेला / अस्वस्थ' },
      { en: 'confident', mr: 'आत्मविश्वास असलेला' },
    ],
    alternatives: [
      'I sometimes spend too long on small details, so I now set a time limit for each task.',
      'I found it hard to say no, but I am learning to discuss priorities openly.',
    ],
  },
  {
    id: 'strengths-weaknesses-3',
    category: 'strengths-weaknesses',
    question: 'How do you handle criticism?',
    questionMr: 'तुम्ही टीका कशी हाताळता?',
    answer:
      'I listen carefully and try not to take it personally. If something is not clear, I ask for an example. Then I decide what I need to change. Honest feedback has helped me write better code.',
    explanationMr:
      'टीका मनाला लावून न घेता त्यातून सुधारणा करतो, असा या उत्तराचा अर्थ आहे. बोलताना शांत आणि मोकळेपणाचा सूर ठेवा.',
    vocabulary: [
      { en: 'criticism', mr: 'टीका' },
      { en: 'take it personally', mr: 'मनाला लावून घेणे' },
      { en: 'feedback', mr: 'अभिप्राय' },
    ],
    alternatives: [
      'I see feedback as a chance to improve, so I thank the person and act on it.',
      'I stay calm, understand the point and check my work again.',
    ],
  },
  {
    id: 'strengths-weaknesses-4',
    category: 'strengths-weaknesses',
    question: 'Which skill are you trying to improve at the moment?',
    questionMr: 'सध्या तुम्ही कोणते कौशल्य सुधारण्याचा प्रयत्न करत आहात?',
    answer:
      'I am working on my spoken English. I speak with a friend in English for twenty minutes every day. I also write down new words and use them at work. I can already see a difference in my meetings.',
    explanationMr:
      'इंग्रजी बोलणे सुधारण्यासाठी रोज काय करतो हे नेमके सांगितले आहे. मी प्रयत्न करतोय, एवढेच म्हणू नका. तुमची पद्धत आणि झालेली प्रगती सांगा.',
    vocabulary: [
      { en: 'improve', mr: 'सुधारणे' },
      { en: 'spoken', mr: 'बोलण्यातील' },
      { en: 'difference', mr: 'फरक' },
    ],
    alternatives: [
      'I am learning automated testing through an online course.',
      'I am improving my time management by planning each day in advance.',
    ],
  },
  {
    id: 'job-change-1',
    category: 'job-change',
    question: 'Why do you want to leave your current job?',
    questionMr: 'तुम्हाला सध्याची नोकरी का सोडायची आहे?',
    answer:
      'I have learned a lot in my current job, and I am thankful for that. However, my work has been similar for the last two years. I am now ready for bigger challenges. This role offers the kind of work I am looking for.',
    explanationMr:
      'सध्याच्या नोकरीबद्दल आदर ठेवून नवीन आव्हानांची इच्छा व्यक्त केली आहे. जुन्या कंपनीबद्दल किंवा बॉसबद्दल वाईट बोलू नका.',
    vocabulary: [
      { en: 'thankful', mr: 'आभारी' },
      { en: 'similar', mr: 'सारखे' },
      { en: 'offer', mr: 'देऊ करणे' },
    ],
    alternatives: [
      'I want to work on larger products and grow as a developer.',
      'There is limited scope for growth in my present role, so I am looking for a new challenge.',
    ],
  },
  {
    id: 'job-change-2',
    category: 'job-change',
    question: 'Why do you want to join our company?',
    questionMr: 'तुम्हाला आमच्या कंपनीत का यायचे आहे?',
    answer:
      'I read about your products and I like how simple they are to use. The job description also matches my skills in React. I have heard that your teams share knowledge openly. I think I can contribute here and keep learning.',
    explanationMr:
      'कंपनीची उत्पादने, कामाचे स्वरूप आणि तिथली संस्कृती अशी तीन कारणे दिली आहेत. मुलाखतीपूर्वी कंपनीची वेबसाइट नक्की वाचा. त्यातील एखादी नेमकी गोष्ट उत्तरात सांगा.',
    vocabulary: [
      { en: 'job description', mr: 'कामाचे वर्णन' },
      { en: 'match', mr: 'जुळणे' },
      { en: 'contribute', mr: 'योगदान देणे' },
    ],
    alternatives: [
      'Your work in this field interests me, and my skills fit this role well.',
      'I want to join a company that values quality, and your products show that.',
    ],
  },
  {
    id: 'job-change-3',
    category: 'job-change',
    question: 'Why is there a gap in your career?',
    questionMr: 'तुमच्या करिअरमध्ये खंड का आहे?',
    answer:
      'I took a break of [6] months to look after a family member. During that time, I completed an online course in JavaScript. The situation at home is fine now. I am fully ready to work again.',
    explanationMr:
      'खंडाचे कारण प्रामाणिकपणे आणि थोडक्यात सांगितले आहे. खासगी तपशील देण्याची गरज नाही. त्या काळात काय शिकलात आणि आता काम करायला तयार आहात, हे सांगा.',
    vocabulary: [
      { en: 'gap', mr: 'खंड / मधला काळ' },
      { en: 'look after', mr: 'काळजी घेणे' },
      { en: 'situation', mr: 'परिस्थिती' },
    ],
    alternatives: [
      'I took a planned break to study, and I am now ready to return to full-time work.',
      'My last project ended suddenly, so I used the time to improve my technical skills.',
    ],
  },
  {
    id: 'job-change-4',
    category: 'job-change',
    question: 'What is your notice period, and when can you join?',
    questionMr: 'तुमचा नोटीस पिरियड किती आहे आणि तुम्ही कधी रुजू होऊ शकता?',
    answer:
      'My notice period is [60] days. I can request an early release after I hand over my work. If my company agrees, I can join in about [30] days. I will confirm the exact date as soon as I resign.',
    explanationMr:
      'नोटीस पिरियड स्पष्ट सांगून लवकर रुजू होण्याची शक्यताही सांगितली आहे. खात्री नसेल तर लवकर येण्याचे वचन देऊ नका.',
    vocabulary: [
      { en: 'notice period', mr: 'राजीनाम्यानंतर काम करण्याचा ठरलेला काळ' },
      { en: 'hand over', mr: 'काम सोपवणे' },
      { en: 'resign', mr: 'राजीनामा देणे' },
    ],
    alternatives: [
      'I am serving my notice period now, and I can join from [date].',
      'I can join immediately, as I am not working at present.',
    ],
  },
  {
    id: 'why-hire-you-1',
    category: 'why-hire-you',
    question: 'Why should we hire you?',
    questionMr: 'आम्ही तुम्हाला का निवडावे?',
    answer:
      'You need someone who can build React applications and work well with a team. I have done both for the last [2] years. I take responsibility for my work and ask for help when I need it. I believe I can be useful to your team from the first month.',
    explanationMr:
      'कंपनीची गरज आधी सांगून ती आपण कशी पूर्ण करू शकतो हे स्पष्ट केले आहे. कामाचे वर्णन वाचून तुमची दोन-तीन कौशल्ये त्याच्याशी जोडा. आत्मविश्वासाने बोला, पण बढाई मारू नका.',
    vocabulary: [
      { en: 'hire', mr: 'नोकरीवर घेणे' },
      { en: 'take responsibility', mr: 'जबाबदारी घेणे' },
      { en: 'useful', mr: 'उपयोगी' },
    ],
    alternatives: [
      'My skills match this role, and I have handled similar projects before.',
      'I bring technical knowledge, a positive attitude and a habit of finishing what I start.',
    ],
  },
  {
    id: 'why-hire-you-2',
    category: 'why-hire-you',
    question: 'What makes you different from other candidates?',
    questionMr: 'इतर उमेदवारांपेक्षा तुमच्यात वेगळे काय आहे?',
    answer:
      "I do not know the other candidates, but I can tell you about myself. I have worked in both customer support and development. So I understand the user's problem as well as the code. This helps me build features that people really use.",
    explanationMr:
      'इतरांशी तुलना न करता स्वतःचा वेगळा अनुभव सांगितला आहे. इतर उमेदवारांना कमी लेखू नका. तुमच्या कौशल्यांचा दुर्मीळ मेळ शोधून तो सांगा.',
    vocabulary: [
      { en: 'candidate', mr: 'उमेदवार' },
      { en: 'customer support', mr: 'ग्राहक सेवा' },
      { en: 'as well as', mr: 'त्याचबरोबर' },
    ],
    alternatives: [
      'I combine good coding skills with clear communication, and that saves time for the whole team.',
      "I look at a problem from the user's side first, and then choose the technology.",
    ],
  },
  {
    id: 'why-hire-you-3',
    category: 'why-hire-you',
    question: 'What can you contribute in your first three months?',
    questionMr: 'पहिल्या तीन महिन्यांत तुम्ही काय योगदान देऊ शकता?',
    answer:
      'In the first month, I will learn your product and your way of working. In the second month, I will fix bugs and complete small features. By the third month, I expect to handle a full feature on my own.',
    explanationMr:
      'प्रत्येक महिन्यासाठी एक स्पष्ट टप्पा सांगितला आहे. पहिल्या दिवसापासून सगळे बदलून टाकीन, असे म्हणू नका. आधी समजून घेणे आणि मग जबाबदारी वाढवणे हा क्रम ठेवा.',
    vocabulary: [
      { en: 'expect', mr: 'अपेक्षा करणे' },
      { en: 'complete', mr: 'पूर्ण करणे' },
      { en: 'on my own', mr: 'स्वतःहून / एकट्याने' },
    ],
    alternatives: [
      'I will understand the project quickly and start with small, useful improvements.',
      'I can help with pending bugs early while I learn the larger system.',
    ],
  },
  {
    id: 'why-hire-you-4',
    category: 'why-hire-you',
    question: 'Are you overqualified for this position?',
    questionMr: 'या पदासाठी तुमची पात्रता गरजेपेक्षा जास्त आहे का?',
    answer:
      'I may have more experience than you asked for, but this work truly interests me. My experience means I will need less training. I can also guide junior members when needed. I am looking for good work, not just a big title.',
    explanationMr:
      'जास्त अनुभव हा कंपनीसाठी फायदाच आहे, असे पटवून दिले आहे. तुम्ही लवकर सोडून जाल अशी भीती कंपनीला असू शकते. म्हणून या कामात खरोखर रस असल्याचे सांगा.',
    vocabulary: [
      { en: 'overqualified', mr: 'गरजेपेक्षा जास्त पात्र' },
      { en: 'guide', mr: 'मार्गदर्शन करणे' },
      { en: 'title', mr: 'पदनाम' },
    ],
    alternatives: [
      'I see my extra experience as a benefit to your team, not a problem.',
      'I chose this role carefully because it matches what I want to do next.',
    ],
  },
  {
    id: 'salary-expectations-1',
    category: 'salary-expectations',
    question: 'What are your salary expectations?',
    questionMr: 'तुमची पगाराची अपेक्षा किती आहे?',
    answer:
      'Based on my experience and the market rate, I am expecting between [amount] and [amount] per year. The role is also important to me. I am open to discussion if the overall package is good.',
    explanationMr:
      'एक ठरावीक आकडा न सांगता वाजवी मर्यादा सांगितली आहे आणि चर्चेची तयारी दाखवली आहे. मुलाखतीपूर्वी बाजारातील पगाराची माहिती घ्या.',
    vocabulary: [
      { en: 'salary', mr: 'पगार' },
      { en: 'market rate', mr: 'बाजारातील प्रचलित दर' },
      { en: 'open to discussion', mr: 'चर्चेसाठी तयार' },
    ],
    alternatives: [
      'I would like to know more about the role first. May I ask what budget you have in mind?',
      'I expect a fair salary that matches my skills and responsibilities.',
    ],
  },
  {
    id: 'salary-expectations-2',
    category: 'salary-expectations',
    question: 'What is your current salary?',
    questionMr: 'तुमचा सध्याचा पगार किती आहे?',
    answer:
      'My current salary is [amount] per year, including a small bonus. I would like the new offer to reflect the responsibilities of this role. I can share my salary slips later if you need them.',
    explanationMr:
      'सध्याचा पगार प्रामाणिकपणे सांगून नवीन पदाच्या जबाबदारीकडे लक्ष वेधले आहे. खोटा आकडा सांगू नका, कारण कंपनी पगाराची पावती मागू शकते.',
    vocabulary: [
      { en: 'including', mr: 'सह / धरून' },
      { en: 'reflect', mr: 'दर्शवणे' },
      { en: 'salary slip', mr: 'पगाराची पावती' },
    ],
    alternatives: [
      'I earn [amount] per year at present, plus health insurance.',
      'I would prefer to discuss the value of this role rather than my present salary.',
    ],
  },
  {
    id: 'salary-expectations-3',
    category: 'salary-expectations',
    question: 'Our budget is lower than your expectation. Would you still accept?',
    questionMr: 'आमचे बजेट तुमच्या अपेक्षेपेक्षा कमी आहे. तरीही तुम्ही स्वीकाराल का?',
    answer:
      'Thank you for being open about it. I am very interested in this role, so I would like to find a middle way. Could we agree on a salary review after six months? I would also like to understand the other benefits.',
    explanationMr:
      'लगेच नकार न देता मधला मार्ग सुचवला आहे. सहा महिन्यांनी पगाराचा आढावा किंवा इतर सुविधा मागता येतात. बोलताना सूर नम्र ठेवा.',
    vocabulary: [
      { en: 'budget', mr: 'बजेट / ठरवलेली रक्कम' },
      { en: 'middle way', mr: 'मधला मार्ग' },
      { en: 'benefit', mr: 'लाभ / सुविधा' },
    ],
    alternatives: [
      'I could consider it if there is a clear plan for growth.',
      'May I have a day to think about it? I would like to look at the full offer.',
    ],
  },
  {
    id: 'salary-expectations-4',
    category: 'salary-expectations',
    question: 'What matters more to you, money or job satisfaction?',
    questionMr: 'तुमच्यासाठी जास्त महत्त्वाचे काय आहे, पैसा की कामाचे समाधान?',
    answer:
      'Both matter to me. A fair salary lets me support my family without stress. But I spend most of my day at work, so I must enjoy it. If the salary is fair, I will choose the better work.',
    explanationMr:
      'पैसा आणि समाधान दोन्ही महत्त्वाचे आहेत, असे संतुलित उत्तर दिले आहे. पैसा महत्त्वाचा नाही, असे म्हटले तर ते खरे वाटत नाही. तुमचे कारण साध्या शब्दांत सांगा.',
    vocabulary: [
      { en: 'job satisfaction', mr: 'कामाचे समाधान' },
      { en: 'fair', mr: 'योग्य / वाजवी' },
      { en: 'stress', mr: 'ताण' },
    ],
    alternatives: [
      'Good work comes first for me, but the salary should also be fair.',
      'I look for a balance: fair pay, good people and a chance to learn.',
    ],
  },
  {
    id: 'team-handling-1',
    category: 'team-handling',
    question: 'Have you ever led a team?',
    questionMr: 'तुम्ही कधी टीमचे नेतृत्व केले आहे का?',
    answer:
      "Yes, I led a team of four developers for [one] year. I divided the work according to each person's skills. We spoke every day about problems and progress. I also made sure that everyone got credit for their work.",
    explanationMr:
      'टीमचा आकार, कामाची विभागणी आणि रोजचा संवाद यांबद्दल सांगितले आहे. अधिकृत पद नसले तरी एखाद्या छोट्या कामाचे नेतृत्व केले असेल तर ते सांगा.',
    vocabulary: [
      { en: 'divide', mr: 'विभागणे' },
      { en: 'according to', mr: 'नुसार' },
      { en: 'credit', mr: 'श्रेय' },
    ],
    alternatives: [
      'Not officially, but I have guided two junior developers on a small project.',
      'Yes, I managed a small team and was responsible for planning and delivery.',
    ],
  },
  {
    id: 'team-handling-2',
    category: 'team-handling',
    question: 'How do you handle a conflict between two team members?',
    questionMr: 'टीममधील दोन सदस्यांमधला वाद तुम्ही कसा हाताळता?',
    answer:
      'First, I talk to each person separately and listen to both sides. Then we all sit together and focus on the problem, not the people. I help them agree on a clear next step. After a few days, I check that things are fine.',
    explanationMr:
      'दोन्ही बाजू ऐकून, मग एकत्र बसून तोडगा काढण्याची पद्धत सांगितली आहे. कोणाचीही बाजू घेत नाही हे दाखवा.',
    vocabulary: [
      { en: 'conflict', mr: 'वाद / संघर्ष' },
      { en: 'separately', mr: 'स्वतंत्रपणे / वेगवेगळे' },
      { en: 'agree on', mr: 'वर एकमत होणे' },
    ],
    alternatives: [
      'I listen to both of them privately and then help them find a solution together.',
      'I act early, stay neutral and bring the discussion back to our common goal.',
    ],
  },
  {
    id: 'team-handling-3',
    category: 'team-handling',
    question: 'What would you do if a team member is not performing well?',
    questionMr: 'टीममधील एखादा सदस्य चांगले काम करत नसेल तर तुम्ही काय कराल?',
    answer:
      'I would speak to the person in private and try to find the reason. Sometimes the task is not clear, or there is a problem at home. I would set small goals and offer support. If nothing changes, I would discuss it with my manager.',
    explanationMr:
      'दोष देण्याआधी कारण शोधणे आणि मदत करणे याला महत्त्व दिले आहे. सर्वांसमोर कोणालाही रागावू नये, हे उत्तरातून दिसले पाहिजे.',
    vocabulary: [
      { en: 'perform', mr: 'कामगिरी करणे' },
      { en: 'in private', mr: 'खासगीत / एकांतात' },
      { en: 'support', mr: 'आधार / मदत' },
    ],
    alternatives: [
      'I would find the cause first, then agree on a simple improvement plan.',
      'I would give clear and kind feedback, and check the progress every week.',
    ],
  },
  {
    id: 'team-handling-4',
    category: 'team-handling',
    question: 'Do you prefer working alone or in a team?',
    questionMr: 'तुम्हाला एकट्याने काम करायला आवडते की टीममध्ये?',
    answer:
      'I am comfortable with both. I like to work alone when I need deep focus, for example while fixing a difficult bug. But I prefer a team for planning and design. Different ideas usually give a better result.',
    explanationMr:
      'कधी एकट्याने आणि कधी टीममध्ये काम करणे चांगले, हे उदाहरणांसह सांगितले आहे. एकाच बाजूचे टोकाचे उत्तर टाळा.',
    vocabulary: [
      { en: 'prefer', mr: 'जास्त पसंत करणे' },
      { en: 'comfortable', mr: 'सहज वाटणारा' },
      { en: 'focus', mr: 'एकाग्रता' },
    ],
    alternatives: [
      'I enjoy teamwork, but I can also finish a task independently.',
      'It depends on the task. I plan with the team and then work quietly on my part.',
    ],
  },
  {
    id: 'problem-solving-1',
    category: 'problem-solving',
    question: 'Describe a difficult problem you solved.',
    questionMr: 'तुम्ही सोडवलेल्या एखाद्या कठीण समस्येबद्दल सांगा.',
    answer:
      'Some users were getting logged out again and again. Nobody could repeat the problem in the office. I compared the logs and saw that it happened only when two tabs were open. I corrected the way we renewed the session, and the complaints stopped.',
    explanationMr:
      'समस्या काय होती, कारण कसे सापडले आणि निकाल काय लागला, हे क्रमाने सांगितले आहे. तुम्ही स्वतः काय केले ते स्पष्ट करा. फार तांत्रिक तपशील विचारल्यावरच द्या.',
    vocabulary: [
      { en: 'solve', mr: 'सोडवणे' },
      { en: 'compare', mr: 'तुलना करणे' },
      { en: 'complaint', mr: 'तक्रार' },
    ],
    alternatives: [
      'Our reports were very slow. I found one heavy database query and rewrote it.',
      'We lost a key team member before a deadline, so I reorganised the work and we delivered on time.',
    ],
  },
  {
    id: 'problem-solving-2',
    category: 'problem-solving',
    question: 'What do you do when you are stuck on a problem?',
    questionMr: 'एखाद्या समस्येवर अडकलात तर तुम्ही काय करता?',
    answer:
      'I break the problem into small parts and test each part. I also read the documentation and check if someone has faced the same issue. If I am still stuck after an hour, I ask a colleague. I explain what I have already tried, so we save time.',
    explanationMr:
      'आधी स्वतः प्रयत्न करणे आणि ठरावीक वेळेनंतर मदत मागणे, असा समतोल येथे आहे. मदत मागणे हा कमकुवतपणा नाही. तुमची विचार करण्याची पद्धत दाखवा.',
    vocabulary: [
      { en: 'stuck', mr: 'अडकलेला' },
      { en: 'documentation', mr: 'तांत्रिक माहिती / डॉक्युमेंटेशन' },
      { en: 'colleague', mr: 'सहकारी' },
    ],
    alternatives: [
      'I take a short break, look at the problem again and test one idea at a time.',
      'I try on my own first, and then I discuss it with someone more experienced.',
    ],
  },
  {
    id: 'problem-solving-3',
    category: 'problem-solving',
    question: 'What would you do if you could not meet a deadline?',
    questionMr: 'अंतिम मुदत पाळता येणार नसेल तर तुम्ही काय कराल?',
    answer:
      'I would tell my manager as early as possible. I would explain the reason and say how much work is left. Then I would suggest options, such as delivering the most important part first. I would not hide the delay until the last day.',
    explanationMr:
      'उशीर होणार असेल तर तो लपवू नये, लवकर कळवावा, असे या उत्तरात सांगितले आहे. समस्येसोबत पर्यायही सुचवा. त्यामुळे तुमच्यावरचा विश्वास वाढतो.',
    vocabulary: [
      { en: 'delay', mr: 'उशीर / विलंब' },
      { en: 'suggest', mr: 'सुचवणे' },
      { en: 'option', mr: 'पर्याय' },
    ],
    alternatives: [
      'I would inform everyone early and agree on a new, realistic date.',
      "I would reduce the scope with the client's approval and deliver the key features on time.",
    ],
  },
  {
    id: 'problem-solving-4',
    category: 'problem-solving',
    question: 'How do you make a decision when you do not have all the information?',
    questionMr: 'पूर्ण माहिती नसताना तुम्ही निर्णय कसा घेता?',
    answer:
      'First, I write down what I know and what I do not know. I try to get the most important missing facts quickly. Then I choose the option that is easiest to change later. I also tell the team why I made that choice.',
    explanationMr:
      'उपलब्ध माहिती तपासून, नंतर बदलता येईल असा पर्याय निवडण्याची पद्धत सांगितली आहे. अंदाजाने नाही तर विचारपूर्वक निर्णय घेता, हे दाखवा.',
    vocabulary: [
      { en: 'decision', mr: 'निर्णय' },
      { en: 'missing', mr: 'नसलेली / अपुरी' },
      { en: 'choice', mr: 'निवड' },
    ],
    alternatives: [
      'I collect the key facts, check the risks and take a small first step.',
      'I ask experienced colleagues for advice and then decide within a fixed time.',
    ],
  },
  {
    id: 'technical-discussion-1',
    category: 'technical-discussion',
    question: 'What is a closure in JavaScript?',
    questionMr: 'JavaScript मध्ये closure म्हणजे काय?',
    answer:
      'A closure is a function that remembers the variables from the place where it was created. It can use those variables even after the outer function has finished. For example, a counter function can keep its count private. I often use closures in event handlers and callbacks.',
    explanationMr:
      'बाहेरचे function संपल्यानंतरही आतले function त्याचे variables वापरू शकते, यालाच closure म्हणतात. आधी एका वाक्यात व्याख्या सांगा आणि मग counter सारखे सोपे उदाहरण द्या.',
    vocabulary: [
      { en: 'variable', mr: 'व्हेरिएबल / बदलणारी किंमत ठेवणारे नाव' },
      { en: 'outer', mr: 'बाहेरचा' },
      { en: 'private', mr: 'खासगी / बाहेरून न दिसणारा' },
    ],
    alternatives: [
      'A closure is a function together with access to the scope in which it was defined.',
      "It lets an inner function use the outer function's variables, even after the outer function returns.",
    ],
  },
  {
    id: 'technical-discussion-2',
    category: 'technical-discussion',
    question: 'What is the difference between props and state in React?',
    questionMr: 'React मध्ये props आणि state यांत काय फरक आहे?',
    answer:
      'Props are values that a parent component passes to its child. The child should only read them, not change them. State is data that a component keeps and updates itself. When state changes, React renders the component again.',
    explanationMr:
      'Props बाहेरून म्हणजे parent कडून मिळतात, तर state हा component चा स्वतःचा डेटा असतो. फरक सांगताना दोन्हींची तुलना करा. बटण दाबल्यावर वाढणारा आकडा हे state चे चांगले उदाहरण आहे.',
    vocabulary: [
      { en: 'component', mr: 'घटक / कंपोनंट' },
      { en: 'pass', mr: 'पुढे देणे' },
      { en: 'update', mr: 'अद्ययावत करणे / बदलणे' },
    ],
    alternatives: [
      'Props come from the parent and are read-only, while state is managed inside the component.',
      'I use props to pass data down and state for data that changes over time.',
    ],
  },
  {
    id: 'technical-discussion-3',
    category: 'technical-discussion',
    question: 'What is the difference between Server Components and Client Components in Next.js?',
    questionMr: 'Next.js मध्ये Server Components आणि Client Components यांत काय फरक आहे?',
    answer:
      'In the App Router, components are Server Components by default. They run on the server, and their code is not sent to the browser. They cannot use state or browser events. For those, I add "use client" at the top of the file and make a Client Component.',
    explanationMr:
      'Server Component चा कोड ब्राउझरकडे पाठवला जात नाही, पण त्यात state किंवा click event वापरता येत नाही. कोणता प्रकार कधी वापराल ते सांगा. Client Component चे HTML सुद्धा आधी server वर तयार होऊ शकते, हे लक्षात ठेवा.',
    vocabulary: [
      { en: 'by default', mr: 'वेगळे काही न सांगितल्यास / मुळातच' },
      { en: 'browser', mr: 'ब्राउझर' },
      { en: 'event', mr: 'घटना / इव्हेंट' },
    ],
    alternatives: [
      'Server Components are good for fetching data, and Client Components are needed for interaction.',
      'I keep most components on the server and use Client Components only for interactive parts.',
    ],
  },
  {
    id: 'technical-discussion-4',
    category: 'technical-discussion',
    question: 'How does JavaScript handle asynchronous code?',
    questionMr: 'JavaScript असिंक्रोनस कोड कसा हाताळते?',
    answer:
      'JavaScript runs your code on one main thread. Slow work, such as a network request, is handled by the browser or Node.js in the background. When the result is ready, the event loop runs the waiting callback once the current code has finished. I usually use promises with async and await because they are easy to read.',
    explanationMr:
      'नेटवर्क रिक्वेस्टसारखे वेळखाऊ काम पार्श्वभूमीवर चालते, त्यामुळे बाकीचा कोड थांबत नाही. निकाल आल्यावर event loop पुढचा कोड चालवतो. promise आणि async/await यांचा उल्लेख नक्की करा.',
    vocabulary: [
      { en: 'asynchronous', mr: 'असिंक्रोनस / निकालाची वाट न पाहता चालणारे' },
      { en: 'request', mr: 'विनंती / रिक्वेस्ट' },
      { en: 'in the background', mr: 'पार्श्वभूमीवर' },
    ],
    alternatives: [
      'It uses callbacks, promises and async/await, and the event loop decides when they run.',
      'With await, a function pauses until the promise settles, but the main thread stays free.',
    ],
  },
  {
    id: 'hr-communication-1',
    category: 'hr-communication',
    question: 'Are you willing to relocate?',
    questionMr: 'तुम्ही दुसऱ्या शहरात स्थायिक व्हायला तयार आहात का?',
    answer:
      'Yes, I am willing to relocate for the right role. I would need about two weeks to arrange a place to stay. May I know if the company gives any support for moving?',
    explanationMr:
      'होकार देऊन लागणारा वेळ सांगितला आहे आणि मदतीबद्दल नम्रपणे विचारले आहे. शक्य नसेल तर स्पष्ट सांगा. नंतर नकार देण्यापेक्षा ते चांगले असते.',
    vocabulary: [
      { en: 'relocate', mr: 'दुसऱ्या ठिकाणी राहायला जाणे' },
      { en: 'willing', mr: 'तयार / राजी' },
      { en: 'arrange', mr: 'व्यवस्था करणे' },
    ],
    alternatives: [
      'I would prefer to stay in Pune, but I am happy to travel when needed.',
      'Yes, I can move within a month of receiving the offer letter.',
    ],
  },
  {
    id: 'hr-communication-2',
    category: 'hr-communication',
    question: 'Do you have any questions for us?',
    questionMr: 'तुम्हाला काही प्रश्न विचारायचे आहेत का?',
    answer:
      'Yes, thank you. Could you tell me about the team I would work with? I would also like to know how you measure success in this role. Finally, what are the next steps after this interview?',
    explanationMr:
      'टीम, कामाचे मूल्यमापन आणि पुढचे टप्पे यांबद्दल तीन चांगले प्रश्न विचारले आहेत. काही प्रश्न नाहीत, असे म्हणू नका. दोन-तीन प्रश्न आधीच तयार ठेवा.',
    vocabulary: [
      { en: 'measure', mr: 'मोजणे / मूल्यमापन करणे' },
      { en: 'success', mr: 'यश' },
      { en: 'next step', mr: 'पुढचा टप्पा' },
    ],
    alternatives: [
      'Yes, what would you like the new person to achieve in the first few months?',
      'Yes, how does the company help employees learn new skills?',
    ],
  },
  {
    id: 'hr-communication-3',
    category: 'hr-communication',
    question: 'Do you have any other job offers?',
    questionMr: 'तुमच्याकडे दुसऱ्या कोणत्या नोकरीची ऑफर आहे का?',
    answer:
      'Yes, I am talking to one other company, and I expect their answer next week. However, this role is my first choice because of the work. If possible, I would like to know your decision by [date].',
    explanationMr:
      'दुसऱ्या कंपनीबद्दल खरे सांगून या पदात जास्त रस असल्याचे दाखवले आहे. कंपनीचे नाव सांगणे गरजेचे नाही. दबाव टाकण्यासाठी खोटी ऑफर सांगू नका.',
    vocabulary: [
      { en: 'job offer', mr: 'नोकरीचा प्रस्ताव' },
      { en: 'first choice', mr: 'पहिली पसंती' },
      { en: 'if possible', mr: 'शक्य असल्यास' },
    ],
    alternatives: [
      'Not at the moment. I have applied only for a few roles that suit me.',
      'I have one offer, but I have not accepted it because I am more interested in this role.',
    ],
  },
  {
    id: 'hr-communication-4',
    category: 'hr-communication',
    question: 'Are you comfortable with working from the office and flexible hours?',
    questionMr: 'ऑफिसमधून काम करणे आणि कामाच्या लवचिक वेळा तुम्हाला चालतील का?',
    answer:
      'Yes, I am comfortable working from the office. I can also adjust my hours when there is a release or a call with a client abroad. I would only like to know the plan in advance, so that I can manage things at home.',
    explanationMr:
      'होकार देताना वेळापत्रक आधी कळावे, अशी साधी अपेक्षाही सांगितली आहे. जे शक्य आहे तेच मान्य करा. तुमची अडचण नम्रपणे आणि स्पष्ट सांगा.',
    vocabulary: [
      { en: 'flexible', mr: 'लवचिक' },
      { en: 'adjust', mr: 'जुळवून घेणे' },
      { en: 'in advance', mr: 'आधीच / आगाऊ' },
    ],
    alternatives: [
      'Office work suits me, and I can stay late occasionally if it is necessary.',
      'I can come to the office regularly, but I would need fixed hours on two days a week.',
    ],
  },
];
