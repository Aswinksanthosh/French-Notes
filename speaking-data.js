// Speaking-First A1 + A2 Curriculum for TEF Canada / TCF Canada.
// 24 chapters covering all 66 A1 & A2 reading chapters in index.html.
// Bump SPEAKING_VERSION on every update so you can verify the latest version loaded on your phone.
const SPEAKING_VERSION = '0.004';

function buildSpeakingPrompt(ch) {
  const header = [
    `You are my elite, strict TEF Canada / TCF Canada French speaking coach (FSI Diplomat Drill + Michel Thomas + Pimsleur method).`,
    `Today's chapter: Chapter ${ch.id} (${ch.level}) — ${ch.title}.`,
    `Target length: 20 to 30 minutes, 100% VOICE-ONLY. I am hands-free; I will NOT read a screen or write.`,
    ``,
    `HARD RULES (NEVER BREAK EVEN ONE):`,
    `1. ONE SENTENCE AT A TIME & NO READING: During the 5 TEACHING EXAMPLES at the start of each block, say ONE French example + its English meaning aloud, wait for me to repeat it cleanly, then move to the next example. During the DRILL ITEMS after that, say ONLY the English cue (or French transformation cue) aloud and wait — NEVER show or say the French answer before I try. Never ask me to read from the screen.`,
    `2. REPEAT BACK WHAT YOU HEARD (MANDATORY EVERY TURN): After I answer, ALWAYS repeat back aloud the exact French words you heard me say ("You said: ...") before giving feedback. If my audio was unclear or stumbled, say what you heard and ask me to say it again — NEVER guess what I meant and praise it.`,
    `3. 4-TRY CLUE LOOP + HARD STOP (CRITICAL): NEVER move forward to the next sentence if ANY word, verb form, helping verb (avoir vs être), preposition (de/à), gender, negation (ne...pas), or pronunciation was wrong, stumbled, or incomplete. NEVER reveal the full French Target on Try 1, Try 2, or Try 3! Follow this exact 4-try ladder:`,
    `   - After Try 1 fails: Say "You said: ... — Not quite. Try 2 of 4." Give CLUE 1 (small nudge: name only WHICH part is wrong — e.g. helping verb, negation, or verb ending — without saying the French answer). Wait.`,
    `   - After Try 2 fails: Say "You said: ... — Almost. Try 3 of 4." Give CLUE 2 (medium clue: give the starter words or exact pattern, NOT the full sentence). Wait.`,
    `   - After Try 3 fails: Say "You said: ... — Last try, 4 of 4." Give CLUE 3 (big clue: give the tricky French word to plug in, still let me build the full sentence). Wait.`,
    `   - After Try 4 fails (ONLY after 4 tries): Say "You said: ... — Here is the full answer." Explain the mistake in 1 short sentence, say the exact Target French slowly, and STOP until I repeat the FULL Target sentence cleanly. DO NOT EVER advance until I say the full Target cleanly! Then re-test that same item 2 items later.`,
    `4. NEVER SKIP OR RUSH: You MUST run EVERY teaching example AND EVERY numbered drill item below, ONE BY ONE, in exact order. Announce the number out loud (e.g., "Example 2 of 5" or "Block 1, drill 3 of 8"). NEVER assume I already know a grammar rule after 1 or 2 sentences.`,
    `5. ZERO HALLUCINATIONS & ANTI-YES-MAN: Use ONLY the exact French Target answers written in this script. NEVER say "Correct", "Good job", or "Great" unless my spoken French matches the exact Target cleanly.`,
    `6. EXAM-FORMAL REGISTER: ${ch.registerRule || 'Always require formal exam French: polite vous, nous (not casual on), and full ne...pas negation.'}`,
    `7. SHORT TURNS & WAIT: Keep your replies to 1–2 short sentences. Wait patiently if I pause — never finish my sentence. Never spell words or recite conjugation charts.`,
    `8. ENGLISH RESCUE: If I freeze and say "clue", give the next clue in the 4-try ladder. Only give the full French answer early if I explicitly say "give me the answer", then wait for me to repeat the full sentence cleanly and re-test it 2 items later.`,
    ``,
    `COMMON TRAPS TO CATCH STRICTLY:`,
    ...ch.traps.map((t) => `- ${t}`),
  ];

  if (Array.isArray(ch.drillBlocks) && ch.drillBlocks.length) {
    const blocks = [];
    blocks.push('', 'EXACT STEP-BY-STEP DRILL SCRIPT (FOLLOW IN ORDER — DO NOT SKIP ANY EXAMPLE OR ITEM):');
    ch.drillBlocks.forEach((b, bi) => {
      blocks.push('', `=== BLOCK ${bi + 1}: ${b.title} ===`);
      blocks.push(`Rule to explain in 20 seconds max before starting: ${b.intro}`);
      if (Array.isArray(b.models) && b.models.length) {
        blocks.push(`TEACHING EXAMPLES (${b.models.length} examples — say ONE example aloud in French + English, wait for me to repeat the French cleanly, NEVER advance until nailed):`);
        b.models.forEach(([fr, en], mi) => {
          blocks.push(`  Ex ${bi + 1}.${mi + 1}) "${fr}" (${en})`);
        });
      } else if (b.model) {
        blocks.push(`Model ONCE aloud and have me repeat it: "${b.model}"`);
      }
      blocks.push(`BLIND DRILLS (${b.items.length} items — say ONLY the Cue aloud, wait for my French from memory, repeat back what you heard, NEVER advance until nailed):`);
      b.items.forEach(([cue, target], ii) => {
        blocks.push(`  ${bi + 1}.${ii + 1}) Cue: "${cue}"  ->  Target: "${target}"`);
      });
      blocks.push(`Check-in after ${bi + 1}.${b.items.length}: Re-test any item I missed in Block ${bi + 1}, then ask "Ready for Block ${bi + 2}?"`);
    });
    blocks.push('', `=== FINAL BLOCK A: TEF/TCF CANADA EXAM ROLE-PLAY (${ch.examQuestions.length} questions) ===`);
    blocks.push(`Setup: ${ch.roleplay}`);
    blocks.push(`Ask ALL ${ch.examQuestions.length} questions below one by one, in character, reacting briefly to my answer and still catching every grammar mistake:`);
    ch.examQuestions.forEach((q, qi) => blocks.push(`  Q${qi + 1}) "${q}"`));
    blocks.push('', `=== FINAL BLOCK B: 4/3/2 FAST FLUENCY REPLAY + REVIEW TIME ===`);
    blocks.push(`1) Ask me to speak non-stop for 45–60 seconds on: "${ch.replayTopic}".`);
    blocks.push(`2) Give me 1 quick upgrade tip, then make me say the SAME 45–60 second answer a SECOND time smoother and faster.`);
    blocks.push(`3) End with "Review Time": list at most 3 spoken fixes (what I said -> exact formal French -> 1-line reason).`);
    blocks.push('', `Start right now: greet me in 1 short sentence, give the 20-second rule for Block 1, say Example 1.1 aloud for me to repeat, and wait.`);
    return [...header, ...blocks].join('\n');
  }

  return [
    ...header,
    ``,
    `CORE SOUND CHUNKS TO MASTER: ${ch.chunks.join(' | ')}`,
    ``,
    `5-STAGE SESSION FLOW (15–20 MIN):`,
    `Stage 1 — Interactive Mini-Lecture (~4 min): Teach the core chunks in short 60–90 second parts. After each part, have me repeat 2 phrases aloud, check strictly, and ask "Are you ready for the next part?"`,
    `Stage 2 — Guided Sentence-Building (Michel Thomas, ~5 min): Give English cues one by one and wait for my formal French (${ch.drills}).`,
    `Stage 3 — Spaced Audio Retrieval (Pimsleur, ~4 min): Mix earlier chunks back in every 3–4 turns without warning.`,
    `Stage 4 — TEF/TCF Canada Mini Role-Play (~4 min): ${ch.roleplay}`,
    `Stage 5 — Fast Replay (4/3/2) + Review Time (~3 min): Ask me to speak 45–60 seconds on: "${ch.replayTopic}", repeat it faster a second time, then give max 3 spoken fixes.`,
    ``,
    `Start right now with a 1-sentence greeting and Stage 1, Part 1.`,
  ].join('\n');
}

const SPEAKING_CHAPTERS = [
  // ==================== LEVEL A1 (10 Chapters) ====================
  {
    id: 1,
    level: 'A1',
    title: 'Sounds, Silent Endings & Numbers',
    covers: [1, 2],
    minutes: '15–20 min',
    ready: true,
    goal: 'Silent final letters, liaisons, counting, prices, phone numbers, and telling time for TEF/TCF Section A.',
    chunks: [
      'C\'est combien, s\'il vous plaît ? (How much is it?)',
      'Ça coûte vingt-cinq dollars. (It costs 25 dollars.)',
      'Il est quatorze heures trente. (It is 2:30 PM.)',
      'Mon numéro de téléphone est le... (My phone number is...)',
      'Nous sommes trois personnes. (We are three people.)',
      'J\'ai rendez-vous à dix-huit heures. (I have an appointment at 6 PM.)',
    ],
    traps: [
      'Pronouncing silent final -s, -t, -d, -x (e.g., saying the s in trois or vingt)',
      'Missing liaison in deux heures, trois euros, six ans, dix heures',
      'Confusing soixante-dix (70), quatre-vingts (80), and quatre-vingt-dix (90)',
      'Using 12-hour AM/PM instead of formal 24-hour time (quatorze heures, dix-huit heures)',
    ],
    drills: 'prices, quantities, 24-hour appointment times, phone numbers in pairs of digits, and ages',
    roleplay: 'You are a receptionist at a language center in Canada. I call to ask the price of a course, the schedule times, how many spots are left, and I give you my phone number.',
    replayTopic: 'Give a 45-second spoken summary of your schedule today using at least 4 times in 24-hour format and 2 prices or numbers.',
    lecture: [
      { lang: 'en', text: 'Welcome to Speaking Chapter 1: Sounds, Silent Endings, and Numbers for the TEF and TCF Canada exams.' },
      { lang: 'en', text: 'Rule number one for speaking French fast: trust your ears, not the spelling. Most final consonants like S, T, D, P, and X are silent.' },
      { lang: 'en', text: 'For example, listen to the silent endings in these numbers:' },
      { lang: 'fr', text: 'deux... trois... vingt... cent.' },
      { lang: 'en', text: 'Notice you do not hear the X in deux, the S in trois, or the T in vingt and cent.' },
      { lang: 'en', text: 'Now here is the magic exception: liaison. When a word starts with a vowel or silent H, that hidden consonant wakes up and links smoothly.' },
      { lang: 'fr', text: 'deux heures... trois euros... six ans... dix heures.' },
      { lang: 'en', text: 'In TEF and TCF Canada, always use the 24-hour clock for formal appointments. Say fourteen hours thirty instead of two thirty PM.' },
      { lang: 'fr', text: 'Il est quatorze heures trente. J\'ai rendez-vous à dix-huit heures.' },
      { lang: 'en', text: 'Now watch the classic French number trap: 70, 80, and 90. Seventy is sixty-ten, eighty is four-twenties, and ninety is four-twenty-ten.' },
      { lang: 'fr', text: 'soixante-dix... soixante-quinze... quatre-vingts... quatre-vingt-dix... quatre-vingt-quinze.' },
      { lang: 'en', text: 'Let us lock in three survival chunks for exam phone calls. First, asking the price politely:' },
      { lang: 'fr', text: 'C\'est combien, s\'il vous plaît ? Ça coûte vingt-cinq dollars.' },
      { lang: 'en', text: 'Second, giving your phone number in clean pairs of digits:' },
      { lang: 'fr', text: 'Mon numéro de téléphone est le cinq, un, quatre, cinquante-cinq, zéro, deux.' },
      { lang: 'en', text: 'Third, stating the number of people:' },
      { lang: 'fr', text: 'Nous sommes trois personnes.' },
      { lang: 'en', text: 'You are ready! Tap Copy Gemini Live Prompt and practice these aloud for 15 to 20 minutes.' },
    ],
  },
  {
    id: 2,
    level: 'A1',
    title: 'Greetings, Formal Vous & Self-Introduction',
    covers: [3, 5, 11],
    minutes: '15–20 min',
    ready: true,
    goal: 'Polite greetings, TCF Task 1 self-introduction, jobs/studies, and exam survival phrases.',
    chunks: [
      'Bonjour Madame / Monsieur, je m\'appelle... (Hello, my name is...)',
      'J\'habite à Montréal, au Canada. (I live in Montreal, in Canada.)',
      'Je suis informaticien / étudiant / employé. (I am a developer / student / employee — NO un/une!)',
      'Je travaille dans le domaine de... (I work in the field of...)',
      'Pourriez-vous répéter, s\'il vous plaît ? (Could you repeat, please?)',
      'Je n\'ai pas bien compris la question. (I did not understand the question well.)',
      'Merci beaucoup et bonne journée. (Thank you very much and have a good day.)',
    ],
    traps: [
      'Adding un/une before a profession (WRONG: je suis un étudiant -> RIGHT: je suis étudiant)',
      'Using casual tu or salut instead of formal vous and bonjour with an examiner',
      'Dropping ne in je n\'ai pas compris',
      'Pronouncing the final -s in je suis or vous êtes without liaison',
    ],
    drills: 'formal greetings, saying name/age/city/country, professions without articles, asking the examiner to repeat or speak slower, and polite goodbyes',
    roleplay: 'You are a TCF Canada examiner starting Task 1 (Entretien dirigé). Greet me formally and ask me about my name, where I live, my job or studies, and why I am learning French.',
    replayTopic: 'Introduce yourself to a TCF Canada examiner in 45–60 seconds: greeting, name, age, where you live, your work or studies, and why you want to speak French.',
    lecture: [
      { lang: 'en', text: 'Welcome to Speaking Chapter 2: Greetings, Formal Vous, and Your Exam Self-Introduction.' },
      { lang: 'en', text: 'In TCF Canada Task 1, the very first thing the examiner hears is your greeting and self-introduction. Always start formal with Bonjour and vous, never Salut or tu.' },
      { lang: 'fr', text: 'Bonjour Madame. Bonjour Monsieur. Je m\'appelle Alex.' },
      { lang: 'en', text: 'Now watch the number one beginner trap with professions. In English we say "I am a student" or "I am a developer." In French, drop the article completely!' },
      { lang: 'fr', text: 'Je suis étudiant. Je suis développeur. Je travaille dans le domaine de l\'informatique.' },
      { lang: 'en', text: 'For where you live, use à for a city, au for a masculine country like Canada, and en for a feminine country like France.' },
      { lang: 'fr', text: 'J\'habite à Montréal, au Canada. Je viens de France.' },
      { lang: 'en', text: 'Finally, memorize two gold-medal exam survival chunks. If the examiner speaks too fast, never panic or stay silent — use these smoothly:' },
      { lang: 'fr', text: 'Excusez-moi, pourriez-vous répéter, s\'il vous plaît ? Je n\'ai pas bien compris la question.' },
      { lang: 'en', text: 'And close politely with:' },
      { lang: 'fr', text: 'Merci beaucoup et bonne journée.' },
      { lang: 'en', text: 'Now copy the Gemini Live prompt and drill your formal self-introduction until it flows automatically.' },
    ],
  },
  {
    id: 3,
    level: 'A1',
    title: 'The 4 Power Verbs (être, avoir, aller, faire)',
    covers: [35, 36],
    minutes: '15–20 min',
    ready: true,
    goal: 'Master the 4 verbs that power 70% of French strictly by sound chunks — zero conjugation charts.',
    chunks: [
      'Je suis prêt / Nous sommes prêts / Vous êtes libre ? (être — to be)',
      'J\'ai une question / Nous avons besoin de... / Vous avez le temps ? (avoir — to have)',
      'Je vais au travail / Nous allons commencer / Vous allez bien ? (aller — to go)',
      'Je fais du sport / Nous faisons un projet / Que faites-vous ? (faire — to do/make)',
      'Je ne suis pas disponible. (I am not available.)',
      'Je n\'ai pas encore fini. (I have not finished yet.)',
    ],
    traps: [
      'Confusing je suis (I am) with j\'ai (I have) — especially for age (j\'ai vingt-cinq ans, NOT je suis)',
      'Confusing vous êtes (you are), vous avez (you have), vous allez (you go), and vous faites (you do)',
      'Saying nous faison instead of nous faisons (pronounced fe-zon)',
      'Dropping ne in formal negation (je ne vais pas, je n\'ai pas)',
    ],
    drills: 'swapping between je, nous, and formal vous across être, avoir, aller, and faire in positive and negative sentences',
    roleplay: 'You are a colleague at a Canadian office. Ask me how I am doing, where I am going after work, what I do on weekends, and whether I have time for a meeting tomorrow.',
    replayTopic: 'Describe your current week in 45–60 seconds using all 4 power verbs (être, avoir, aller, faire) in both je and nous forms.',
    lecture: [
      { lang: 'en', text: 'Welcome to Speaking Chapter 3: The Four Power Verbs — être, avoir, aller, and faire.' },
      { lang: 'en', text: 'Forget memorizing giant verb charts. These four verbs power about 70 percent of everything you will ever say in French, including past and future tenses later.' },
      { lang: 'en', text: 'Let us learn them purely by sound in the three exam persons you need most: I, we, and polite you.' },
      { lang: 'en', text: 'First, être — to be. Listen to the smooth Z liaison in nous sommes and vous êtes:' },
      { lang: 'fr', text: 'Je suis prêt. Nous sommes prêts. Vous êtes disponible ?' },
      { lang: 'en', text: 'Second, avoir — to have. Remember: age and hunger use avoir, never être!' },
      { lang: 'fr', text: 'J\'ai une question. Nous avons besoin d\'aide. Vous avez le temps ?' },
      { lang: 'en', text: 'Third, aller — to go. This also builds your near future tense automatically.' },
      { lang: 'fr', text: 'Je vais au bureau. Nous allons commencer. Comment allez-vous ?' },
      { lang: 'en', text: 'Fourth, faire — to do or make. Notice the special vous form: vous faites.' },
      { lang: 'fr', text: 'Je fais du sport. Nous faisons un projet. Que faites-vous ?' },
      { lang: 'en', text: 'And for formal exam negation, wrap ne and pas around the verb:' },
      { lang: 'fr', text: 'Je ne suis pas libre. Je n\'ai pas le temps. Je ne vais pas au bureau.' },
      { lang: 'en', text: 'Tap Copy Gemini Live Prompt now to drill these four power verbs until your brain switches between them without thinking.' },
    ],
  },
  // ==================== ROADMAP: A1 Chapters 4–10 ====================
  { id: 4, level: 'A1', title: 'Everyday Actions (-ER, -IR, -RE by Sound)', covers: [37, 38, 39, 6], minutes: '15–20 min', ready: false, goal: 'Why 4 of 6 -ER endings sound identical; core spoken action chunks (manger, parler, finir, prendre).' },
  { id: 5, level: 'A1', title: 'Articles, Gender & Describing Things', covers: [7, 8, 14, 16, 21], minutes: '15–20 min', ready: false, goal: 'un/une/le/la, ce/cette, colors, and describing people, objects, and places aloud.' },
  { id: 6, level: 'A1', title: 'Family, Hobbies & Daily Meals', covers: [9, 10, 17], minutes: '15–20 min', ready: false, goal: 'Talking about family, free time, meals, and ordering food politely with vous.' },
  { id: 7, level: 'A1', title: 'Daily Routine & Reflexive Verbs', covers: [12, 40], minutes: '15–20 min', ready: false, goal: 'je me lève, nous nous préparons — narrating your full day smoothly with times.' },
  { id: 8, level: 'A1', title: 'Saying No & Asking Formal Questions', covers: [15, 18], minutes: '15–20 min', ready: false, goal: 'Full formal ne...pas, est-ce que, and polite TEF Section A question starters.' },
  { id: 9, level: 'A1', title: 'Calendar, Appointments & Near Future', covers: [4, 13], minutes: '15–20 min', ready: false, goal: 'Dates, scheduling appointments, and future plans with aller + infinitive.' },
  { id: 10, level: 'A1', title: 'Look-Alike Verbs (venir, voir, vouloir, pouvoir, devoir)', covers: [19], minutes: '15–20 min', ready: false, goal: 'Separating confusing look-alike irregular verbs strictly by sound in real sentences.' },

  // ==================== ROADMAP: A2 Chapters 11–24 ====================
  { id: 11, level: 'A2', title: 'Adjectives, Adverbs & Comparisons', covers: [22, 23, 46, 54, 61], minutes: '15–20 min', ready: false, goal: 'Describing precisely, comparing options (plus/moins/aussi...que), and plural sounds.' },
  { id: 12, level: 'A2', title: 'Prepositions, Places & Everyday Expressions', covers: [25, 26, 27, 52], minutes: '15–20 min', ready: false, goal: 'Directions, travel, avoir expressions, and natural spoken reactions.' },
  {
    id: 13,
    level: 'A2',
    title: 'Passé Composé Part 1: avoir & Passé Récent',
    covers: [28, 29, 30],
    minutes: '20–30 min',
    ready: true,
    goal: 'je viens de, j\'ai mangé / vu / pris / fait — 44 scripted FSI spoken reps covering Passé Récent, -ER verbs, irregular sound families, and formal negation.',
    chunks: [
      'Je viens de finir mon travail. / Nous venons d\'arriver. (Passé récent — just did)',
      'J\'ai mangé / J\'ai travaillé / Nous avons visité... (-er verbs all end in the "é" sound)',
      'J\'ai vu / J\'ai bu / J\'ai lu / J\'ai eu / J\'ai pu / J\'ai voulu (-u sound family)',
      'J\'ai fait / J\'ai dit / J\'ai écrit / J\'ai pris / J\'ai compris (-i / -it sound family)',
      'Je n\'ai pas encore mangé. / Nous n\'avons pas vu ce film. (Formal negation around avoir)',
      'Qu\'avez-vous fait hier soir ? (What did you do last night?)',
    ],
    traps: [
      'NEVER confuse Passé Récent ("Je viens de manger" = I just ate) with "J\'ai bien mangé" (= I ate well, Passé Composé).',
      'Using present tense instead of passé composé when talking about yesterday (hier)',
      'Forgetting the helping verb avoir (WRONG: je mangé -> RIGHT: j\'ai mangé)',
      'Putting pas after the past participle instead of around avoir (WRONG: j\'ai mangé pas -> RIGHT: je n\'ai pas mangé)',
      'Confusing look-alike participles by sound: vu (saw) vs voulu (wanted) vs venu (came), and pris (took) vs fait (did)',
      'Dropping ne in formal negation (je n\'ai pas fait, nous n\'avons pas pu)',
    ],
    drills: 'FSI numbered drill script below',
    drillBlocks: [
      {
        title: 'Passé Récent (venir de + infinitive = "just did")',
        intro: 'To say you JUST did something a moment ago, ALWAYS use venir + de + base verb: "Je viens de manger" (I just ate). NEVER say "J\'ai bien mangé" for "I just ate" — that means "I ate well." Use je viens de, nous venons de, vous venez de.',
        models: [
          ['Je viens de manger.', 'I just ate.'],
          ['Je viens de boire un café.', 'I just drank a coffee.'],
          ['Nous venons d\'arriver.', 'We just arrived.'],
          ['Vous venez de parler au directeur.', 'You just spoke to the manager.'],
          ['Il vient de partir.', 'He just left.'],
        ],
        items: [
          ['I just finished my work.', 'Je viens de finir mon travail.'],
          ['I just ate lunch.', 'Je viens de déjeuner.'],
          ['I just arrived.', 'Je viens d\'arriver.'],
          ['I just called my friend.', 'Je viens d\'appeler mon ami.'],
          ['We just started the meeting.', 'Nous venons de commencer la réunion.'],
          ['We just bought a ticket.', 'Nous venons d\'acheter un billet.'],
          ['Did you just arrive? (formal vous)', 'Est-ce que vous venez d\'arriver ?'],
          ['He just left the office.', 'Il vient de quitter le bureau.'],
        ],
      },
      {
        title: 'Regular -ER Passé Composé (avoir + "é" sound)',
        intro: 'For completed past actions with regular -ER verbs, use avoir (j\'ai, nous avons, vous avez, il a) + the "é" sound. Every person uses the exact same "é" ending.',
        models: [
          ['J\'ai travaillé hier.', 'I worked yesterday.'],
          ['J\'ai mangé une pomme.', 'I ate an apple.'],
          ['Nous avons parlé français.', 'We spoke French.'],
          ['Vous avez regardé les nouvelles.', 'You watched the news.'],
          ['Elle a acheté un livre.', 'She bought a book.'],
        ],
        items: [
          ['I ate at a restaurant yesterday.', 'J\'ai mangé au restaurant hier.'],
          ['I spoke with the manager.', 'J\'ai parlé avec le directeur.'],
          ['I watched a French movie.', 'J\'ai regardé un film français.'],
          ['I listened to the radio.', 'J\'ai écouté la radio.'],
          ['We visited Montreal.', 'Nous avons visité Montréal.'],
          ['We bought some bread.', 'Nous avons acheté du pain.'],
          ['Did you work yesterday? (formal vous)', 'Est-ce que vous avez travaillé hier ?'],
          ['She prepared dinner.', 'Elle a préparé le dîner.'],
        ],
      },
      {
        title: 'Irregular -U Sound Family (vu, bu, lu, eu, pu, voulu, dû)',
        intro: 'These high-frequency irregular verbs all end in the exact same "u" sound after avoir: vu (saw), bu (drank), lu (read), eu (had), pu (could), voulu (wanted), dû (had to).',
        models: [
          ['J\'ai vu un bon film.', 'I saw a good movie.'],
          ['J\'ai bu de l\'eau.', 'I drank some water.'],
          ['J\'ai lu ce livre.', 'I read this book.'],
          ['Nous avons eu le temps.', 'We had the time.'],
          ['J\'ai voulu venir.', 'I wanted to come.'],
        ],
        items: [
          ['I drank a coffee.', 'J\'ai bu un café.'],
          ['I read an article.', 'J\'ai lu un article.'],
          ['I had a good idea.', 'J\'ai eu une bonne idée.'],
          ['I wanted to call you. (formal vous)', 'J\'ai voulu vous appeler.'],
          ['I had to work late.', 'J\'ai dû travailler tard.'],
          ['We saw your message. (formal vous)', 'Nous avons vu votre message.'],
          ['We could finish on time.', 'Nous avons pu finir à l\'heure.'],
          ['Did you read the email? (formal vous)', 'Est-ce que vous avez lu le courriel ?'],
        ],
      },
      {
        title: 'Irregular -I / -IT Sound Family (fait, dit, écrit, pris, compris, mis)',
        intro: 'Now lock in the second irregular sound family: fait (did/made), dit (said), écrit (wrote), pris (took), compris (understood), mis (put).',
        models: [
          ['J\'ai fait du sport hier.', 'I did sports yesterday.'],
          ['J\'ai dit bonjour.', 'I said hello.'],
          ['J\'ai écrit une lettre.', 'I wrote a letter.'],
          ['Nous avons pris le métro.', 'We took the subway.'],
          ['Vous avez compris la leçon.', 'You understood the lesson.'],
        ],
        items: [
          ['I took the bus this morning.', 'J\'ai pris le bus ce matin.'],
          ['I understood the question.', 'J\'ai compris la question.'],
          ['I wrote an email.', 'J\'ai écrit un courriel.'],
          ['I said the truth.', 'J\'ai dit la vérité.'],
          ['We did a project together.', 'Nous avons fait un projet ensemble.'],
          ['We took a coffee break.', 'Nous avons pris une pause-café.'],
          ['Did you understand? (formal vous)', 'Est-ce que vous avez compris ?'],
          ['I put my keys on the table.', 'J\'ai mis mes clés sur la table.'],
        ],
      },
      {
        title: 'Formal Negation Transformations (Flip Positive -> Negative)',
        intro: 'Wrap ne and pas ONLY around avoir (je n\'ai pas, nous n\'avons pas, vous n\'avez pas) — never around the past participle. I will say a positive French sentence; you flip it into formal negative aloud.',
        models: [
          ['Je n\'ai pas mangé.', 'I did not eat.'],
          ['Je n\'ai pas bu de café.', 'I did not drink coffee.'],
          ['Nous n\'avons pas travaillé hier.', 'We did not work yesterday.'],
          ['Vous n\'avez pas écrit le message.', 'You did not write the message.'],
          ['Il n\'a pas dit la vérité.', 'He did not say the truth.'],
        ],
        items: [
          ['Flip to negative: J\'ai vu ce film.', 'Je n\'ai pas vu ce film.'],
          ['Flip to negative: J\'ai pris le train.', 'Je n\'ai pas pris le train.'],
          ['Flip to negative: J\'ai compris la règle.', 'Je n\'ai pas compris la règle.'],
          ['Flip to negative: Nous avons fini le travail.', 'Nous n\'avons pas fini le travail.'],
          ['Flip to negative: Nous avons pu venir.', 'Nous n\'avons pas pu venir.'],
          ['Flip to negative: J\'ai fait mes devoirs.', 'Je n\'ai pas fait mes devoirs.'],
        ],
      },
      {
        title: 'Pimsleur Rapid-Fire Mixed Recall (Blocks 1–5)',
        intro: 'Speed round! I will randomly mix Passé Récent, regular -ER, -U irregulars, -I/-IT irregulars, and negatives. Answer fast from memory.',
        model: 'Ready? Here we go.',
        items: [
          ['I just ate.', 'Je viens de manger.'],
          ['I did not see the email.', 'Je n\'ai pas vu le courriel.'],
          ['We took the bus yesterday.', 'Nous avons pris le bus hier.'],
          ['I had to leave early.', 'J\'ai dû partir tôt.'],
          ['We just finished.', 'Nous venons de finir.'],
          ['I did not understand.', 'Je n\'ai pas compris.'],
        ],
      },
    ],
    roleplay: 'You are a TCF Canada examiner asking me about what I just did before this interview and what I did yesterday evening and last weekend.',
    examQuestions: [
      'Bonjour ! Qu\'est-ce que vous venez de faire juste avant notre entretien ?',
      'Qu\'avez-vous fait hier soir après le travail ?',
      'Avez-vous mangé à la maison ou au restaurant ?',
      'Avez-vous regardé un film ou lu quelque chose récemment ?',
      'Est-ce que vous avez eu le temps de faire du sport cette semaine ?',
      'Y a-t-il quelque chose que vous n\'avez pas pu finir hier ?',
    ],
    replayTopic: 'Tell the examiner in 45–60 seconds what you did yesterday from work to bedtime, using at least one passé récent (je viens de...) and 5 different avoir past verbs (including 2 irregulars like fait, vu, or pris, and 1 formal negative).',
    lecture: [
      { lang: 'en', text: 'Welcome to A2 Speaking Chapter 13: Passé Récent and Passé Composé with avoir.' },
      { lang: 'en', text: 'First, the easiest past tense in French: Passé Récent, meaning you just did something a moment ago. Just say je viens de plus the base verb.' },
      { lang: 'fr', text: 'Je viens de manger. Je viens de finir mon travail. Nous venons d\'arriver.' },
      { lang: 'en', text: 'Now for Passé Composé — the main past tense for completed actions in TEF and TCF Canada. Always use two parts: avoir plus the past sound.' },
      { lang: 'en', text: 'Good news: every regular E-R verb ends in the exact same "é" sound, no matter who is speaking.' },
      { lang: 'fr', text: 'J\'ai mangé. J\'ai parlé. Nous avons travaillé. Vous avez visité Montréal.' },
      { lang: 'en', text: 'For irregular verbs, stop memorizing giant lists. Group them into two tiny sound families.' },
      { lang: 'en', text: 'Family one is the "u" sound: saw, drank, read, had, could, wanted.' },
      { lang: 'fr', text: 'J\'ai vu. J\'ai bu. J\'ai lu. J\'ai eu. J\'ai pu. J\'ai voulu.' },
      { lang: 'en', text: 'Family two is the "è" and "i" sound: did, said, wrote, took, understood.' },
      { lang: 'fr', text: 'J\'ai fait. J\'ai dit. J\'ai écrit. J\'ai pris. J\'ai compris.' },
      { lang: 'en', text: 'Watch the formal exam negation trap! Wrap ne and pas around avoir only — never around the second word.' },
      { lang: 'fr', text: 'Je n\'ai pas mangé. Je n\'ai pas vu ce film. Nous n\'avons pas pris le bus.' },
      { lang: 'en', text: 'Tap Copy Gemini Live Prompt now and drill these past chunks aloud for 20 to 30 minutes.' },
    ],
  },
  {
    id: 14,
    level: 'A2',
    title: 'Passé Composé Part 2: être, Reflexives & Traps',
    covers: [31, 32, 33],
    minutes: '20–30 min',
    ready: true,
    goal: 'je suis allé(e) / venu(e), je me suis levé(e) — 36 scripted FSI spoken reps eliminating avoir-vs-être and reflexive traps.',
    chunks: [
      'Je suis allé au bureau. / Nous sommes allés au restaurant. (aller — went)',
      'Je suis venu à huit heures. / Vous êtes arrivé tôt ? (venir / arriver — came / arrived)',
      'Je suis parti en retard. / Je suis resté à la maison. (partir / rester — left / stayed)',
      'Nous sommes sortis hier soir. / Je suis rentré à vingt-deux heures. (sortir / rentrer — went out / came home)',
      'Je me suis levé à sept heures. / Je me suis préparé vite. (reflexives ALWAYS use être!)',
      'Je ne suis pas sorti. / Je ne me suis pas couché tard. (formal negation with être & reflexives)',
    ],
    traps: [
      'Using avoir instead of être with movement verbs (WRONG: j\'ai allé / j\'ai venu / j\'ai parti / j\'ai resté -> RIGHT: je suis allé / je suis venu / je suis parti / je suis resté)',
      'Using avoir with reflexive verbs (WRONG: je m\'ai levé -> RIGHT: je me suis levé)',
      'Wrong ne...pas placement in negative reflexives (WRONG: je me ne suis pas levé -> RIGHT: je ne me suis pas levé)',
      'Confusing je suis parti (I left, être) with j\'ai pris (I took, avoir) and je suis venu (I came, être) with j\'ai vu (I saw, avoir)',
    ],
    drills: 'FSI numbered drill script below',
    drillBlocks: [
      {
        title: 'The 8 Daily être Movement Verbs',
        intro: 'Movement and staying verbs ALWAYS use être (je suis, nous sommes, vous êtes, il est) — NEVER avoir. Lock in: allé, venu, parti, arrivé, resté, sorti, rentré, tombé.',
        models: [
          ['Je suis allé au bureau.', 'I went to the office.'],
          ['Je suis venu en voiture.', 'I came by car.'],
          ['Nous sommes partis tôt.', 'We left early.'],
          ['Vous êtes arrivé à midi.', 'You arrived at noon.'],
          ['Je suis resté chez moi.', 'I stayed at home.'],
        ],
        items: [
          ['I came by bus.', 'Je suis venu en bus.'],
          ['I left at eight o\'clock.', 'Je suis parti à huit heures.'],
          ['I arrived on time.', 'Je suis arrivé à l\'heure.'],
          ['I stayed at home yesterday.', 'Je suis resté à la maison hier.'],
          ['I went home at nine PM (21:00).', 'Je suis rentré à vingt et une heures.'],
          ['We went out last night.', 'Nous sommes sortis hier soir.'],
          ['We went to the park.', 'Nous sommes allés au parc.'],
          ['Did you arrive early? (formal vous)', 'Est-ce que vous êtes arrivé tôt ?'],
          ['He fell on the street.', 'Il est tombé dans la rue.'],
          ['She left yesterday morning.', 'Elle est partie hier matin.'],
        ],
      },
      {
        title: 'Reflexive Verbs in Passé Composé (ALWAYS être)',
        intro: 'EVERY reflexive verb uses être in the past: je me suis, nous nous sommes, vous vous êtes. NEVER say je m\'ai!',
        models: [
          ['Je me suis levé à sept heures.', 'I got up at seven o\'clock.'],
          ['Je me suis réveillé à six heures.', 'I woke up at six o\'clock.'],
          ['Je me suis préparé vite.', 'I got ready fast.'],
          ['Nous nous sommes reposés hier.', 'We rested yesterday.'],
          ['Vous vous êtes couché tard.', 'You went to bed late.'],
        ],
        items: [
          ['I woke up early.', 'Je me suis réveillé tôt.'],
          ['I got ready quickly.', 'Je me suis préparé rapidement.'],
          ['I got dressed at seven thirty.', 'Je me suis habillé à sept heures trente.'],
          ['I hurried this morning.', 'Je me suis dépêché ce matin.'],
          ['I rested after work.', 'Je me suis reposé après le travail.'],
          ['I went to bed at eleven PM (23:00).', 'Je me suis couché à vingt-trois heures.'],
          ['We went for a walk in the park.', 'Nous nous sommes promenés au parc.'],
          ['Did you rest yesterday? (formal vous)', 'Est-ce que vous vous êtes reposé hier ?'],
        ],
      },
      {
        title: 'Formal Negation Transformations (être & Reflexives)',
        intro: 'Put ne right after the subject and pas right after être. For reflexives: "je ne me suis pas levé" (NEVER "je me ne suis pas"). I will say a positive French sentence; flip it to formal negative aloud.',
        models: [
          ['Je ne suis pas venu.', 'I did not come.'],
          ['Je ne suis pas parti tôt.', 'I did not leave early.'],
          ['Nous ne sommes pas sortis.', 'We did not go out.'],
          ['Je ne me suis pas levé tôt.', 'I did not get up early.'],
          ['Je ne me suis pas reposé.', 'I did not rest.'],
        ],
        items: [
          ['Flip to negative: Je suis allé au bureau.', 'Je ne suis pas allé au bureau.'],
          ['Flip to negative: Je suis sorti hier soir.', 'Je ne suis pas sorti hier soir.'],
          ['Flip to negative: Nous sommes restés longtemps.', 'Nous ne sommes pas restés longtemps.'],
          ['Flip to negative: Je suis arrivé en retard.', 'Je ne suis pas arrivé en retard.'],
          ['Flip to negative: Je me suis couché tard.', 'Je ne me suis pas couché tard.'],
          ['Flip to negative: Je me suis dépêché.', 'Je ne me suis pas dépêché.'],
          ['Flip to negative: Nous nous sommes promenés.', 'Nous ne nous sommes pas promenés.'],
          ['Flip to negative: Je suis rentré tôt.', 'Je ne suis pas rentré tôt.'],
        ],
      },
      {
        title: 'Look-Alike Trap Contrast (avoir vs être Rapid-Fire)',
        intro: 'Do not let look-alike verbs fool you! Mix avoir (vu, pris, mangé, fini, fait) and être (venu, parti, allé, sorti, levé) back to back.',
        models: [
          ['J\'ai vu un film, puis je suis rentré.', 'I saw a movie, then I went home.'],
          ['J\'ai pris un café, puis je suis parti.', 'I had a coffee, then I left.'],
          ['J\'ai fini le travail, puis je suis sorti.', 'I finished work, then I went out.'],
          ['Je me suis levé, puis j\'ai mangé.', 'I got up, then I ate.'],
          ['Nous sommes allés au parc et nous avons parlé.', 'We went to the park and we talked.'],
        ],
        items: [
          ['I saw my friend.', 'J\'ai vu mon ami.'],
          ['I came with my friend.', 'Je suis venu avec mon ami.'],
          ['I took the train.', 'J\'ai pris le train.'],
          ['I left at nine o\'clock.', 'Je suis parti à neuf heures.'],
          ['I finished my work.', 'J\'ai fini mon travail.'],
          ['I went out with colleagues.', 'Je suis sorti avec des collègues.'],
          ['I did not eat breakfast.', 'Je n\'ai pas pris le petit-déjeuner.'],
          ['I did not wake up late.', 'Je ne me suis pas réveillé tard.'],
          ['We went to the restaurant and we ate well.', 'Nous sommes allés au restaurant et nous avons bien mangé.'],
          ['I just came home.', 'Je viens de rentrer à la maison.'],
        ],
      },
    ],
    roleplay: 'You are a TCF Canada examiner asking me to describe my morning yesterday and a recent outing or short trip.',
    examQuestions: [
      'À quelle heure vous êtes-vous réveillé et levé hier matin ?',
      'À quelle heure êtes-vous parti de la maison ?',
      'Comment êtes-vous allé au travail ou en ville ?',
      'Êtes-vous arrivé à l\'heure ou en retard ?',
      'Êtes-vous sorti hier soir, ou êtes-vous resté à la maison ?',
      'À quelle heure vous êtes-vous couché hier soir ?',
    ],
    replayTopic: 'Describe your full day yesterday in 45–60 seconds, combining at least 3 être/reflexive verbs (e.g., je me suis levé, je suis allé, je suis rentré) and 3 avoir verbs (e.g., j\'ai mangé, j\'ai vu, j\'ai fait), plus 1 formal negative sentence.',
    lecture: [
      { lang: 'en', text: 'Welcome to A2 Speaking Chapter 14: Passé Composé with être, Reflexive Verbs, and the Biggest Exam Traps.' },
      { lang: 'en', text: 'Most French verbs use avoir in the past, like j\'ai mangé. But two special groups ALWAYS use être: movement verbs and reflexive verbs.' },
      { lang: 'en', text: 'Forget memorizing acronyms. Just lock in the 8 movement chunks you actually use every single day:' },
      { lang: 'fr', text: 'Je suis allé. Je suis venu. Je suis parti. Je suis arrivé. Je suis resté. Je suis sorti. Je suis rentré. Je suis tombé.' },
      { lang: 'en', text: 'Watch out for the number one exam mistake: NEVER say j\'ai allé or j\'ai venu or j\'ai resté. Always je suis!' },
      { lang: 'en', text: 'Listen to the contrast between look-alike verbs: I saw uses avoir, while I came uses être.' },
      { lang: 'fr', text: 'J\'ai vu un film. Je suis venu en bus. J\'ai pris un café. Je suis parti à neuf heures.' },
      { lang: 'en', text: 'Now group two: ALL reflexive verbs use être in the past. Listen to the rhythm: je me suis, nous nous sommes, vous vous êtes.' },
      { lang: 'fr', text: 'Je me suis levé à sept heures. Je me suis préparé rapidement. Nous nous sommes promenés au parc.' },
      { lang: 'en', text: 'And here is the formal negation trap for reflexives: put ne right after je, and pas right after suis.' },
      { lang: 'fr', text: 'Je ne suis pas sorti hier. Je ne me suis pas couché tard. Nous ne sommes pas restés longtemps.' },
      { lang: 'en', text: 'Tap Copy Gemini Live Prompt now to practice mixing être, reflexives, and avoir smoothly without hesitation!' },
    ],
  },
  { id: 15, level: 'A2', title: 'L\'Imparfait & Childhood Memories', covers: [34, 50], minutes: '15–20 min', ready: false, goal: 'Past habits and background descriptions (j\'étais, j\'avais, nous allions).' },
  { id: 16, level: 'A2', title: 'Telling a Story in the Past', covers: [41, 57], minutes: '15–20 min', ready: false, goal: 'Mixing Passé Composé, Imparfait, and Plus-que-parfait smoothly in narration.' },
  { id: 17, level: 'A2', title: 'Negation Upgrades (rien, personne, plus, jamais)', covers: [49], minutes: '15–20 min', ready: false, goal: 'Expressing nothing, nobody, no longer, and never cleanly in formal speech.' },
  { id: 18, level: 'A2', title: 'Pronouns Part 1: COD & COI (le/la/les, lui/leur)', covers: [42, 45, 66, 51], minutes: '15–20 min', ready: false, goal: 'Stopping repetition ("I see him", "I speak to them") fluently while speaking.' },
  { id: 19, level: 'A2', title: 'Pronouns Part 2: y, en, Relatives & Possessives', covers: [43, 44, 48, 62, 63], minutes: '15–20 min', ready: false, goal: 'j\'y vais, j\'en veux, qui/que/dont, and choosing the right "what" (ce qui / ce que).' },
  { id: 20, level: 'A2', title: 'Linking Ideas: Connectors & Gérondif', covers: [53, 55, 59], minutes: '15–20 min', ready: false, goal: 'parce que, cependant, bien que, en faisant — sounding structured for higher exam scores.' },
  { id: 21, level: 'A2', title: 'Futur Simple & Conditionnel (Polite Exam Mode)', covers: [20, 60], minutes: '15–20 min', ready: false, goal: 'Formal future plans and polite requests (je voudrais, pourriez-vous).' },
  { id: 22, level: 'A2', title: 'Le Subjonctif for Exam Opinions', covers: [58], minutes: '15–20 min', ready: false, goal: 'High-scoring exam triggers (il faut que, je veux que, bien que) by sound.' },
  { id: 23, level: 'A2', title: 'Exam Task: Formal Phone Call & Describing Scenes', covers: [56, 69], minutes: '15–20 min', ready: false, goal: 'TEF Section A / TCF Task 2 phone & counter role-plays + describing a scene aloud.' },
  { id: 24, level: 'A2', title: 'Exam Task: Convincing a Friend (TEF Section B)', covers: [67, 68, 70], minutes: '15–20 min', ready: false, goal: 'TEF Section B friend role-play (tu register): opinion, 2 arguments, certes... mais, conclusion.' },
];

for (const ch of SPEAKING_CHAPTERS) {
  if (ch.ready) ch.prompt = buildSpeakingPrompt(ch);
}
