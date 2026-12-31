/* ==========================================================================
   a2-gemini-data.js — Pre-authored 5-minute Gemini Live sessions for ALL 40 A2 chapters.
   Common tutor rules live ONLY in gemini-rules.js (edit that one file to update all prompts!).
   Hand-crafted structured teaching chapters: 20 (Futur Simple), 60 (Conditionnel),
   62 (Pronoms Vue d'Ensemble), 44 (Y et EN), 22 (Adjectives).
   Total 5-minute sessions: 119 across 40 A2 chapters.
   ========================================================================== */
window.A2_GEMINI_LIVE = {
  "20": {
    "id": 20,
    "level": "A2",
    "title": "Futur Simple",
    "estMinutes": 30,
    "parts": [
      {
        "index": 1,
        "total": 3,
        "focus": "Regular Stem + Endings Formula (parler, finir, prendre)",
        "teachingStyle": "FORMULA BUILDER — Teach the 2-piece Lego formula (full infinitive + avoir ending: -ai, -as, -a, -ons, -ez, -ont), then build real future-plan sentences together.",
        "teachSteps": [
          "Explain in plain English: Futur Simple means 'will do' (e.g., tomorrow, next year). Take the full verb (like parler or finir) and glue on the endings: je -> -ai, tu -> -as, il/elle/on -> -a, nous -> -ons, vous -> -ez, ils/elles -> -ont.",
          "For -RE verbs like prendre, just drop the final silent -e first (prendr- + ending).",
          "Model 2 sentences slowly in French and have me repeat each: 'Demain, je parlerai français.' (Tomorrow, I will speak French.) and 'Nous finirons le travail à cinq heures.' (We will finish work at 5 o'clock.)"
        ],
        "trapAlert": "Warn me in English: Never drop the -r- sound! In Futur Simple you ALWAYS hear the R right before the ending (parle-Rai, fini-Rons).",
        "phrases": [
          {
            "en": "Tomorrow, I will speak French.",
            "fr": "Demain, je parlerai français."
          },
          {
            "en": "We will finish the project tonight.",
            "fr": "Nous finirons le projet ce soir."
          },
          {
            "en": "You (formal) will take the train.",
            "fr": "Vous prendrez le train."
          },
          {
            "en": "She will work in Montreal.",
            "fr": "Elle travaillera à Montréal."
          },
          {
            "en": "They will choose a good restaurant.",
            "fr": "Ils choisiront un bon restaurant."
          },
          {
            "en": "I will not forget your message.",
            "fr": "Je n'oublierai pas votre message."
          }
        ]
      },
      {
        "index": 2,
        "total": 3,
        "focus": "Top 6 Irregular Stems (ser-, aur-, ir-, fer-, pourr-, voudr-)",
        "teachingStyle": "SOUND-ANCHOR MEMORY — Teach the 6 high-frequency irregular stems as quick sound hooks, then immediately use each in a real Canadian life sentence.",
        "teachSteps": [
          "Explain in plain English: The endings NEVER change (-ai, -as, -a, -ons, -ez, -ont). Only the stem changes for the 6 superstars: être -> ser-, avoir -> aur-, aller -> ir-, faire -> fer-, pouvoir -> pourr-, vouloir -> voudr-.",
          "Model 2 sentences slowly and have me repeat each: 'Je serai prêt demain.' (I will be ready tomorrow.) and 'Nous irons au bureau lundi.' (We will go to the office on Monday.)"
        ],
        "trapAlert": "Warn me in English: Do NOT say 'j'allerai' or 'je fairerai' — aller becomes j'irai, and faire becomes je ferai.",
        "phrases": [
          {
            "en": "I will be ready tomorrow.",
            "fr": "Je serai prêt demain."
          },
          {
            "en": "We will have more time next week.",
            "fr": "Nous aurons plus de temps la semaine prochaine."
          },
          {
            "en": "I will go to Montreal this weekend.",
            "fr": "J'irai à Montréal ce week-end."
          },
          {
            "en": "You (formal) will do a great job.",
            "fr": "Vous ferez un excellent travail."
          },
          {
            "en": "We will be able to help you.",
            "fr": "Nous pourrons vous aider."
          },
          {
            "en": "She will not be at home.",
            "fr": "Elle ne sera pas à la maison."
          }
        ]
      },
      {
        "index": 3,
        "total": 3,
        "focus": "Real-Life Future Plans + Quand / Si Clauses",
        "teachingStyle": "EXAM SCENARIO COACH — Teach how to combine quand + Futur Simple and si + Présent -> Futur Simple for TEF/TCF Canada answers.",
        "teachSteps": [
          "Explain in plain English: Two exam power-patterns! First: after 'quand' (when) about the future, French uses Futur Simple in BOTH halves (unlike English!). Second: 'si + present -> future' (If I have time, I will call you).",
          "Model 2 sentences slowly and have me repeat each: 'Quand j'arriverai, je vous appellerai.' and 'S'il fait beau, nous irons au parc.'"
        ],
        "trapAlert": "Warn me in English: Never put Futur Simple right after 'si'! Say 'Si j'ai le temps' (present), NEVER 'Si j'aurai'.",
        "phrases": [
          {
            "en": "When I arrive, I will call you (formal).",
            "fr": "Quand j'arriverai, je vous appellerai."
          },
          {
            "en": "If the weather is nice, we will go to the park.",
            "fr": "S'il fait beau, nous irons au parc."
          },
          {
            "en": "If I pass the exam, I will celebrate with my friends.",
            "fr": "Si je réussis l'examen, je fêterai avec mes amis."
          },
          {
            "en": "Next year, we will live in a bigger apartment.",
            "fr": "L'année prochaine, nous habiterons dans un appartement plus grand."
          },
          {
            "en": "You (formal) will see the results soon.",
            "fr": "Vous verrez les résultats bientôt."
          }
        ],
        "challenge": "Ask me in English to tell you in 45 seconds what I will do next weekend using at least 4 Futur Simple verbs (including 2 irregulars like irai, ferai, serai, or aurai)."
      }
    ]
  },
  "22": {
    "id": 22,
    "level": "A2",
    "title": "Adjectives",
    "estMinutes": 45,
    "parts": [
      {
        "index": 1,
        "total": 3,
        "focus": "Masculine -> Feminine Sound Shifts (-e, -eux/-euse, -if/-ive, -er/-ère)",
        "teachingStyle": "EAR-FIRST SOUND CONTRAST — Train me to HEAR the final consonant wake up in the feminine form (petit -> petite, sérieux -> sérieuse, actif -> active).",
        "teachSteps": [
          "Explain in plain English: In French, adjectives match the gender of the noun. The coolest trick is SOUND: in masculine, the last consonant is often silent (grand, petit); adding -e in feminine WAKES UP that consonant (grande, petite).",
          "Three super-common swaps: -eux -> -euse (sérieux/sérieuse), -if -> -ive (actif/active), -er -> -ère (cher/chère).",
          "Model 2 pairs slowly and have me repeat: 'Un homme sérieux / Une femme sérieuse' and 'Un billet cher / Une voiture chère.'"
        ],
        "trapAlert": "Warn me in English: Make sure I actually PRONOUNCE the final T/D/S/Z sound in the feminine form (petite, grande, sérieuse)!",
        "phrases": [
          {
            "en": "A small apartment / A small house.",
            "fr": "Un petit appartement / Une petite maison."
          },
          {
            "en": "A serious student (m) / A serious student (f).",
            "fr": "Un étudiant sérieux / Une étudiante sérieuse."
          },
          {
            "en": "An active boy / An active woman.",
            "fr": "Un garçon actif / Une femme active."
          },
          {
            "en": "An expensive phone / An expensive car.",
            "fr": "Un téléphone cher / Une voiture chère."
          },
          {
            "en": "She is very happy today.",
            "fr": "Elle est très heureuse aujourd'hui."
          },
          {
            "en": "This city is very quiet.",
            "fr": "Cette ville est très calme."
          }
        ]
      },
      {
        "index": 2,
        "total": 3,
        "focus": "BAGS Placement (Before vs After the Noun)",
        "teachingStyle": "POSITION RULE DRILL — Teach that 90% of adjectives go AFTER the noun, EXCEPT short BAGS adjectives (Beauty, Age, Goodness, Size) which go BEFORE.",
        "teachSteps": [
          "Explain in plain English: Default rule = adjective goes AFTER the noun (un film intéressant, une voiture rouge). Only short BAGS adjectives go BEFORE: Beauty (beau/joli), Age (jeune/vieux/nouveau), Goodness (bon/mauvais), Size (grand/petit).",
          "Model 2 sentences slowly and have me repeat: 'C'est un bon restaurant italien.' and 'Nous habitons dans un grand appartement moderne.'"
        ],
        "trapAlert": "Warn me in English: Colors and nationalities ALWAYS go AFTER the noun! Say 'une voiture bleue', NEVER 'une bleue voiture'.",
        "phrases": [
          {
            "en": "It is a good Italian restaurant.",
            "fr": "C'est un bon restaurant italien."
          },
          {
            "en": "We live in a big modern apartment.",
            "fr": "Nous habitons dans un grand appartement moderne."
          },
          {
            "en": "She has a pretty blue dress.",
            "fr": "Elle a une jolie robe bleue."
          },
          {
            "en": "It is an interesting French movie.",
            "fr": "C'est un film français intéressant."
          },
          {
            "en": "He is a young Canadian doctor.",
            "fr": "C'est un jeune médecin canadien."
          },
          {
            "en": "I bought a small black bag.",
            "fr": "J'ai acheté un petit sac noir."
          }
        ]
      },
      {
        "index": 3,
        "total": 3,
        "focus": "The 3 Special Vowel Forms (beau/bel, nouveau/nouvel, vieux/vieil)",
        "teachingStyle": "SMOOTH-SOUND CONNECTOR — Teach why French swaps beau->bel, nouveau->nouvel, vieux->vieil before a masculine vowel (for smooth sound!), then test in real descriptions.",
        "teachSteps": [
          "Explain in plain English: Before a masculine noun starting with a vowel or silent H, French avoids two vowels clashing: beau -> bel (un bel appartement), nouveau -> nouvel (un nouvel ami), vieux -> vieil (un vieil homme). Feminine forms are belle, nouvelle, vieille.",
          "Model 2 sentences slowly and have me repeat: 'C'est un bel appartement.' and 'J'ai un nouvel ordinateur.'"
        ],
        "trapAlert": "Warn me in English: Never say 'un beau appartement' or 'un nouveau ordinateur' — always use bel / nouvel before a vowel!",
        "phrases": [
          {
            "en": "It is a beautiful apartment.",
            "fr": "C'est un bel appartement."
          },
          {
            "en": "I have a new computer.",
            "fr": "J'ai un nouvel ordinateur."
          },
          {
            "en": "He is an old friend.",
            "fr": "C'est un vieil ami."
          },
          {
            "en": "It is a new city for me.",
            "fr": "C'est une nouvelle ville pour moi."
          },
          {
            "en": "She has a beautiful house.",
            "fr": "Elle a une belle maison."
          }
        ],
        "challenge": "Ask me in English to describe my room or city in 45 seconds using at least 4 adjectives (2 before the noun like grand/petit/bon/nouveau, and 2 after the noun)."
      }
    ]
  },
  "23": {
    "id": 23,
    "level": "A2",
    "title": "Adverbs",
    "estMinutes": 100,
    "parts": [
      {
        "index": 1,
        "total": 5,
        "focus": "\udcda Learning Objectives · Grammar: What is an Adverb? (Complete Definition)",
        "phrases": [
          {
            "fr": "une femme rapide",
            "en": "Use adjectives for nouns, adverbs for verbs/adjectives"
          },
          {
            "fr": "un home lentement",
            "en": "Adverbs don't modify nouns; they modify verbs, adjectives, or other adverbs"
          },
          {
            "fr": "Elle est très heureux",
            "en": "The adjective after être must agree in gender/number, not the adverb"
          },
          {
            "fr": "Il marche lentement bien",
            "en": "Adverb of manner (bien, lentement) comes directly after the verb"
          },
          {
            "fr": "Un homme heureux",
            "en": "Example 1"
          },
          {
            "fr": "Un homme heureusement",
            "en": "Can't say \"a happily man\" — use adjective for nouns"
          },
          {
            "fr": "Elle parle rapide",
            "en": "Adverb (rapidement) modifies verbs, not adjective form"
          },
          {
            "fr": "Un enfant lentement joue",
            "en": "Use adjective (lent) for noun; adverb (lentement) for verb"
          }
        ]
      },
      {
        "index": 2,
        "total": 5,
        "focus": "\udfaf CRITICAL DISTINCTION: Adjective vs Adverb · Grammar: Complete Types of Adverbs (7 Categories)",
        "phrases": [
          {
            "fr": "Il est très heureusement",
            "en": "After être, the adjective agrees; adverbs don't modify adjectives after être"
          },
          {
            "fr": "lent",
            "en": "Il parle lentement"
          },
          {
            "fr": "rapide",
            "en": "Elle court rapidement"
          },
          {
            "fr": "heureux",
            "en": "Heureusement, personne n'a été blessé (Fortunately, nobody was hurt)"
          },
          {
            "fr": "sérieux",
            "en": "Elle a travaillé sérieusement"
          },
          {
            "fr": "facile",
            "en": "On peut le faire facilement"
          },
          {
            "fr": "général",
            "en": "Généralement, je vais au marché"
          },
          {
            "fr": "actif",
            "en": "Il participe activement"
          }
        ]
      },
      {
        "index": 3,
        "total": 5,
        "focus": "\udcd6 Grammar: Formation of Adverbs of Manner (THE RULE) · \udfaf CRITICAL: Placement of Adverbs (THE MOST IMPORTANT SECTION)",
        "phrases": [
          {
            "fr": "normal",
            "en": "Normalement, je dors 8 heures"
          },
          {
            "fr": "habituel",
            "en": "Habituellement, elle arrive à 9h"
          },
          {
            "fr": "Elle parle rapidement rapide",
            "en": "The adverb is the only form needed; don't use both adjective and adverb"
          },
          {
            "fr": "Il est lent",
            "en": "For the adverb, use the feminine + -ment, not the masculine form"
          },
          {
            "fr": "heurusement",
            "en": "Watch spelling: heureux (masc) → heureuse (fem) → heureusement (adverb)"
          },
          {
            "fr": "généralment",
            "en": "Double the -l- before -ment: général → générale → généralement"
          },
          {
            "fr": "où",
            "en": "Où habites-tu ? (Where do you live?) → Answer: J'habite ici (I live here)"
          },
          {
            "fr": "quand",
            "en": "Quand arrives-tu ? (When are you arriving?) → Answer: Je arrive demain (I arrive tomorrow)"
          }
        ]
      },
      {
        "index": 4,
        "total": 5,
        "focus": "⚠️ NUANCED DISTINCTIONS & CONFUSING PAIRS · \udca1 MEMORY TECHNIQUE FOR MASTERING ADVERBS (From Teacher's Method)",
        "phrases": [
          {
            "fr": "comment",
            "en": "Comment ça va ? (How are you?) → Answer: Ça va bien (I'm doing well)"
          },
          {
            "fr": "pourquoi",
            "en": "Pourquoi tu pleures ? (Why are you crying?) → Answer: Je suis triste (I'm sad)"
          },
          {
            "fr": "combien",
            "en": "Combien ça coûte ? (How much does it cost?) → Answer: Ça coûte 10 euros (It costs 10 euros)"
          },
          {
            "fr": "pourtant",
            "en": "Il courait. Pourtant, il est tombé. (He was running. Yet, he fell. — contrasts expectation)"
          },
          {
            "fr": "cependant",
            "en": "Les téléphones sont bien pour les enfants. Cependant, il faut que les parents observent. (Phones are good for childre..."
          },
          {
            "fr": "ainsi",
            "en": "Ainsi, on continue... (Thus, we continue... — summarizes previous point)"
          },
          {
            "fr": "ensuite",
            "en": "D'abord, on se dépêchait. Ensuite, on a raté le train. (First, we rushed. Then, we missed the train. — shows what hap..."
          },
          {
            "fr": "enfin",
            "en": "On a essayé trois fois. Enfin, ça a marché ! (We tried three times. Finally, it worked! — shows resolution)"
          }
        ]
      },
      {
        "index": 5,
        "total": 5,
        "focus": "PRACTICE TIPS (From Classroom Teaching) · \udcda Professor's Live Class Notes (Extended)",
        "phrases": [
          {
            "fr": "également",
            "en": "Marie est venue. Son frère également. (Marie came. Her brother also. — adds equal information)"
          },
          {
            "fr": "malheureusement",
            "en": "Nous avons raté le train. Malheureusement, on a attendu 2h. (We missed the train. Unfortunately, we waited 2 hours. —..."
          },
          {
            "fr": "heureusement",
            "en": "Il y a eu un accident. Heureusement, personne n'a été blessé. (There was an accident. Fortunately, nobody was hurt. —..."
          },
          {
            "fr": "Il parle bien rapidement",
            "en": "Use short adverbs (bien, mal) between aux & participle in passé composé, not in simple tenses"
          },
          {
            "fr": "Il est beau très",
            "en": "INTENSITY adverbs (très, trop, assez) ALWAYS come BEFORE adjectives"
          },
          {
            "fr": "Il a rapidement mangé",
            "en": "Long manner adverbs go AFTER past participle, not before"
          },
          {
            "fr": "Il a bien rapidement mangé",
            "en": "Short adverb between aux & participle; long adverb after participle (if needed)"
          },
          {
            "fr": "aussi",
            "en": "Marie est venue. Son frère aussi. (Marie came. Her brother too.) J'aime les films. Moi aussi. (I like films. Me too.)"
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Adverbs\" without stopping."
      }
    ]
  },
  "25": {
    "id": 25,
    "level": "A2",
    "title": "Prepositions",
    "estMinutes": 80,
    "parts": [
      {
        "index": 1,
        "total": 5,
        "focus": "\udcda Learning Objectives · \udfaf DEFINING PREPOSITIONS",
        "phrases": [
          {
            "fr": "Je suis en l'école",
            "en": "Schools use \"à\", not \"en\""
          },
          {
            "fr": "Je vais au France",
            "en": "Feminine countries use \"en\", not \"au\""
          },
          {
            "fr": "Je travaille pendant trois ans",
            "en": "\"depuis\" for ongoing action; \"pendant\" for completed duration"
          },
          {
            "fr": "Devant = before",
            "en": "Devant is position; avant is time"
          },
          {
            "fr": "dans",
            "en": "The keys are in the bag"
          },
          {
            "fr": "sur",
            "en": "The phone is on the table"
          },
          {
            "fr": "sous",
            "en": "The cat sleeps under the bed"
          },
          {
            "fr": "devant",
            "en": "He waits in front of the house"
          }
        ]
      },
      {
        "index": 2,
        "total": 5,
        "focus": "2️⃣ PRÉPOSITIONS DE TEMPS (Prepositions of Time) · 3️⃣ SPECIAL RULE: À, EN, AU, AUX FOR CITIES & COUNTRIES",
        "phrases": [
          {
            "fr": "derrière",
            "en": "The garden is behind the house"
          },
          {
            "fr": "chez",
            "en": "I am at my place"
          },
          {
            "fr": "entre",
            "en": "The bank is between the pharmacy and restaurant"
          },
          {
            "fr": "près de",
            "en": "I live near the university"
          },
          {
            "fr": "loin de",
            "en": "He lives far from the center"
          },
          {
            "fr": "en",
            "en": "I travel in July"
          },
          {
            "fr": "depuis",
            "en": "I have been working here for three years"
          },
          {
            "fr": "pendant",
            "en": "I studied for two hours"
          }
        ]
      },
      {
        "index": 3,
        "total": 5,
        "focus": "6️⃣ DIRECTION & ORIGIN · 7️⃣ PREPOSITIONS AFTER SPECIFIC VERBS",
        "phrases": [
          {
            "fr": "pour",
            "en": "I am leaving for one week"
          },
          {
            "fr": "avant",
            "en": "Wash before eating"
          },
          {
            "fr": "après",
            "en": "After work, I go home"
          },
          {
            "fr": "à cause de",
            "en": "The match is cancelled because of the rain"
          },
          {
            "fr": "grâce à",
            "en": "Thanks to his help, I succeeded"
          },
          {
            "fr": "en raison de",
            "en": "The flight is delayed due to bad weather"
          },
          {
            "fr": "penser à",
            "en": "I'm thinking about my future"
          },
          {
            "fr": "parler de",
            "en": "We're talking about our project"
          }
        ]
      },
      {
        "index": 4,
        "total": 5,
        "focus": "9️⃣ COMPOUND PREPOSITIONS · \udd1f CONTRACTED FORMS (Prepositions + Articles)",
        "phrases": [
          {
            "fr": "rêver de",
            "en": "She dreams of traveling"
          },
          {
            "fr": "s'intéresser à",
            "en": "He is interested in politics"
          },
          {
            "fr": "avoir besoin de",
            "en": "I need your help"
          },
          {
            "fr": "dépendre de",
            "en": "Everything depends on the situation"
          },
          {
            "fr": "réussir à",
            "en": "She managed to solve the problem"
          },
          {
            "fr": "essayer de",
            "en": "I'm trying to understand"
          },
          {
            "fr": "commencer à",
            "en": "He is starting to work"
          },
          {
            "fr": "arrêter de",
            "en": "She stopped smoking"
          }
        ]
      },
      {
        "index": 5,
        "total": 5,
        "focus": "\udde3️ Prepositions + Stressed Pronouns · ⚖️ Quantity + DE vs. the Partitive",
        "phrases": [
          {
            "fr": "être fier de",
            "en": "I am proud of my work"
          },
          {
            "fr": "être capable de",
            "en": "She is capable of doing it"
          },
          {
            "fr": "être prêt à",
            "en": "We are ready to leave"
          },
          {
            "fr": "être intéressé par",
            "en": "He is interested in this position"
          },
          {
            "fr": "être responsable de",
            "en": "She is responsible for the project"
          },
          {
            "fr": "être satisfait de",
            "en": "I am satisfied with the result"
          },
          {
            "fr": "à côté de",
            "en": "La pharmacie est à côté de la banque"
          },
          {
            "fr": "en face de",
            "en": "L'hôtel est en face de la gare"
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Prepositions\" without stopping."
      }
    ]
  },
  "26": {
    "id": 26,
    "level": "A2",
    "title": "Prepositions + Future",
    "estMinutes": 55,
    "parts": [
      {
        "index": 1,
        "total": 4,
        "focus": "\udcda Learning Objectives",
        "phrases": [
          {
            "fr": "vais",
            "en": "Je"
          },
          {
            "fr": "vas",
            "en": "Tu"
          },
          {
            "fr": "va",
            "en": "Il/Elle"
          },
          {
            "fr": "allons",
            "en": "Nous"
          },
          {
            "fr": "allez",
            "en": "Vous"
          },
          {
            "fr": "vont",
            "en": "Ils/Elles"
          },
          {
            "fr": "mangerai",
            "en": "Je"
          },
          {
            "fr": "mangeras",
            "en": "Tu"
          }
        ]
      },
      {
        "index": 2,
        "total": 4,
        "focus": "1️⃣ FUTUR PROCHE (Near Future) · 2️⃣ FUTUR SIMPLE (Simple Future)",
        "phrases": [
          {
            "fr": "mangera",
            "en": "Il/Elle"
          },
          {
            "fr": "mangerons",
            "en": "Nous"
          },
          {
            "fr": "mangerez",
            "en": "Vous"
          },
          {
            "fr": "mangeront",
            "en": "Ils/Elles"
          },
          {
            "fr": "en",
            "en": "I will travel in August"
          },
          {
            "fr": "dans",
            "en": "He will arrive in three days"
          },
          {
            "fr": "pendant",
            "en": "We will play for two hours"
          },
          {
            "fr": "pour",
            "en": "I'm leaving for one week"
          }
        ]
      },
      {
        "index": 3,
        "total": 4,
        "focus": "3️⃣ TIME PREPOSITIONS IN FUTURE TENSE · 4️⃣ COMPLETE SENTENCES: Future + Prepositions",
        "phrases": [
          {
            "fr": "jusqu'à",
            "en": "I will work until 6pm"
          },
          {
            "fr": "avant",
            "en": "Finish before 5pm"
          },
          {
            "fr": "après",
            "en": "We will eat after work"
          },
          {
            "fr": "Je vais à Paris en 3 jours",
            "en": "\"Dans\" for future duration from now, not \"en\""
          },
          {
            "fr": "Je partirai pour une semaine longue",
            "en": "\"Pour\" already implies the duration; don't add adjectives"
          },
          {
            "fr": "Il arrivera jusqu'à 18h",
            "en": "Use \"à\" for arrival time, not \"jusqu'à\""
          },
          {
            "fr": "Nous mangerons pendant 18h demain",
            "en": "Use \"à\" for specific times, not \"pendant\""
          },
          {
            "fr": "Je travaille depuis demain",
            "en": "\"Depuis\" is for past/ongoing; use \"à partir de\" for future start point"
          }
        ]
      },
      {
        "index": 4,
        "total": 4,
        "focus": "❌ COMMON MISTAKES · Overall Mastery",
        "phrases": [
          {
            "fr": "Je vais à Paris dans une semaine",
            "en": "Location + time: (I will go to Paris in one week) | Futur proche + dans"
          },
          {
            "fr": "Elle arrivera à 18 heures",
            "en": "Specific time: (She will arrive at 6pm) | Futur simple + à"
          },
          {
            "fr": "Nous travaillerons pendant trois heures",
            "en": "Duration: (We will work for three hours) | Futur simple + pendant"
          },
          {
            "fr": "Il va partir pour deux semaines",
            "en": "Travel time: (He will leave for two weeks) | Futur proche + pour"
          },
          {
            "fr": "Je vais au travail en bus chaque jour",
            "en": "Transportation: (I will go to work by bus every day) | Futur proche + en (means)"
          },
          {
            "fr": "Nous voyagerons en juillet prochain",
            "en": "Season: (We will travel next July) | Futur simple + en"
          },
          {
            "fr": "Vous devez terminer jusqu'à vendredi",
            "en": "Until deadline: (You must finish by Friday) | Future context + jusqu'à"
          },
          {
            "fr": "Préparez tout avant demain matin",
            "en": "Before event: (Prepare everything before tomorrow morning) | Future reference + avant"
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Prepositions + Future\" without stopping."
      }
    ]
  },
  "27": {
    "id": 27,
    "level": "A2",
    "title": "Expressions",
    "estMinutes": 55,
    "parts": [
      {
        "index": 1,
        "total": 3,
        "focus": "1️⃣ MOYEN — Means (par, avec, en) · 2️⃣ CAUSE — Telling the Five Apart",
        "phrases": [
          {
            "fr": "Je pense de mon avenir",
            "en": "penser takes à, not de"
          },
          {
            "fr": "J'ai besoin à ton aide",
            "en": "avoir besoin takes de, not à"
          },
          {
            "fr": "Il commence de travailler",
            "en": "commencer takes à, not de"
          },
          {
            "fr": "Elle est intéressée à ce poste",
            "en": "intéressé takes par, not à"
          },
          {
            "fr": "Je suis depuis 2 ans ici",
            "en": "depuis + duration goes after the location, not before"
          },
          {
            "fr": "Tu lui as parlé par téléphone ?",
            "en": "Did you talk to them by phone?)"
          },
          {
            "fr": "J'écris avec un stylo",
            "en": "I write with a pen)"
          }
        ]
      },
      {
        "index": 2,
        "total": 3,
        "focus": "3️⃣ BUT — Purpose · 4️⃣ Verbs That Always Take a Specific Preposition",
        "phrases": [
          {
            "fr": "Je suis en retard à cause de l'embouteillage",
            "en": "I'm late because of the traffic — blaming the traffic)"
          },
          {
            "fr": "Je suis en retard parce que je me suis réveillé tard",
            "en": "I'm late because I woke up late — just the reason)"
          },
          {
            "fr": "Mon cours est annulé à cause du réseau",
            "en": "my class is cancelled because of the network)"
          },
          {
            "fr": "Nous avons abandonné le projet faute d'argent",
            "en": "we gave up the project for lack of money)"
          },
          {
            "fr": "Je voyage pour aller au Canada",
            "en": "I travel to go to Canada)"
          },
          {
            "fr": "Je prends un couteau pour couper la viande",
            "en": "I take a knife to cut the meat)"
          },
          {
            "fr": "Je marche pour être en bonne santé",
            "en": "I walk to be healthy)"
          }
        ]
      },
      {
        "index": 3,
        "total": 3,
        "focus": "5️⃣ Adjectives That Always Take a Specific Preposition · Overall Mastery",
        "phrases": [
          {
            "fr": "avoir",
            "en": "besoin de came up a lot in class — it's conjugated with avoir , so the person changes but the expression stays the sa..."
          },
          {
            "fr": "Il a besoin d'une voiture",
            "en": "he needs a car)"
          },
          {
            "fr": "Nous avons besoin d'une maison",
            "en": "we need a house)"
          },
          {
            "fr": "J'ai besoin d'apprendre le français",
            "en": "I need to learn French)"
          },
          {
            "fr": "Appelez-moi si vous avez besoin de moi",
            "en": "call me if you need me)"
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Expressions\" without stopping."
      }
    ]
  },
  "28": {
    "id": 28,
    "level": "A2",
    "title": "Passé Récent & Le Passé Composé",
    "estMinutes": 50,
    "parts": [
      {
        "index": 1,
        "total": 2,
        "focus": "1️⃣ LE PASSÉ RÉCENT — Something That Just Happened · 2️⃣ LE PASSÉ COMPOSÉ — What It Is",
        "phrases": [
          {
            "fr": "Mangé",
            "en": "A past participle is never used without its auxiliary verb"
          },
          {
            "fr": "Vous avez un billet",
            "en": "\"Avez un billet\" alone is present tense (you have); passé composé needs the past participle too"
          },
          {
            "fr": "Je viens de boire l'eau chaude",
            "en": "I just drank the hot water)"
          },
          {
            "fr": "Il vient d'arriver",
            "en": "he just arrived)"
          },
          {
            "fr": "Nous venons de voir sa femme",
            "en": "we just saw his wife)"
          },
          {
            "fr": "Je viens de me lever",
            "en": "I just got up)"
          },
          {
            "fr": "Vous venez de finir de manger",
            "en": "you just finished eating)"
          }
        ]
      },
      {
        "index": 2,
        "total": 2,
        "focus": "4️⃣ Passé Composé with AVOIR · 5️⃣ Passé Composé with ÊTRE",
        "phrases": [
          {
            "fr": "J'ai visité Paris",
            "en": "I visited Paris)"
          },
          {
            "fr": "Nous avons donné un cadeau à mon ami",
            "en": "we gave a gift to my friend)"
          },
          {
            "fr": "Elle a eu une idée",
            "en": "she had an idea)"
          },
          {
            "fr": "Vous avez acheté un billet",
            "en": "you bought a ticket)"
          },
          {
            "fr": "J'ai terminé ma réunion",
            "en": "I finished my meeting)"
          },
          {
            "fr": "Devenir, Revenir, Monter, Rentrer, Sortir, Venir, Arriver, Naître, Descendre, Entrer, Retourner, Tomber, Rester, Aller, Mourir, Partir"
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Passé Récent & Le Passé Composé\" without stopping."
      }
    ]
  },
  "29": {
    "id": 29,
    "level": "A2",
    "title": "Group 3",
    "estMinutes": 40,
    "parts": [
      {
        "index": 1,
        "total": 5,
        "focus": "1️⃣ Core Irregular Verbs",
        "phrases": [
          {
            "fr": "être",
            "en": "to be"
          },
          {
            "fr": "avoir",
            "en": "to have"
          },
          {
            "fr": "aller",
            "en": "to go"
          },
          {
            "fr": "faire",
            "en": "to do, to make"
          },
          {
            "fr": "dire",
            "en": "to say, to tell"
          },
          {
            "fr": "pouvoir",
            "en": "to be able to"
          },
          {
            "fr": "vouloir",
            "en": "to want"
          },
          {
            "fr": "savoir",
            "en": "to know"
          }
        ]
      },
      {
        "index": 2,
        "total": 5,
        "focus": "2️⃣ More Common Irregulars",
        "phrases": [
          {
            "fr": "devoir",
            "en": "to have to, must"
          },
          {
            "fr": "venir",
            "en": "to come"
          },
          {
            "fr": "voir",
            "en": "to see"
          },
          {
            "fr": "prendre",
            "en": "to take"
          },
          {
            "fr": "mettre",
            "en": "to put"
          },
          {
            "fr": "partir",
            "en": "to leave"
          },
          {
            "fr": "sortir",
            "en": "to go out"
          },
          {
            "fr": "dormir",
            "en": "to sleep"
          }
        ]
      },
      {
        "index": 3,
        "total": 5,
        "focus": "3️⃣ Verbes en -OIR",
        "phrases": [
          {
            "fr": "courir",
            "en": "to run"
          },
          {
            "fr": "mourir",
            "en": "to die"
          },
          {
            "fr": "tenir",
            "en": "to hold"
          },
          {
            "fr": "recevoir",
            "en": "to receive"
          },
          {
            "fr": "boire",
            "en": "to drink"
          },
          {
            "fr": "croire",
            "en": "to believe"
          },
          {
            "fr": "falloir",
            "en": "to be necessary — only used as il faut"
          },
          {
            "fr": "pleuvoir",
            "en": "to rain — only used as il pleut"
          }
        ]
      },
      {
        "index": 4,
        "total": 5,
        "focus": "4️⃣ Verbes en -RE Irréguliers",
        "phrases": [
          {
            "fr": "valoir",
            "en": "to be worth"
          },
          {
            "fr": "asseoir",
            "en": "to sit"
          },
          {
            "fr": "prévoir",
            "en": "to predict, to plan"
          },
          {
            "fr": "lire",
            "en": "to read"
          },
          {
            "fr": "écrire",
            "en": "to write"
          },
          {
            "fr": "conduire",
            "en": "to drive"
          },
          {
            "fr": "construire",
            "en": "to build"
          },
          {
            "fr": "traduire",
            "en": "to translate"
          }
        ]
      },
      {
        "index": 5,
        "total": 5,
        "focus": "5️⃣ Verbes en -IR Irréguliers · Overall Mastery",
        "phrases": [
          {
            "fr": "produire",
            "en": "to produce"
          },
          {
            "fr": "détruire",
            "en": "to destroy"
          },
          {
            "fr": "rire",
            "en": "to laugh"
          },
          {
            "fr": "sourire",
            "en": "to smile"
          },
          {
            "fr": "suivre",
            "en": "to follow"
          },
          {
            "fr": "vivre",
            "en": "to live"
          },
          {
            "fr": "connaître",
            "en": "to know (be familiar with)"
          },
          {
            "fr": "paraître",
            "en": "to appear"
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Group 3\" without stopping."
      }
    ]
  },
  "30": {
    "id": 30,
    "level": "A2",
    "title": "La Règle",
    "estMinutes": 20,
    "parts": [
      {
        "index": 1,
        "total": 3,
        "focus": "1️⃣ The Four Agreement Forms",
        "phrases": [
          {
            "fr": "je",
            "en": "je suis allée"
          },
          {
            "fr": "tu",
            "en": "tu es allée"
          },
          {
            "fr": "il",
            "en": "—"
          },
          {
            "fr": "elle",
            "en": "elle est allée"
          },
          {
            "fr": "nous",
            "en": "nous sommes allées"
          },
          {
            "fr": "vous",
            "en": "vous êtes allée (one woman) / vous êtes allées (several women)"
          },
          {
            "fr": "ils",
            "en": "—"
          }
        ]
      },
      {
        "index": 2,
        "total": 3,
        "focus": "2️⃣ Person-by-Person: Je / Tu / Il / Nous / Vous / Ils",
        "phrases": [
          {
            "fr": "elles",
            "en": "elles sont allées"
          },
          {
            "fr": "aller",
            "en": "Same rule, organized by subject pronoun instead of by category. Model verb: — swap in any other Dr & Mrs Vandertramp ..."
          },
          {
            "fr": "Je suis allé au marché.",
            "en": "I went to the market — man speaking)"
          },
          {
            "fr": "Je suis allée au marché.",
            "en": "I went to the market — woman speaking)"
          },
          {
            "fr": "Tu es allé à l'école ?",
            "en": "Did you go to school? — asked to a man)"
          },
          {
            "fr": "Tu es allée à l'école ?",
            "en": "Did you go to school? — asked to a woman)"
          },
          {
            "fr": "Il est allé au cinéma.",
            "en": "He went to the movies)"
          }
        ]
      },
      {
        "index": 3,
        "total": 3,
        "focus": "Overall Mastery",
        "phrases": [
          {
            "fr": "Elle est allée au cinéma.",
            "en": "She went to the movies)"
          },
          {
            "fr": "Nous sommes allés à Paris.",
            "en": "We went to Paris — men or a mixed group)"
          },
          {
            "fr": "Nous sommes allées à Paris.",
            "en": "We went to Paris — all women)"
          },
          {
            "fr": "Vous êtes allé au parc ?",
            "en": "Did you go to the park? — formal, to one man)"
          },
          {
            "fr": "Vous êtes allées au parc ?",
            "en": "Did you go to the park? — to several women)"
          },
          {
            "fr": "Ils sont allés au théâtre.",
            "en": "They went to the theater — men or a mixed group)"
          },
          {
            "fr": "Elles sont allées au théâtre.",
            "en": "They went to the theater — all women)"
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"La Règle\" without stopping."
      }
    ]
  },
  "31": {
    "id": 31,
    "level": "A2",
    "title": "Cas Particuliers",
    "estMinutes": 25,
    "parts": [
      {
        "index": 1,
        "total": 1,
        "focus": "1️⃣ Mixed Groups & Named Subjects · 2️⃣ The Pronunciation Exception: mort / morte",
        "phrases": [
          {
            "fr": "Paul et Léa sont descendus du train",
            "en": "Paul and Léa got off the train — mixed group, masculine plural, +s only)"
          },
          {
            "fr": "Marc et Sophie sont allés au marché",
            "en": "Marc and Sophie went to the market — mixed group)"
          },
          {
            "fr": "Léa est arrivée en retard",
            "en": "one female name → feminine singular)"
          },
          {
            "fr": "Paul et Marc sont arrivés en retard",
            "en": "two male names → masculine plural)"
          },
          {
            "fr": "Léa et Sophie sont arrivées en retard",
            "en": "two female names → feminine plural)"
          },
          {
            "fr": "Il est mort en 2020",
            "en": "the \"t\" is silent)"
          },
          {
            "fr": "Elle est morte en 2003",
            "en": "the \"t\" IS pronounced here)"
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Cas Particuliers\" without stopping."
      }
    ]
  },
  "32": {
    "id": 32,
    "level": "A2",
    "title": "Exemples & Erreurs",
    "estMinutes": 20,
    "parts": [
      {
        "index": 1,
        "total": 2,
        "focus": "1️⃣ Worked Examples From the Live Class",
        "phrases": [
          {
            "fr": "Il est allé",
            "en": "Il est allée"
          },
          {
            "fr": "Ils sont allés",
            "en": "Ils sont allé"
          },
          {
            "fr": "Paul et Léa sont descendus",
            "en": "Paul et Léa sont descendues"
          },
          {
            "fr": "Elle est morte",
            "en": "Elle est mort"
          },
          {
            "fr": "Elle est née en 2005",
            "en": "she was born in 2005 — feminine singular, +e)"
          },
          {
            "fr": "Ils sont montés dans le bus",
            "en": "they got on the bus — masculine plural, +s)"
          }
        ]
      },
      {
        "index": 2,
        "total": 2,
        "focus": "2️⃣ Common Mistakes to Avoid · Overall Mastery",
        "phrases": [
          {
            "fr": "Nous sommes descendus",
            "en": "said about Paul et Léa, a mixed group (mixed group → masculine plural)"
          },
          {
            "fr": "Elles sont sorties avec leurs amis",
            "en": "they went out with their friends — feminine plural, +es)"
          },
          {
            "fr": "Il est mort en 2020",
            "en": "he died in 2020 — masculine singular, no change)"
          },
          {
            "fr": "La pomme est tombée de l'arbre",
            "en": "the apple fell from the tree — \"la pomme\" is grammatically feminine even though it's an object)"
          },
          {
            "fr": "Vous êtes restés à la maison ?",
            "en": "asked about 2 boys (masculine plural, +s)"
          },
          {
            "fr": "Je suis allé à Toronto",
            "en": "said by a man (masculine singular, no change)"
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Exemples & Erreurs\" without stopping."
      }
    ]
  },
  "33": {
    "id": 33,
    "level": "A2",
    "title": "Pratique Intensive",
    "estMinutes": 35,
    "parts": [
      {
        "index": 1,
        "total": 5,
        "focus": "1️⃣ Practice avec AVOIR — No Agreement",
        "phrases": [
          {
            "fr": "J'ai mangé une pizza.",
            "en": "I ate a pizza."
          },
          {
            "fr": "Tu as acheté une voiture.",
            "en": "You bought a car."
          },
          {
            "fr": "Il a regardé un film hier soir.",
            "en": "He watched a movie last night."
          },
          {
            "fr": "Elle a fini son travail.",
            "en": "She finished her work."
          },
          {
            "fr": "Nous avons visité le musée.",
            "en": "We visited the museum."
          },
          {
            "fr": "Vous avez joué au badminton.",
            "en": "You played badminton."
          },
          {
            "fr": "Ils ont donné un cadeau à leur ami.",
            "en": "They gave a gift to their friend."
          },
          {
            "fr": "Elles ont eu une bonne idée.",
            "en": "They had a good idea."
          }
        ]
      },
      {
        "index": 2,
        "total": 5,
        "focus": "1️⃣ Practice avec AVOIR — No Agreement",
        "phrases": [
          {
            "fr": "J'ai fait du vélo.",
            "en": "I rode a bike."
          },
          {
            "fr": "Tu as bu du café.",
            "en": "You drank coffee."
          },
          {
            "fr": "Il a vu ce film.",
            "en": "He saw this movie."
          },
          {
            "fr": "Elle a pris le bus.",
            "en": "She took the bus."
          },
          {
            "fr": "Nous avons appris le français.",
            "en": "We learned French."
          },
          {
            "fr": "Vous avez écrit une lettre.",
            "en": "You wrote a letter."
          },
          {
            "fr": "Ils ont lu le livre.",
            "en": "They read the book."
          },
          {
            "fr": "J'ai attendu le train.",
            "en": "I waited for the train."
          }
        ]
      },
      {
        "index": 3,
        "total": 5,
        "focus": "2️⃣ Practice avec ÊTRE — Agreement Applies",
        "phrases": [
          {
            "fr": "Tu as terminé ta réunion.",
            "en": "You finished your meeting."
          },
          {
            "fr": "Elle a voulu partir tôt.",
            "en": "She wanted to leave early."
          },
          {
            "fr": "Nous avons dû étudier.",
            "en": "We had to study."
          },
          {
            "fr": "J'ai perdu mes clés.",
            "en": "I lost my keys."
          },
          {
            "fr": "Je suis allé au théâtre hier.",
            "en": "I went to the theater yesterday. (man)"
          },
          {
            "fr": "Elle est allée à l'école.",
            "en": "She went to school."
          },
          {
            "fr": "Nous sommes allés à Montréal.",
            "en": "We went to Montreal."
          },
          {
            "fr": "Il est venu chez moi.",
            "en": "He came to my place."
          }
        ]
      },
      {
        "index": 4,
        "total": 5,
        "focus": "3️⃣ Mixed Review — Spot the Auxiliary",
        "phrases": [
          {
            "fr": "Elle est venue avec sa sœur.",
            "en": "She came with her sister."
          },
          {
            "fr": "Ils sont venus ensemble.",
            "en": "They came together."
          },
          {
            "fr": "Tu es parti tôt ce matin.",
            "en": "You left early this morning. (man)"
          },
          {
            "fr": "Elles sont parties hier soir.",
            "en": "They left last night."
          },
          {
            "fr": "Il est sorti avec ses amis.",
            "en": "He went out with his friends."
          },
          {
            "fr": "Elle est sortie du bureau à 18h.",
            "en": "She left the office at 6pm."
          },
          {
            "fr": "Nous sommes arrivées en retard.",
            "en": "We arrived late. (girls)"
          },
          {
            "fr": "Elle est entrée dans la salle.",
            "en": "She entered the room."
          }
        ]
      },
      {
        "index": 5,
        "total": 5,
        "focus": "Overall Mastery",
        "phrases": [
          {
            "fr": "Ils sont entrés ensemble.",
            "en": "They entered together."
          },
          {
            "fr": "Nous sommes rentrés tard.",
            "en": "We got home late."
          },
          {
            "fr": "Je suis retourné à Toronto.",
            "en": "I went back to Toronto. (man)"
          },
          {
            "fr": "Elle est retournée chez ses parents.",
            "en": "She went back to her parents' place."
          },
          {
            "fr": "Vous êtes restés à la maison ?",
            "en": "Did you (2 boys) stay home?"
          },
          {
            "fr": "La pomme est tombée de l'arbre.",
            "en": "The apple fell from the tree."
          },
          {
            "fr": "Ils sont montés dans le bus.",
            "en": "They got on the bus."
          },
          {
            "fr": "Nous sommes descendus du train.",
            "en": "We got off the train. (Paul and Léa)"
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Pratique Intensive\" without stopping."
      }
    ]
  },
  "34": {
    "id": 34,
    "level": "A2",
    "title": "L'Imparfait",
    "estMinutes": 30,
    "parts": [
      {
        "index": 1,
        "total": 4,
        "focus": "1️⃣ Formation: Nous-Stem + Endings",
        "phrases": [
          {
            "fr": "je",
            "en": "je mangeais"
          },
          {
            "fr": "tu",
            "en": "tu mangeais"
          },
          {
            "fr": "il / elle",
            "en": "il/elle mangeait"
          },
          {
            "fr": "nous",
            "en": "nous mangions"
          },
          {
            "fr": "vous",
            "en": "vous mangiez"
          },
          {
            "fr": "ils / elles",
            "en": "ils/elles mangeaient"
          },
          {
            "fr": "à cette époque",
            "en": "À cette époque, j'habitais à Strasbourg."
          }
        ]
      },
      {
        "index": 2,
        "total": 4,
        "focus": "2️⃣ The One Irregular Stem: Être · 3️⃣ Worked Examples From the Worksheet",
        "phrases": [
          {
            "fr": "beaucoup / souvent",
            "en": "On se déplaçait beaucoup/souvent."
          },
          {
            "fr": "chaque jour / tous les jours",
            "en": "Nous nous voyions chaque jour/tous les jours."
          },
          {
            "fr": "toutes les semaines / chaque semaine",
            "en": "Il y avait un match toutes les semaines/chaque semaine."
          },
          {
            "fr": "de temps en temps / parfois",
            "en": "On allait de temps en temps/parfois voir un spectacle."
          },
          {
            "fr": "toujours / tout le temps",
            "en": "Il faisait toujours/tout le temps beau."
          },
          {
            "fr": "aimer",
            "en": "tu aimais"
          },
          {
            "fr": "aller",
            "en": "il allait"
          }
        ]
      },
      {
        "index": 3,
        "total": 4,
        "focus": "4️⃣ Habit & Frequency Markers",
        "phrases": [
          {
            "fr": "rendre",
            "en": "je rendais"
          },
          {
            "fr": "habiter",
            "en": "vous habitiez"
          },
          {
            "fr": "écrire",
            "en": "elles écrivaient"
          },
          {
            "fr": "faire",
            "en": "nous faisions"
          },
          {
            "fr": "Quand j'étais petit, j'habitais à Douala.",
            "en": "When I was little, I lived in Douala — a past state + a past habitual situation)"
          },
          {
            "fr": "Tu faisais du sport tous les jours avant ?",
            "en": "Did you use to play sports every day? — habitual)"
          },
          {
            "fr": "Elle avait les cheveux longs quand elle avait 10 ans.",
            "en": "She had long hair when she was 10 — description + state)"
          }
        ]
      },
      {
        "index": 4,
        "total": 4,
        "focus": "5️⃣ Practice: Présent → Imparfait · Overall Mastery",
        "phrases": [
          {
            "fr": "Nous mangions toujours à midi à la cantine.",
            "en": "We always used to eat at noon at the cafeteria — habitual)"
          },
          {
            "fr": "Vous preniez le bus chaque matin ?",
            "en": "Did you used to take the bus every morning? — habitual)"
          },
          {
            "fr": "Ils étaient très fatigués hier soir.",
            "en": "They were very tired last night — a description/state, not a single completed action)"
          },
          {
            "fr": "Il pleuvait quand je suis sorti.",
            "en": "It was raining when I went out — imparfait for the ongoing weather, passé composé for the single action that happened..."
          },
          {
            "fr": "Je regardais la télé quand tu as appelé.",
            "en": "I was watching TV when you called — same pairing: ongoing imparfait action interrupted by a single passé composé action)"
          },
          {
            "fr": "Nous voulions partir mais il faisait trop froid.",
            "en": "We wanted to leave but it was too cold — two simultaneous past states)"
          },
          {
            "fr": "On allait à la plage tous les dimanches.",
            "en": "We used to go to the beach every Sunday — habitual)"
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"L'Imparfait\" without stopping."
      }
    ]
  },
  "41": {
    "id": 41,
    "level": "A2",
    "title": "Narrer au Passé",
    "estMinutes": 35,
    "parts": [
      {
        "index": 1,
        "total": 4,
        "focus": "1️⃣ The Core Pattern: Events vs Background",
        "phrases": [
          {
            "fr": "entendre",
            "en": "j'ai entendu"
          },
          {
            "fr": "être inquiet / inquiète",
            "en": "il était inquiet"
          },
          {
            "fr": "tomber",
            "en": "il est tombé (être-verb)"
          },
          {
            "fr": "dire",
            "en": "il a dit"
          },
          {
            "fr": "chercher",
            "en": "il cherchait"
          },
          {
            "fr": "vouloir",
            "en": "il voulait"
          },
          {
            "fr": "se souvenir",
            "en": "il s'est souvenu"
          },
          {
            "fr": "avoir confiance en quelqu'un",
            "en": "j'ai confiance en toi"
          }
        ]
      },
      {
        "index": 2,
        "total": 4,
        "focus": "2️⃣ New Vocabulary for Narration",
        "phrases": [
          {
            "fr": "laisser",
            "en": "il a laissé"
          },
          {
            "fr": "d'abord",
            "en": "first"
          },
          {
            "fr": "ensuite",
            "en": "next / after that"
          },
          {
            "fr": "puis",
            "en": "then"
          },
          {
            "fr": "après",
            "en": "afterward"
          },
          {
            "fr": "enfin / finalement",
            "en": "finally / in the end"
          },
          {
            "fr": "La mère a dit qu'elle faisait un gâteau à l'ananas pour Alex.",
            "en": "The mother said she was making a pineapple cake for Alex — \"a dit\" = the single act of saying, passé composé; \"faisai..."
          },
          {
            "fr": "Elle a entendu un bruit.",
            "en": "She heard a noise — just one thing that happened, passé composé alone, no imparfait needed)"
          }
        ]
      },
      {
        "index": 3,
        "total": 4,
        "focus": "3️⃣ \udcac Worked Story From Class",
        "phrases": [
          {
            "fr": "Le bruit était très fort.",
            "en": "description — imparfait)"
          },
          {
            "fr": "Il est tombé par terre.",
            "en": "event — passé composé, être-verb)"
          },
          {
            "fr": "Mamie était toujours inquiète.",
            "en": "ongoing emotional state — imparfait)"
          },
          {
            "fr": "Le fils a dit à mamie de ne pas s'inquiéter.",
            "en": "event — passé composé)"
          },
          {
            "fr": "Il a dit que c'était juste un cahier qui est tombé.",
            "en": "reported description + event, together)"
          },
          {
            "fr": "Mamie a demandé ce qu'Alex cherchait.",
            "en": "asked + was looking for — the reporting pattern)"
          },
          {
            "fr": "Alex a expliqué pourquoi il fouillait le sac de mamie.",
            "en": "explained + was rummaging — same pattern)"
          },
          {
            "fr": "Alex voulait acheter quelque chose.",
            "en": "ongoing desire — imparfait)"
          }
        ]
      },
      {
        "index": 4,
        "total": 4,
        "focus": "4️⃣ TCF Speaking Tip: Avoid Repetition, Use Sequencing Connectors · Overall Mastery",
        "phrases": [
          {
            "fr": "Il s'est souvenu que sa mamie avait confiance en lui.",
            "en": "remembered + an ongoing trust — imparfait)"
          },
          {
            "fr": "Il a laissé le sac.",
            "en": "event — passé composé)"
          },
          {
            "fr": "Elle est allée dans sa chambre pour prendre ses lunettes.",
            "en": "event — passé composé, être-verb)"
          },
          {
            "fr": "Il pensait à prendre l'argent, mais...",
            "en": "ongoing internal consideration, cut off by what happens next — imparfait)"
          },
          {
            "fr": "La mère a fait un gâteau. Elle a entendu un bruit. Elle a trouvé Alex. Il a expliqué.",
            "en": "❌ (flat — no sense of sequence, sounds like a list)"
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Narrer au Passé\" without stopping."
      }
    ]
  },
  "42": {
    "id": 42,
    "level": "A2",
    "title": "Le COD",
    "estMinutes": 25,
    "parts": [
      {
        "index": 1,
        "total": 3,
        "focus": "1️⃣ What a COD Is · 2️⃣ How to Find the COD",
        "phrases": [
          {
            "fr": "Elle lit un livre.",
            "en": "un livre"
          },
          {
            "fr": "Nous parlons français.",
            "en": "français"
          },
          {
            "fr": "Il regarde son frère.",
            "en": "son frère"
          },
          {
            "fr": "Tu bois du jus.",
            "en": "du jus"
          },
          {
            "fr": "Il parle avec son ami.",
            "en": "COI (avec), not COD"
          },
          {
            "fr": "Nous parlons de son père.",
            "en": "COI (de), not COD"
          },
          {
            "fr": "Ils sont dans la classe.",
            "en": "no object: a place phrase"
          }
        ]
      },
      {
        "index": 2,
        "total": 3,
        "focus": "3️⃣ What Is NOT a COD · 4️⃣ The COD Pronouns: le / la / les",
        "phrases": [
          {
            "fr": "Je vois Marie.",
            "en": "Je la vois."
          },
          {
            "fr": "Il invite ses amis.",
            "en": "Il les invite."
          },
          {
            "fr": "Paul achète la voiture.",
            "en": "Paul l'achète."
          },
          {
            "fr": "Je ne regarde pas le film.",
            "en": "Je ne le regarde pas."
          },
          {
            "fr": "écouter",
            "en": "Je l'écoute."
          },
          {
            "fr": "regarder",
            "en": "Je la regarde."
          },
          {
            "fr": "attendre",
            "en": "Je les attends."
          }
        ]
      },
      {
        "index": 3,
        "total": 3,
        "focus": "5️⃣ Verbs That Are Direct in French (Not in English) · 6️⃣ Common Mistakes",
        "phrases": [
          {
            "fr": "chercher",
            "en": "Je le cherche."
          },
          {
            "fr": "demander",
            "en": "Je la demande."
          },
          {
            "fr": "Je vois la.",
            "en": "pronoun goes before the verb"
          },
          {
            "fr": "Je la écoute.",
            "en": "la → l' before a vowel"
          },
          {
            "fr": "J'écoute à la musique.",
            "en": "écouter takes no preposition"
          },
          {
            "fr": "Il regarde à son frère.",
            "en": "regarder takes no preposition"
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Le COD\" without stopping."
      }
    ]
  },
  "43": {
    "id": 43,
    "level": "A2",
    "title": "Pronoms Relatifs",
    "estMinutes": 30,
    "parts": [
      {
        "index": 1,
        "total": 3,
        "focus": "1️⃣ QUI — Replaces the Subject",
        "phrases": [
          {
            "fr": "J'ai un ami qui il habite à Paris.",
            "en": "\"Qui\" already IS the subject — never add another subject pronoun after it"
          },
          {
            "fr": "Le livre qui je lis est intéressant.",
            "en": "The book is the object of \"lis\", not the subject — needs \"que\", not \"qui\""
          },
          {
            "fr": "La ville que j'habite.",
            "en": "\"J'habite DANS la ville\" needs a preposition → use \"où\", not \"que\""
          },
          {
            "fr": "J'ai un ami. Mon ami habite à Paris."
          },
          {
            "fr": "J'ai un ami qui habite à Paris."
          },
          {
            "fr": "qui"
          }
        ]
      },
      {
        "index": 2,
        "total": 3,
        "focus": "2️⃣ QUE — Replaces the Direct Object · 3️⃣ OÙ — Replaces a Place or a Time",
        "phrases": [
          {
            "fr": "La fille qui parle est ma soeur."
          },
          {
            "fr": "qu'"
          },
          {
            "fr": "que"
          },
          {
            "fr": "Le livre que je lis est intéressant."
          },
          {
            "fr": "Le film que nous avons vu était drôle."
          },
          {
            "fr": "C'est la ville où j'habite."
          }
        ]
      },
      {
        "index": 3,
        "total": 3,
        "focus": "4️⃣ Two Tricks for Choosing Between Que and Où · Overall Mastery",
        "phrases": [
          {
            "fr": "Le jour où je l'ai rencontré, il pleuvait."
          },
          {
            "fr": "je lis LE LIVRE"
          },
          {
            "fr": "j'habite DANS la ville"
          },
          {
            "fr": "j'habite là"
          },
          {
            "fr": "je lis là"
          },
          {
            "fr": "La ville où j'habite."
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Pronoms Relatifs\" without stopping."
      }
    ]
  },
  "44": {
    "id": 44,
    "level": "A2",
    "title": "Pronoms Y et EN",
    "estMinutes": 30,
    "parts": [
      {
        "index": 1,
        "total": 2,
        "focus": "Pronom Y (Places + 'à + thing')",
        "teachingStyle": "TRIGGER-WORD SORTING — Teach Y as the 'there / about it' magnet that grabs any place (à, en, dans, chez) or 'à + thing' (penser à, participer à).",
        "teachSteps": [
          "Explain in plain English: 'Y' replaces TWO things: (1) any PLACE (à Montréal, au bureau, dans le parc -> 'there') and (2) 'à + a THING' (penser à l'examen -> j'y pense). Put 'y' right BEFORE the verb!",
          "Model 2 sentences slowly and have me repeat: 'Vous allez à Montréal ? Oui, j'y vais.' and 'Je pense à mon projet -> J'y pense.'"
        ],
        "trapAlert": "Warn me in English: Never use 'y' for a person! For 'I think of him', use tonic 'Je pense à lui', NOT 'J'y pense'.",
        "phrases": [
          {
            "en": "Yes, I am going there tomorrow.",
            "fr": "Oui, j'y vais demain."
          },
          {
            "en": "We live there since last year.",
            "fr": "Nous y habitons depuis l'année dernière."
          },
          {
            "en": "I think about it often.",
            "fr": "J'y pense souvent."
          },
          {
            "en": "You (formal) work there every day.",
            "fr": "Vous y travaillez tous les jours."
          },
          {
            "en": "No, I am not going there tonight.",
            "fr": "Non, je n'y vais pas ce soir."
          },
          {
            "en": "We are going to participate in it.",
            "fr": "Nous allons y participer."
          }
        ]
      },
      {
        "index": 2,
        "total": 2,
        "focus": "Pronom EN (Quantities + 'de + thing') + Y vs EN",
        "teachingStyle": "QUANTITY & 'DE' MAGNET — Teach EN for 'du/de la/des + noun', numbers/quantities (j'en ai deux), and 'de + thing' (parler de, avoir besoin de), then contrast Y vs EN.",
        "teachSteps": [
          "Explain in plain English: 'EN' replaces 'de + thing' OR quantities (du café, des amis, beaucoup de travail). Bonus rule: if there is a number (deux, trois, beaucoup), KEEP the number at the end! Example: 'J'ai deux frères -> J'en ai deux.'",
          "Model 2 sentences slowly and have me repeat: 'Vous voulez du café ? Oui, j'en veux.' and 'J'ai besoin de ce livre -> J'en ai besoin.'"
        ],
        "trapAlert": "Warn me in English: With numbers, don't forget 'en'! In English we say 'I have two', but in French you MUST say 'J'en ai deux' (never just 'J'ai deux').",
        "phrases": [
          {
            "en": "Yes, I want some (coffee).",
            "fr": "Oui, j'en veux."
          },
          {
            "en": "I have two of them.",
            "fr": "J'en ai deux."
          },
          {
            "en": "We need it (avoir besoin de).",
            "fr": "Nous en avons besoin."
          },
          {
            "en": "We talk about it often (parler de).",
            "fr": "Nous en parlons souvent."
          },
          {
            "en": "I do not have any.",
            "fr": "Je n'en ai pas."
          },
          {
            "en": "I am coming back from there (venir de).",
            "fr": "J'en viens."
          }
        ],
        "challenge": "Give me 4 rapid-fire questions mixing places (answer with Y) and food/quantities (answer with EN) so I have to pick Y or EN on the spot!"
      }
    ]
  },
  "45": {
    "id": 45,
    "level": "A2",
    "title": "Le COI",
    "estMinutes": 25,
    "parts": [
      {
        "index": 1,
        "total": 3,
        "focus": "1️⃣ What a COI Is · 2️⃣ Common Verbs With à + Person",
        "phrases": [
          {
            "fr": "parler à",
            "en": "to speak to"
          },
          {
            "fr": "téléphoner à",
            "en": "to phone"
          },
          {
            "fr": "répondre à",
            "en": "to answer"
          },
          {
            "fr": "écrire à",
            "en": "to write to"
          },
          {
            "fr": "donner à",
            "en": "to give to"
          },
          {
            "fr": "dire à",
            "en": "to tell"
          },
          {
            "fr": "demander à",
            "en": "to ask (someone)"
          },
          {
            "fr": "montrer à",
            "en": "to show"
          }
        ]
      },
      {
        "index": 2,
        "total": 3,
        "focus": "3️⃣ The COI Pronouns: lui / leur · 4️⃣ Where the Pronoun Goes",
        "phrases": [
          {
            "fr": "envoyer à",
            "en": "to send to"
          },
          {
            "fr": "offrir à",
            "en": "to offer / give a gift to"
          },
          {
            "fr": "me, te, nous, vous",
            "en": "I / you / we / you (pl.)"
          },
          {
            "fr": "lui",
            "en": "him / her (one person)"
          },
          {
            "fr": "leur",
            "en": "them (several people)"
          },
          {
            "fr": "Je lui parle.",
            "en": "Present"
          },
          {
            "fr": "Je ne lui parle pas.",
            "en": "Negative"
          },
          {
            "fr": "Je lui ai parlé.",
            "en": "Passé composé"
          }
        ]
      },
      {
        "index": 3,
        "total": 3,
        "focus": "5️⃣ Careful: People vs Things · 6️⃣ Common Mistakes",
        "phrases": [
          {
            "fr": "Je vais lui parler.",
            "en": "Near future"
          },
          {
            "fr": "Je la téléphone.",
            "en": "téléphoner à → COI → lui"
          },
          {
            "fr": "Nous les parlons.",
            "en": "parler à → COI → leur"
          },
          {
            "fr": "Je lui parle à Marie.",
            "en": "the pronoun already replaces à Marie"
          },
          {
            "fr": "Je lui ai parlée.",
            "en": "no agreement with a COI"
          },
          {
            "fr": "Elle téléphone à sa mère.",
            "en": "téléphoner à qui ? à sa mère."
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Le COI\" without stopping."
      }
    ]
  },
  "46": {
    "id": 46,
    "level": "A2",
    "title": "Adjectifs par Catégorie",
    "estMinutes": 90,
    "parts": [
      {
        "index": 1,
        "total": 5,
        "focus": "1️⃣ \udc64 Personality & Character · 2️⃣ \ude0a Feelings & Emotions",
        "phrases": [
          {
            "fr": "gentil",
            "en": "kind / nice"
          },
          {
            "fr": "méchant",
            "en": "mean / nasty"
          },
          {
            "fr": "sympathique",
            "en": "friendly"
          },
          {
            "fr": "agréable",
            "en": "pleasant"
          },
          {
            "fr": "désagréable",
            "en": "unpleasant"
          },
          {
            "fr": "généreux",
            "en": "generous"
          },
          {
            "fr": "égoïste",
            "en": "selfish"
          },
          {
            "fr": "honnête",
            "en": "honest"
          }
        ]
      },
      {
        "index": 2,
        "total": 5,
        "focus": "5️⃣ \udccf Size & Dimensions · 6️⃣ ⚖️ Quantity",
        "phrases": [
          {
            "fr": "malhonnête",
            "en": "dishonest"
          },
          {
            "fr": "courageux",
            "en": "brave"
          },
          {
            "fr": "timide",
            "en": "shy"
          },
          {
            "fr": "sociable"
          },
          {
            "fr": "calme",
            "en": "calm"
          },
          {
            "fr": "nerveux",
            "en": "nervous"
          },
          {
            "fr": "patient"
          },
          {
            "fr": "impatient"
          }
        ]
      },
      {
        "index": 3,
        "total": 5,
        "focus": "9️⃣ \udf4e Food & Taste · 10️⃣ House & Places",
        "phrases": [
          {
            "fr": "sérieux",
            "en": "serious"
          },
          {
            "fr": "drôle",
            "en": "funny"
          },
          {
            "fr": "intelligent"
          },
          {
            "fr": "stupide",
            "en": "stupid"
          },
          {
            "fr": "créatif",
            "en": "creative"
          },
          {
            "fr": "curieux",
            "en": "curious"
          },
          {
            "fr": "responsable",
            "en": "responsible"
          },
          {
            "fr": "irresponsable",
            "en": "irresponsible"
          }
        ]
      },
      {
        "index": 4,
        "total": 5,
        "focus": "13️⃣ \udcb0 Money & Prices · 14️⃣ \ude97 Transport",
        "phrases": [
          {
            "fr": "ambitieux",
            "en": "ambitious"
          },
          {
            "fr": "paresseux",
            "en": "lazy"
          },
          {
            "fr": "travailleur",
            "en": "hardworking"
          },
          {
            "fr": "heureux",
            "en": "happy"
          },
          {
            "fr": "triste",
            "en": "sad"
          },
          {
            "fr": "content",
            "en": "pleased / happy"
          },
          {
            "fr": "déçu",
            "en": "disappointed"
          },
          {
            "fr": "amoureux",
            "en": "in love"
          }
        ]
      },
      {
        "index": 5,
        "total": 5,
        "focus": "17️⃣ ❤️ Relationships · 18️⃣ ⭐ Evaluation & Opinion",
        "phrases": [
          {
            "fr": "jaloux",
            "en": "jealous"
          },
          {
            "fr": "inquiet",
            "en": "worried"
          },
          {
            "fr": "stressé",
            "en": "stressed"
          },
          {
            "fr": "fatigué",
            "en": "tired"
          },
          {
            "fr": "surpris",
            "en": "surprised"
          },
          {
            "fr": "étonné",
            "en": "amazed / surprised"
          },
          {
            "fr": "énervé",
            "en": "annoyed"
          },
          {
            "fr": "fâché",
            "en": "angry"
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Adjectifs par Catégorie\" without stopping."
      }
    ]
  },
  "48": {
    "id": 48,
    "level": "A2",
    "title": "Choisir le Bon \"What\"",
    "estMinutes": 20,
    "parts": [
      {
        "index": 1,
        "total": 1,
        "focus": "1️⃣ QUOI — End of the Question, or After a Preposition · 2️⃣ QUE / QU' — Before the Verb, Formal, With Inversion",
        "phrases": [
          {
            "fr": "quel",
            "en": "Quel livre ? (What book?)"
          },
          {
            "fr": "quelle",
            "en": "Quelle heure est-il ? (What time is it?)"
          },
          {
            "fr": "quels",
            "en": "Quels films aimes-tu ? (What movies do you like?)"
          },
          {
            "fr": "quelles",
            "en": "Quelles couleurs préfères-tu ? (What colors do you prefer?)"
          },
          {
            "fr": "Quoi fais-tu ?",
            "en": "Quoi never starts a formal inverted question — use que/qu' there"
          },
          {
            "fr": "Quel est-ce que c'est ?",
            "en": "Quel needs a noun right after it; with no specific noun in mind, use qu'est-ce que"
          },
          {
            "fr": "Quel heure est-il ?",
            "en": "\"Heure\" is feminine, so quel must agree: quelle"
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Choisir le Bon \"What\"\" without stopping."
      }
    ]
  },
  "49": {
    "id": 49,
    "level": "A2",
    "title": "Négation — Rien, Personne, Plus",
    "estMinutes": 20,
    "parts": [
      {
        "index": 1,
        "total": 1,
        "focus": "1️⃣ NE...RIEN — Nothing · 2️⃣ NE...PERSONNE — Nobody",
        "phrases": [
          {
            "fr": "Je ne mange pas rien.",
            "en": "Never combine ne...pas with another negative word — use one, not both"
          },
          {
            "fr": "Je n'ai personne vu.",
            "en": "\"Personne\" goes AFTER the past participle in passé composé, unlike rien/pas/jamais"
          },
          {
            "fr": "Je ne fume jamais plus.",
            "en": "Don't stack two negative words — pick the one that matches the meaning"
          },
          {
            "fr": "ne...pas",
            "en": "wraps the auxiliary"
          },
          {
            "fr": "ne...jamais",
            "en": "wraps the auxiliary"
          },
          {
            "fr": "ne...rien",
            "en": "wraps the auxiliary"
          },
          {
            "fr": "ne...plus",
            "en": "wraps the auxiliary"
          },
          {
            "fr": "ne...personne",
            "en": "AFTER the past participle (exception)"
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Négation — Rien, Personne, Plus\" without stopping."
      }
    ]
  },
  "50": {
    "id": 50,
    "level": "A2",
    "title": "Les Souvenirs",
    "estMinutes": 20,
    "parts": [
      {
        "index": 1,
        "total": 2,
        "focus": "1️⃣ Types of Memories · 2️⃣ Qualifying a Memory",
        "phrases": [
          {
            "fr": "un souvenir d'enfance",
            "en": "a childhood memory"
          },
          {
            "fr": "un souvenir d'adolescence",
            "en": "a teenage memory"
          },
          {
            "fr": "un souvenir d'école",
            "en": "a school memory"
          },
          {
            "fr": "un souvenir de famille",
            "en": "a family memory"
          },
          {
            "fr": "un souvenir de jeunesse",
            "en": "a memory of youth"
          },
          {
            "fr": "un souvenir de vacances",
            "en": "a vacation memory"
          },
          {
            "fr": "le bruit",
            "en": "the sound / noise"
          }
        ]
      },
      {
        "index": 2,
        "total": 2,
        "focus": "3️⃣ Talking About Remembering · 4️⃣ The Senses That Trigger a Memory",
        "phrases": [
          {
            "fr": "le chant des oiseaux",
            "en": "birdsong"
          },
          {
            "fr": "le goût / goûter",
            "en": "taste / to taste"
          },
          {
            "fr": "l'odeur (f.)",
            "en": "the smell"
          },
          {
            "fr": "le parfum",
            "en": "the scent / perfume"
          },
          {
            "fr": "regarder",
            "en": "to look at"
          },
          {
            "fr": "Je me souviens du bruit des vagues et de l'odeur de la mer.",
            "en": "I remember the sound of the waves and the smell of the sea.)"
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Les Souvenirs\" without stopping."
      }
    ]
  },
  "51": {
    "id": 51,
    "level": "A2",
    "title": "L'Accord du Participe Passé avec QUE",
    "estMinutes": 25,
    "parts": [
      {
        "index": 1,
        "total": 2,
        "focus": "1️⃣ The Baseline: No Agreement (COD After the Verb) · 2️⃣ The New Rule: COD Before the Verb → Agreement",
        "phrases": [
          {
            "fr": "Les fleurs que j'ai données.",
            "en": "+ -es"
          },
          {
            "fr": "Les filles que j'ai vues.",
            "en": "+ -es"
          },
          {
            "fr": "La photo que tu as prise.",
            "en": "+ -e"
          },
          {
            "fr": "La voiture qu'il a achetée.",
            "en": "+ -e"
          },
          {
            "fr": "La chanson que nous avons entendue.",
            "en": "+ -e (only ONE song — not \"-es\")"
          }
        ]
      },
      {
        "index": 2,
        "total": 2,
        "focus": "3️⃣ Worked Examples From Class · Overall Mastery",
        "phrases": [
          {
            "fr": "Les lettres qu'elle a écrites.",
            "en": "+ -s (base already ends in -e)"
          },
          {
            "fr": "J'ai mangé les pommes que j'ai mangé.",
            "en": "COD before the verb (via que) needs agreement — don't leave the participle bare"
          },
          {
            "fr": "La chanson que nous avons entendues.",
            "en": "\"Chanson\" is singular — agree with the COD's number, not the subject \"nous\""
          },
          {
            "fr": "avoir",
            "en": "In passé composé with , the past participle normally does NOT agree with anything."
          },
          {
            "fr": "J'ai mangé les pommes.",
            "en": "I ate the apples — no agreement; \"les pommes\" comes AFTER the verb, its normal position.)"
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"L'Accord du Participe Passé avec QUE\" without stopping."
      }
    ]
  },
  "52": {
    "id": 52,
    "level": "A2",
    "title": "Les Interjections",
    "estMinutes": 20,
    "parts": [
      {
        "index": 1,
        "total": 2,
        "focus": "1️⃣ Surprise & Astonishment · 2️⃣ Approval & Success",
        "phrases": [
          {
            "fr": "Ah !",
            "en": "Ah ! Je ne m'y attendais pas ! (Oh! I didn't expect that!)"
          },
          {
            "fr": "Oh !",
            "en": "Oh ! C'est magnifique ! (Oh! It's beautiful!)"
          },
          {
            "fr": "Mince !",
            "en": "Mince ! J'ai oublié mon portable. (Oh no! I forgot my phone.)"
          },
          {
            "fr": "Bravo !",
            "en": "Bravo ! Tu as réussi ! (Well done! You succeeded!)"
          },
          {
            "fr": "Super !",
            "en": "Super ! C'est génial ! (Great! That's awesome!)"
          },
          {
            "fr": "D'accord !",
            "en": "D'accord ! Je suis partant. (Okay! I'm in.)"
          },
          {
            "fr": "Youpi !",
            "en": "Youpi ! On part en voyage ! (Yay! We're going on a trip!)"
          },
          {
            "fr": "Non !",
            "en": "Non ! Je ne veux pas. (No! I don't want to.)"
          }
        ]
      },
      {
        "index": 2,
        "total": 2,
        "focus": "3️⃣ Refusal & Discontent · 4️⃣ Other Common Interjections",
        "phrases": [
          {
            "fr": "Tss !",
            "en": "Tss ! Quelle idée ! (Tss! What an idea!)"
          },
          {
            "fr": "Pfff !",
            "en": "Pfff ! C'est toujours pareil ! (Pfff! It's always the same!)"
          },
          {
            "fr": "Bof !",
            "en": "Bof ! Ce n'est pas très intéressant. (Meh! It's not very interesting.)"
          },
          {
            "fr": "Hé !",
            "en": "Hé ! Viens ici ! (Hey! Come here!)"
          },
          {
            "fr": "Eh bien !",
            "en": "Eh bien ! C'est une bonne nouvelle. (Well! That's good news.)"
          },
          {
            "fr": "Ouf !",
            "en": "Ouf ! C'est fini ! (Phew! It's over!)"
          },
          {
            "fr": "Aïe !",
            "en": "Aïe ! Ça fait mal ! (Ouch! It hurts!)"
          },
          {
            "fr": "Chut !",
            "en": "Chut ! Il dort. (Shh! He's sleeping.)"
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Les Interjections\" without stopping."
      }
    ]
  },
  "53": {
    "id": 53,
    "level": "A2",
    "title": "Les Conjonctions de Coordination",
    "estMinutes": 25,
    "parts": [
      {
        "index": 1,
        "total": 2,
        "focus": "1️⃣ The 7 Coordinating Conjunctions: \"Mais Où Est Donc Ornicar ?\" · 2️⃣ Worked Examples, One Per Conjunction",
        "phrases": [
          {
            "fr": "mais",
            "en": "Je veux y aller, mais il pleut. (I want to go, but it's raining.)"
          },
          {
            "fr": "ou",
            "en": "Tu peux rester ou tu peux partir. (You can stay or leave.)"
          },
          {
            "fr": "et",
            "en": "Elle travaille le matin et elle étudie le soir. (She works in the morning and studies in the evening.)"
          },
          {
            "fr": "donc",
            "en": "Il n'est pas venu, donc nous avons commencé sans lui. (He didn't come, so we started without him.)"
          },
          {
            "fr": "or",
            "en": "Elle est gentille, or elle est timide. (She's kind, yet shy.)"
          }
        ]
      },
      {
        "index": 2,
        "total": 2,
        "focus": "3️⃣ Why This Matters for Speaking Exams · Overall Mastery",
        "phrases": [
          {
            "fr": "ni",
            "en": "Je n'ai ni argent, ni temps. (I have neither money nor time.)"
          },
          {
            "fr": "car",
            "en": "Il ne vient pas car il est malade. (He's not coming because he's sick.)"
          },
          {
            "fr": "Car il est malade, il ne vient pas.",
            "en": "Car cannot open a sentence — parce que can, car can't"
          },
          {
            "fr": "Je n'ai pas argent, pas temps.",
            "en": "\"Neither...nor\" needs the paired ne...ni...ni, not pas repeated"
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Les Conjonctions de Coordination\" without stopping."
      }
    ]
  },
  "54": {
    "id": 54,
    "level": "A2",
    "title": "Le Comparatif",
    "estMinutes": 30,
    "parts": [
      {
        "index": 1,
        "total": 1,
        "focus": "1️⃣ The Three Helper Words: The Seesaw · 2️⃣ The Secret: What Are You Comparing?",
        "phrases": [
          {
            "fr": "moins … que",
            "en": "Adverb (how something is done)"
          },
          {
            "fr": "moins que",
            "en": "Verb (an action)"
          },
          {
            "fr": "moins de … que",
            "en": "Noun (something you count)"
          },
          {
            "fr": "Ce gâteau est plus bon.",
            "en": "Bon is irregular for \"more\" — meilleur, never \"plus bon\""
          },
          {
            "fr": "Elle chante plus bien.",
            "en": "Bien is irregular for \"more\" — mieux, never \"plus bien\""
          },
          {
            "fr": "Elle mange aussi que moi.",
            "en": "Verbs use autant for equality, not aussi"
          },
          {
            "fr": "Il y a plus chambres que chez nous.",
            "en": "Nouns always need \"de\" after plus/moins/autant"
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Le Comparatif\" without stopping."
      }
    ]
  },
  "55": {
    "id": 55,
    "level": "A2",
    "title": "Conjonctions de Subordination",
    "estMinutes": 20,
    "parts": [
      {
        "index": 1,
        "total": 2,
        "focus": "1️⃣ What a Subordinating Conjunction Does · 2️⃣ All 13, With a Worked Example Each",
        "phrases": [
          {
            "fr": "que",
            "en": "Je pense que tu as raison."
          },
          {
            "fr": "si",
            "en": "Je ne viens pas si tu n'es pas là."
          },
          {
            "fr": "quand",
            "en": "Je t'appelle quand j'arrive."
          },
          {
            "fr": "lorsque",
            "en": "Il est parti lorsque la réunion a commencé."
          },
          {
            "fr": "parce que",
            "en": "Je reste à la maison parce qu'il pleut."
          },
          {
            "fr": "comme",
            "en": "Elle travaille comme elle aime."
          },
          {
            "fr": "bien que",
            "en": "Bien qu'il soit fatigué, il continue."
          }
        ]
      },
      {
        "index": 2,
        "total": 2,
        "focus": "3️⃣ The Same-Subject Shortcut: Pour/Afin + Infinitive · 4️⃣ A Preview of the Subjunctive",
        "phrases": [
          {
            "fr": "après que",
            "en": "Après qu'il a fini ses devoirs, il sort."
          },
          {
            "fr": "avant que",
            "en": "Avant que tu arrives, je serai parti."
          },
          {
            "fr": "pour que",
            "en": "Il étudie pour réussir. (same-subject shortcut, see below)"
          },
          {
            "fr": "afin que",
            "en": "Je prends soin de moi afin d'être en bonne santé."
          },
          {
            "fr": "jusqu'à ce que",
            "en": "Il a attendu jusqu'à ce que le bus arrive."
          },
          {
            "fr": "tant que",
            "en": "Tant qu'il y a de la vie, il y a de l'espoir."
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Conjonctions de Subordination\" without stopping."
      }
    ]
  },
  "56": {
    "id": 56,
    "level": "A2",
    "title": "Description d'Images",
    "estMinutes": 30,
    "parts": [
      {
        "index": 1,
        "total": 4,
        "focus": "1️⃣ À la Plage (At the Beach)",
        "phrases": [
          {
            "fr": "il fait beau",
            "en": "the weather is nice"
          },
          {
            "fr": "il y a du soleil",
            "en": "it's sunny"
          },
          {
            "fr": "ils sont assis",
            "en": "they are sitting"
          },
          {
            "fr": "ils discutent et rient",
            "en": "they are chatting and laughing"
          },
          {
            "fr": "ils écoutent de la musique",
            "en": "they are listening to music"
          },
          {
            "fr": "ils profitent de leurs vacances",
            "en": "they are enjoying their vacation"
          },
          {
            "fr": "une glacière",
            "en": "a cooler / icebox"
          }
        ]
      },
      {
        "index": 2,
        "total": 4,
        "focus": "2️⃣ À l'Hôpital (At the Hospital) · 3️⃣ Les Études (Studying)",
        "phrases": [
          {
            "fr": "une patiente",
            "en": "a patient (feminine)"
          },
          {
            "fr": "elle récupère de sa maladie",
            "en": "she is recovering from her illness"
          },
          {
            "fr": "elle est sous perfusion",
            "en": "she is on a drip / IV"
          },
          {
            "fr": "elle est allongée dans un lit",
            "en": "she is lying down in a bed"
          },
          {
            "fr": "une infirmière",
            "en": "a nurse"
          },
          {
            "fr": "une blouse bleue",
            "en": "a blue smock / gown"
          },
          {
            "fr": "un appareil médical",
            "en": "a medical device"
          }
        ]
      },
      {
        "index": 3,
        "total": 4,
        "focus": "4️⃣ Clarifications From Class",
        "phrases": [
          {
            "fr": "la patiente est souriante",
            "en": "the patient is smiling"
          },
          {
            "fr": "un cahier",
            "en": "a notebook / exercise book"
          },
          {
            "fr": "une lampe d'étude",
            "en": "a study lamp"
          },
          {
            "fr": "une étagère",
            "en": "a shelf"
          },
          {
            "fr": "une étagère à livres",
            "en": "a bookshelf (more precise)"
          },
          {
            "fr": "il cherche des informations sur Internet",
            "en": "he is looking for information on the Internet"
          },
          {
            "fr": "il est concentré",
            "en": "he is concentrated / focused"
          }
        ]
      },
      {
        "index": 4,
        "total": 4,
        "focus": "5️⃣ Practice: Describe a New Scene · Overall Mastery",
        "phrases": [
          {
            "fr": "il va réussir ses études",
            "en": "he is going to succeed in his studies"
          },
          {
            "fr": "sentir",
            "en": "two meanings: to feel (reflexive — elle se sent mieux , she feels better) OR to smell (NOT reflexive — il sent bon , ..."
          },
          {
            "fr": "goûter",
            "en": "to taste (verb); le goût = the taste (noun)"
          },
          {
            "fr": "concentré",
            "en": "used as an adjective, agrees like any other: il est concentré / elle est concentrée"
          },
          {
            "fr": "étagère vs. étage",
            "en": "une étagère = a shelf; un étage = a floor/level of a building — easy to confuse since they look similar"
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Description d'Images\" without stopping."
      }
    ]
  },
  "57": {
    "id": 57,
    "level": "A2",
    "title": "Le Plus-que-parfait",
    "estMinutes": 30,
    "parts": [
      {
        "index": 1,
        "total": 2,
        "focus": "1️⃣ What Is the Plus-que-parfait? · 2️⃣ Formation: Avoir/Être in the Imparfait + Past Participle",
        "phrases": [
          {
            "fr": "j'avais",
            "en": "j'étais"
          },
          {
            "fr": "tu avais",
            "en": "tu étais"
          },
          {
            "fr": "il/elle/on avait",
            "en": "il/elle/on était"
          },
          {
            "fr": "nous avions",
            "en": "nous étions"
          },
          {
            "fr": "vous aviez",
            "en": "vous étiez"
          },
          {
            "fr": "ils/elles avaient",
            "en": "ils/elles étaient"
          },
          {
            "fr": "j'avais allé",
            "en": "Aller is a movement verb — needs être, not avoir"
          }
        ]
      },
      {
        "index": 2,
        "total": 2,
        "focus": "5️⃣ Negation & Past Participle Agreement · 6️⃣ Plus-que-parfait vs Passé Composé vs Imparfait",
        "phrases": [
          {
            "fr": "j'ai fini",
            "en": "Plus-que-parfait always needs a second, later past action to be \"before\""
          },
          {
            "fr": "je me réveille",
            "en": "je m'étais réveillé(e) — I had woken up"
          },
          {
            "fr": "elle se prépare",
            "en": "elle s'était préparée — she had gotten ready"
          },
          {
            "fr": "nous nous rencontrons",
            "en": "nous nous étions rencontrés — we had met"
          },
          {
            "fr": "Je n'avais jamais voyagé en avion avant ce jour-là.",
            "en": "I had never traveled by plane before that day."
          },
          {
            "fr": "est-ce que",
            "en": "Same two methods as passé composé: (no word-order change) or inversion (auxiliary and subject swap)."
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Le Plus-que-parfait\" without stopping."
      }
    ]
  },
  "58": {
    "id": 58,
    "level": "A2",
    "title": "Le Subjonctif",
    "estMinutes": 40,
    "parts": [
      {
        "index": 1,
        "total": 2,
        "focus": "1️⃣ What Is the Subjonctif? · 2️⃣ Formation: Present Subjunctive",
        "phrases": [
          {
            "fr": "il est certain que, il est évident que, il est vrai que, il paraît que",
            "en": "il faut que, bien que, pour que, je doute que, je veux que"
          },
          {
            "fr": "Il faut que tu fais tes devoirs.",
            "en": "\"il faut que\" triggers subjonctif, not the indicative \"fais\""
          },
          {
            "fr": "Je veux qu'il vient.",
            "en": "\"vouloir que\" triggers subjonctif"
          },
          {
            "fr": "Bien qu'elle est malade, elle travaille.",
            "en": "\"bien que\" always triggers subjonctif"
          },
          {
            "fr": "J'espère qu'il vienne.",
            "en": "espérer que is an exception — it takes the indicative, not subjonctif"
          },
          {
            "fr": "Je suis sûr qu'il ait raison.",
            "en": "Certainty (être sûr que, affirmative) takes indicatif; only the negative/doubt form takes subjonctif"
          }
        ]
      },
      {
        "index": 2,
        "total": 2,
        "focus": "5️⃣ Conjunctions Followed by the Subjunctive · 6️⃣ Indicatif ou Subjonctif?",
        "phrases": [
          {
            "fr": "vouloir que, souhaiter que, préférer que, aimer que, demander que, exiger que, ordonner que",
            "en": "Expressions: ."
          },
          {
            "fr": "il faut que, il est nécessaire que, il est essentiel que, il est important que, il vaut mieux que",
            "en": "Expressions: ."
          },
          {
            "fr": "être heureux/triste/surpris/déçu que, regretter que, avoir peur que, être étonné que",
            "en": "Expressions: ."
          },
          {
            "fr": "douter que, ne pas être sûr/certain que, il est possible que, il se peut que, il est peu probable que",
            "en": "Expressions: ."
          },
          {
            "fr": "il est dommage que, il est bon que, il est étrange que, il est regrettable que",
            "en": "Expressions: ."
          },
          {
            "fr": "Il est dommage que tu ne restes pas.",
            "en": "It's a pity that you aren't staying."
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Le Subjonctif\" without stopping."
      }
    ]
  },
  "59": {
    "id": 59,
    "level": "A2",
    "title": "Le Gérondif",
    "estMinutes": 20,
    "parts": [
      {
        "index": 1,
        "total": 3,
        "focus": "Gérondif: En + Present Participle · How to Form the Present Participle",
        "phrases": [
          {
            "fr": "Tu peux apprendre du vocabulaire en lisant chaque jour.",
            "en": "Manner/means — \"by\""
          },
          {
            "fr": "En prenant le train de 8 heures, tu arriveras à temps.",
            "en": "Condition — \"if/by\""
          },
          {
            "fr": "En voyant la police, le voleur a pris la fuite.",
            "en": "Cause/explanation — \"because/as\""
          },
          {
            "fr": "Il a amélioré son anglais en parlant avec ses collègues.",
            "en": "He improved his English by speaking with his colleagues."
          },
          {
            "fr": "nous"
          },
          {
            "fr": "être → étant"
          }
        ]
      },
      {
        "index": 2,
        "total": 3,
        "focus": "Gérondif: A Second Use — Explaining a Cause or Reason · Gérondif: More Uses — Manner, Means & Condition",
        "phrases": [
          {
            "fr": "avoir → ayant"
          },
          {
            "fr": "savoir → sachant"
          },
          {
            "fr": "en"
          },
          {
            "fr": "pendant que"
          },
          {
            "fr": "Je parle pendant que mon ami joue."
          },
          {
            "fr": "en parlant"
          }
        ]
      },
      {
        "index": 3,
        "total": 3,
        "focus": "Gérondif vs Participe Présent · Overall Mastery",
        "phrases": [
          {
            "fr": "Les personnes parlant français peuvent participer."
          },
          {
            "fr": "Elle a appris en pratiquant."
          },
          {
            "fr": "Les élèves parlant français sont ici."
          },
          {
            "fr": "en faisant"
          },
          {
            "fr": "en travaillant"
          },
          {
            "fr": "travailler"
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Le Gérondif\" without stopping."
      }
    ]
  },
  "60": {
    "id": 60,
    "level": "A2",
    "title": "Le Conditionnel",
    "estMinutes": 45,
    "parts": [
      {
        "index": 1,
        "total": 3,
        "focus": "Polite Requests & Wishes (je voudrais, pourriez-vous, j'aimerais)",
        "teachingStyle": "POLITE CANADIAN CONVERSATION — Teach Conditionnel as the magic politeness upgrade (future stem + imparfait ending: -ais, -ais, -ait, -ions, -iez, -aient) for real service & TEF phone calls.",
        "teachSteps": [
          "Explain in plain English: Conditionnel means 'would / could / should'. Easy recipe: take the EXACT same stem as Futur Simple (voudr-, pourr-, aimer-) and add Imparfait endings (-ais, -ais, -ait, -ions, -iez, -aient).",
          "In Canada and on TEF/TCF, saying 'Je voudrais' (I would like) and 'Pourriez-vous...' (Could you...) scores way higher than blunt present tense.",
          "Model 2 sentences slowly and have me repeat: 'Bonjour, je voudrais des renseignements, s'il vous plaît.' and 'Pourriez-vous répéter la question ?'"
        ],
        "trapAlert": "Warn me in English: Watch the ending sound! je voudrais ends in an open 'eh' sound (like 'ay' in play), NOT 'ai'.",
        "phrases": [
          {
            "en": "Hello, I would like some information, please.",
            "fr": "Bonjour, je voudrais des renseignements, s'il vous plaît."
          },
          {
            "en": "Could you (formal) repeat the question?",
            "fr": "Pourriez-vous répéter la question ?"
          },
          {
            "en": "I would like to book a table for two.",
            "fr": "J'aimerais réserver une table pour deux."
          },
          {
            "en": "Could we meet tomorrow afternoon?",
            "fr": "Pourrions-nous nous rencontrer demain après-midi ?"
          },
          {
            "en": "Would you (formal) have a brochure?",
            "fr": "Auriez-vous une brochure ?"
          },
          {
            "en": "It would be very kind of you.",
            "fr": "Ce serait très gentil de votre part."
          }
        ]
      },
      {
        "index": 2,
        "total": 3,
        "focus": "Giving Advice with Devoir & Pouvoir (vous devriez, tu pourrais)",
        "teachingStyle": "FRIENDLY ADVISOR — Practice giving warm, natural advice using devr- (should) and pourr- (could), essential for TEF Section B.",
        "teachSteps": [
          "Explain in plain English: To say 'should', use devoir -> stem devr- + conditional ending (je devrais, tu devrais, vous devriez). To say 'could', use pourr- (vous pourriez).",
          "Model 2 sentences slowly and have me repeat: 'Vous devriez essayer ce cours.' (You should try this class.) and 'À votre place, je prendrais le train.' (In your place, I would take the train.)"
        ],
        "trapAlert": "Warn me in English: 'À votre place' (In your place) + Conditionnel is a golden TEF/TCF phrase — always follow it with a -rais verb!",
        "phrases": [
          {
            "en": "You (formal) should try this course.",
            "fr": "Vous devriez essayer ce cours."
          },
          {
            "en": "In your place, I would take the train.",
            "fr": "À votre place, je prendrais le train."
          },
          {
            "en": "We should practice French every day.",
            "fr": "Nous devrions pratiquer le français tous les jours."
          },
          {
            "en": "You (formal) could call the office tomorrow.",
            "fr": "Vous pourriez appeler le bureau demain."
          },
          {
            "en": "I would not buy that car.",
            "fr": "Je n'achèterais pas cette voiture."
          },
          {
            "en": "That would be a better idea.",
            "fr": "Ce serait une meilleure idée."
          }
        ]
      },
      {
        "index": 3,
        "total": 3,
        "focus": "Hypothetical 'Si + Imparfait -> Conditionnel'",
        "teachingStyle": "DREAM & IMAGINE CONTRAST — Build 'If I had..., I would...' sentences step-by-step so the tense pair becomes automatic.",
        "teachSteps": [
          "Explain in plain English: For imaginary 'if' situations, ALWAYS pair: Si + Imparfait (the 'if' half) -> Conditionnel (the 'would' half). Example: If I had money, I would travel.",
          "Model 2 sentences slowly and have me repeat: 'Si j'avais plus de temps, je voyagerais.' and 'Si nous habitions près du travail, nous irions à pied.'"
        ],
        "trapAlert": "Warn me in English: NEVER put Conditionnel right after 'si'! Say 'Si j'avais' (Imparfait), NEVER 'Si j'aurais'.",
        "phrases": [
          {
            "en": "If I had more time, I would travel.",
            "fr": "Si j'avais plus de temps, je voyagerais."
          },
          {
            "en": "If I were rich, I would buy a house.",
            "fr": "Si j'étais riche, j'achèterais une maison."
          },
          {
            "en": "If we lived near work, we would walk.",
            "fr": "Si nous habitions près du travail, nous irions à pied."
          },
          {
            "en": "If you (formal) came with us, it would be fun.",
            "fr": "Si vous veniez avec nous, ce serait amusant."
          },
          {
            "en": "If I could, I would learn three languages.",
            "fr": "Si je pouvais, j'apprendrais trois langues."
          }
        ],
        "challenge": "Ask me in English: 'Imagine you won a free week off work. Tell me in 45 seconds what you would do, starting with Si j'avais une semaine libre...'"
      }
    ]
  },
  "61": {
    "id": 61,
    "level": "A2",
    "title": "Le Pluriel des Noms",
    "estMinutes": 25,
    "parts": [
      {
        "index": 1,
        "total": 2,
        "focus": "1️⃣ General Rule + Nouns That Don't Change · 2️⃣ -al → -aux and -ail",
        "phrases": [
          {
            "fr": "un coffre-fort",
            "en": "des coffres-forts"
          },
          {
            "fr": "un arc-en-ciel",
            "en": "des arcs-en-ciel"
          },
          {
            "fr": "un porte-monnaie",
            "en": "des porte-monnaie"
          },
          {
            "fr": "un porte-parole",
            "en": "des porte-parole"
          },
          {
            "fr": "le livre",
            "en": "la livre — pound (weight)"
          },
          {
            "fr": "le tour",
            "en": "la tour — tower"
          },
          {
            "fr": "le poste",
            "en": "la poste — post office"
          },
          {
            "fr": "le voile",
            "en": "la voile — sail"
          }
        ]
      },
      {
        "index": 2,
        "total": 2,
        "focus": "4️⃣ Compound Nouns · 5️⃣ Gender Can Change the Meaning",
        "phrases": [
          {
            "fr": "le mémoire",
            "en": "la mémoire — memory"
          },
          {
            "fr": "un ami → une amie",
            "en": "+ -e"
          },
          {
            "fr": "un musicien → une musicienne",
            "en": "-ien → -ienne"
          },
          {
            "fr": "un vendeur → une vendeuse",
            "en": "-eur → -euse"
          },
          {
            "fr": "un acteur → une actrice",
            "en": "-teur → -trice"
          },
          {
            "fr": "un sportif → une sportive",
            "en": "-if → -ive"
          },
          {
            "fr": "un boulanger → une boulangère",
            "en": "-er → -ère"
          },
          {
            "fr": "un homme → une femme · un frère → une sœur",
            "en": "Irregular"
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Le Pluriel des Noms\" without stopping."
      }
    ]
  },
  "62": {
    "id": 62,
    "level": "A2",
    "title": "Les Pronoms — Vue d'Ensemble",
    "estMinutes": 40,
    "parts": [
      {
        "index": 1,
        "total": 3,
        "focus": "Direct Objects (le, la, les) — Stop Repeating Nouns!",
        "teachingStyle": "SWAP-THE-NOUN GAME — Say a full sentence with a noun, then coach me to replace the noun with le / la / les BEFORE the verb.",
        "teachSteps": [
          "Explain in plain English: Direct object pronouns (le = him/it masc, la = her/it fem, l' before vowel, les = them) replace a noun with NO preposition (no à/de). In French, they jump BEFORE the verb!",
          "Model 2 swaps slowly and have me repeat: 'Je vois le film -> Je le vois.' and 'Nous regardons la télé -> Nous la regardons.'"
        ],
        "trapAlert": "Warn me in English: Don't put le/la/les after the verb like English! Say 'Je le connais' (I him know), NEVER 'Je connais le'.",
        "phrases": [
          {
            "en": "I see him every day.",
            "fr": "Je le vois tous les jours."
          },
          {
            "en": "I know her well.",
            "fr": "Je la connais bien."
          },
          {
            "en": "We love them.",
            "fr": "Nous les aimons."
          },
          {
            "en": "I understand it (the lesson — feminine).",
            "fr": "Je la comprends."
          },
          {
            "en": "You (formal) do not buy it (the book — masculine).",
            "fr": "Vous ne l'achetez pas."
          },
          {
            "en": "I am going to read them tonight.",
            "fr": "Je vais les lire ce soir."
          }
        ]
      },
      {
        "index": 2,
        "total": 3,
        "focus": "Indirect Objects (lui, leur) — Talking TO People",
        "teachingStyle": "THE 'À + PERSON' DETECTOR — Train my ear to spot verbs that take 'à + person' (parler à, téléphoner à, donner à) and swap them with lui (to him/her) or leur (to them).",
        "teachSteps": [
          "Explain in plain English: When a verb uses 'à + a PERSON' (talk to, call to, write to, give to), use 'lui' for ONE person (both him AND her!) and 'leur' for plural (to them). Again, put it BEFORE the verb.",
          "Model 2 sentences slowly and have me repeat: 'Je parle à Marie -> Je lui parle.' and 'Nous écrivons à nos parents -> Nous leur écrivons.'"
        ],
        "trapAlert": "Warn me in English: 'lui' means BOTH 'to him' AND 'to her'! Never say 'Je la parle' — always 'Je lui parle'.",
        "phrases": [
          {
            "en": "I speak to her every week.",
            "fr": "Je lui parle chaque semaine."
          },
          {
            "en": "We call him tonight.",
            "fr": "Nous lui téléphonons ce soir."
          },
          {
            "en": "I write to them often.",
            "fr": "Je leur écris souvent."
          },
          {
            "en": "You (formal) give him the document.",
            "fr": "Vous lui donnez le document."
          },
          {
            "en": "She answers them politely.",
            "fr": "Elle leur répond poliment."
          },
          {
            "en": "I do not tell him everything.",
            "fr": "Je ne lui dis pas tout."
          }
        ]
      },
      {
        "index": 3,
        "total": 3,
        "focus": "Tonic Pronouns (moi, toi, lui, elle, eux) + Mixed Choice",
        "teachingStyle": "QUICK-DECISION COACH — Teach tonic pronouns after prepositions (avec moi, chez lui, pour eux) and mix le/la/lui/leur so I choose fast in real speech.",
        "teachSteps": [
          "Explain in plain English: After prepositions like avec, pour, chez, sans, use Tonic Pronouns: moi, toi, lui, elle, nous, vous, eux (masc plural), elles (fem plural).",
          "Model 2 sentences slowly and have me repeat: 'Venez avec moi.' and 'Nous allons chez eux ce soir.'"
        ],
        "trapAlert": "Warn me in English: For 'with them' (masculine/mixed), say 'avec eux', NOT 'avec ils' or 'avec leur'.",
        "phrases": [
          {
            "en": "Come (formal) with me.",
            "fr": "Venez avec moi."
          },
          {
            "en": "We are going to their place tonight.",
            "fr": "Nous allons chez eux ce soir."
          },
          {
            "en": "This gift is for her.",
            "fr": "Ce cadeau est pour elle."
          },
          {
            "en": "I see him and I speak to him.",
            "fr": "Je le vois et je lui parle."
          },
          {
            "en": "I know them and I write to them.",
            "fr": "Je les connais et je leur écris."
          }
        ],
        "challenge": "Ask me 4 quick English questions in a row where I must answer with a pronoun (le, la, lui, leur, or eux) without repeating the noun!"
      }
    ]
  },
  "63": {
    "id": 63,
    "level": "A2",
    "title": "Les Pronoms Possessifs",
    "estMinutes": 35,
    "parts": [
      {
        "index": 1,
        "total": 5,
        "focus": "1️⃣ What It Does · 2️⃣ All the Forms",
        "phrases": [
          {
            "fr": "le mien",
            "en": "je"
          },
          {
            "fr": "le tien",
            "en": "tu"
          },
          {
            "fr": "le sien",
            "en": "il / elle / on"
          },
          {
            "fr": "le nôtre",
            "en": "nous"
          },
          {
            "fr": "le vôtre",
            "en": "vous"
          },
          {
            "fr": "le leur",
            "en": "ils / elles"
          },
          {
            "fr": "à toi ?",
            "en": "mien"
          },
          {
            "fr": "à Pierre / à Lisa ?",
            "en": "sien"
          }
        ]
      },
      {
        "index": 2,
        "total": 5,
        "focus": "6️⃣ Spelling Rules · 7️⃣ With à and de: the Articles Merge",
        "phrases": [
          {
            "fr": "à Cyril et Delphine ?",
            "en": "leur"
          },
          {
            "fr": "à Léa et toi ?",
            "en": "nôtre"
          },
          {
            "fr": "au mien",
            "en": "à + le mien"
          },
          {
            "fr": "aux miens",
            "en": "à + les miens"
          },
          {
            "fr": "du mien",
            "en": "de + le mien"
          },
          {
            "fr": "des miens",
            "en": "de + les miens"
          },
          {
            "fr": "à la mienne · de la mienne",
            "en": "à / de + la mienne"
          },
          {
            "fr": "ces sont",
            "en": "ces only goes before a noun"
          }
        ]
      },
      {
        "index": 3,
        "total": 5,
        "focus": "2️⃣ 2nd Group (-IR, regular) · 3️⃣ 3rd Group (-RE)",
        "phrases": [
          {
            "fr": "la leurs",
            "en": "singular object → no -s"
          },
          {
            "fr": "les nôtre",
            "en": "plural object → add -s"
          },
          {
            "fr": "la mien",
            "en": "feminine → add -e"
          },
          {
            "fr": "le tien (for Pierre)",
            "en": "tien = you; Pierre → sien"
          },
          {
            "fr": "les leurs (for Léa et toi)",
            "en": "Léa et toi = nous"
          },
          {
            "fr": "leur (for Pierre / Lisa)",
            "en": "one person → sien, not leur"
          },
          {
            "fr": "je mange",
            "en": "Je"
          },
          {
            "fr": "tu manges",
            "en": "Tu"
          }
        ]
      },
      {
        "index": 4,
        "total": 5,
        "focus": "Possessive Adjectives — Masculine Singular Reference · C'est vs Il/Elle Est Reference Table",
        "phrases": [
          {
            "fr": "il mange",
            "en": "Il / Elle"
          },
          {
            "fr": "nous mangeons",
            "en": "Nous"
          },
          {
            "fr": "vous mangez",
            "en": "Vous"
          },
          {
            "fr": "ils mangent",
            "en": "Ils / Elles"
          },
          {
            "fr": "je finis",
            "en": "Je"
          },
          {
            "fr": "tu finis",
            "en": "Tu"
          },
          {
            "fr": "il finit",
            "en": "Il / Elle"
          },
          {
            "fr": "nous finissons",
            "en": "Nous"
          }
        ]
      },
      {
        "index": 5,
        "total": 5,
        "focus": "\ude80 QUICK REVISION CHEAT SHEET · \ude80 QUICK REVISION CHEAT SHEET",
        "phrases": [
          {
            "fr": "vous finissez",
            "en": "Vous"
          },
          {
            "fr": "ils finissent",
            "en": "Ils / Elles"
          },
          {
            "fr": "j'attends",
            "en": "Je"
          },
          {
            "fr": "tu attends",
            "en": "Tu"
          },
          {
            "fr": "il attend",
            "en": "Il / Elle"
          },
          {
            "fr": "nous attendons",
            "en": "Nous"
          },
          {
            "fr": "vous attendez",
            "en": "Vous"
          },
          {
            "fr": "ils attendent",
            "en": "Ils / Elles"
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Les Pronoms Possessifs\" without stopping."
      }
    ]
  },
  "66": {
    "id": 66,
    "level": "A2",
    "title": "COD vs COI",
    "estMinutes": 25,
    "parts": [
      {
        "index": 1,
        "total": 2,
        "focus": "1️⃣ The One Test: Is There a Preposition? · 2️⃣ The Pronouns Side by Side",
        "phrases": [
          {
            "fr": "Je vois Marie.",
            "en": "Example"
          },
          {
            "fr": "le",
            "en": "3rd singular, masculine"
          },
          {
            "fr": "la",
            "en": "3rd singular, feminine"
          },
          {
            "fr": "les",
            "en": "3rd plural"
          },
          {
            "fr": "Je parle français.",
            "en": "Je le parle."
          },
          {
            "fr": "Je parle à mon ami.",
            "en": "Je lui parle."
          },
          {
            "fr": "écouter, regarder, attendre, chercher, aimer, voir",
            "en": "parler à, téléphoner à, répondre à, écrire à, donner à, dire à"
          }
        ]
      },
      {
        "index": 2,
        "total": 2,
        "focus": "4️⃣ Verbs That Trick You · 5️⃣ Both Together, and the Participle",
        "phrases": [
          {
            "fr": "Je l'écoute. (listen to him)",
            "en": "Je lui téléphone. (phone him)"
          },
          {
            "fr": "Je les attends. (wait for them)",
            "en": "Je leur réponds. (answer them)"
          },
          {
            "fr": "Elle la téléphone.",
            "en": "téléphoner à → COI"
          },
          {
            "fr": "Nous les parlons.",
            "en": "parler à → COI"
          },
          {
            "fr": "Je lui regarde.",
            "en": "regarder → COD"
          },
          {
            "fr": "Je lui écoute.",
            "en": "écouter → COD"
          },
          {
            "fr": "Je lui ai parlée.",
            "en": "COI → no agreement"
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"COD vs COI\" without stopping."
      }
    ]
  },
  "67": {
    "id": 67,
    "level": "A2",
    "title": "Speaking: Convince a Friend",
    "estMinutes": 40,
    "parts": [
      {
        "index": 1,
        "total": 4,
        "focus": "1️⃣ Introducing Yourself: Answer with the Question's Words · 2️⃣ The Exam Task: Convince Your Friend",
        "phrases": [
          {
            "fr": "Quel âge as-tu ?",
            "en": "J'ai … ans."
          },
          {
            "fr": "Quelle est ta profession ?",
            "en": "Je suis ingénieur."
          },
          {
            "fr": "Où habites-tu ? / Tu vis où ?",
            "en": "J'habite à Toronto, au Canada."
          },
          {
            "fr": "Tu vis seul ou avec quelqu’un ?",
            "en": "Je vis avec ma famille."
          },
          {
            "fr": "Quelles langues parles-tu ?",
            "en": "Je parle anglais et français."
          },
          {
            "fr": "Quelle est ta nationalité ?",
            "en": "Ma nationalité est indienne. / Je viens de l’Inde."
          },
          {
            "fr": "Quel est ton plat préféré ?",
            "en": "Mon plat préféré est le biryani. / Je préfère le biryani au poulet."
          },
          {
            "fr": "acheter / vendre",
            "en": "to buy / to sell"
          }
        ]
      },
      {
        "index": 2,
        "total": 4,
        "focus": "3️⃣ The 4 Steps to Convince · 4️⃣ Polite Requests: Can You vs Could You",
        "phrases": [
          {
            "fr": "dépenser / économiser",
            "en": "to spend / to save"
          },
          {
            "fr": "consommer",
            "en": "to consume"
          },
          {
            "fr": "un produit neuf / d’occasion",
            "en": "a new / second-hand product"
          },
          {
            "fr": "en promotion · une réduction",
            "en": "on sale · a discount"
          },
          {
            "fr": "négocier le prix",
            "en": "to negotiate the price"
          },
          {
            "fr": "payer en espèces / par carte",
            "en": "to pay in cash / by card"
          },
          {
            "fr": "la marque · la taille · la couleur",
            "en": "brand · size · colour"
          },
          {
            "fr": "emprunter / louer",
            "en": "to borrow / to rent"
          }
        ]
      },
      {
        "index": 3,
        "total": 4,
        "focus": "5️⃣ Shopping and Consumption · 6️⃣ Body and Health",
        "phrases": [
          {
            "fr": "la livraison gratuite",
            "en": "free delivery"
          },
          {
            "fr": "le gaspillage",
            "en": "waste"
          },
          {
            "fr": "avoir mal au dos / au cou / à l’épaule",
            "en": "back / neck / shoulder pain"
          },
          {
            "fr": "les courbatures",
            "en": "muscle soreness"
          },
          {
            "fr": "le genou · la cheville · le pied",
            "en": "knee · ankle · foot"
          },
          {
            "fr": "manquer de sommeil · bâiller",
            "en": "to lack sleep · to yawn"
          },
          {
            "fr": "s’endormir · se réveiller",
            "en": "to fall asleep · to wake up"
          },
          {
            "fr": "faire une sieste · s’étirer",
            "en": "to take a nap · to stretch"
          }
        ]
      },
      {
        "index": 4,
        "total": 4,
        "focus": "7️⃣ Liaison: Mandatory, Optional, Forbidden · Overall Mastery",
        "phrases": [
          {
            "fr": "le rythme cardiaque · la respiration",
            "en": "heart rate · breathing"
          },
          {
            "fr": "soulager la douleur",
            "en": "to relieve the pain"
          },
          {
            "fr": "Pourrais-tu m'apporter mon stylo ?",
            "en": "Could you bring me my pen?"
          },
          {
            "fr": "Je voudrais acheter un réfrigérateur. Est-ce que je peux négocier ?",
            "en": "I would like to buy a fridge. Can I negotiate?"
          },
          {
            "fr": "Tu as l'air fatigué. Tu devrais te reposer.",
            "en": "You look tired. You should rest."
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Speaking: Convince a Friend\" without stopping."
      }
    ]
  },
  "68": {
    "id": 68,
    "level": "A2",
    "title": "Speaking: Beach vs Mountain",
    "estMinutes": 40,
    "parts": [
      {
        "index": 1,
        "total": 3,
        "focus": "1️⃣ The Exam Task: Beach or Mountain · 2️⃣ Start: Greeting and Introducing the Subject",
        "phrases": [
          {
            "fr": "Salut, comment vas-tu ?",
            "en": "Hi, how are you?"
          },
          {
            "fr": "Voudrais-tu venir en vacances avec moi ?",
            "en": "Would you like to come on holiday with me?"
          },
          {
            "fr": "Pourrais-tu venir avec moi à la plage ?",
            "en": "Could you come with me to the beach?"
          },
          {
            "fr": "-ai (préférerai)",
            "en": "je"
          },
          {
            "fr": "-as",
            "en": "tu"
          },
          {
            "fr": "-a",
            "en": "il / elle"
          },
          {
            "fr": "-ons",
            "en": "nous"
          },
          {
            "fr": "-ez",
            "en": "vous"
          }
        ]
      },
      {
        "index": 2,
        "total": 3,
        "focus": "3️⃣ When Your Friend Disagrees · 4️⃣ Conditional vs Future Endings",
        "phrases": [
          {
            "fr": "-ont",
            "en": "ils / elles"
          },
          {
            "fr": "la mer · la plage · le sable",
            "en": "sea · beach · sand"
          },
          {
            "fr": "le soleil · la chaleur · le froid",
            "en": "sun · heat · cold"
          },
          {
            "fr": "nager · bronzer · se détendre",
            "en": "to swim · to tan · to relax"
          },
          {
            "fr": "les activités nautiques · la plongée",
            "en": "water activities · diving"
          },
          {
            "fr": "le coucher / le lever du soleil",
            "en": "sunset / sunrise"
          },
          {
            "fr": "l'air frais · la brise",
            "en": "fresh air · breeze"
          },
          {
            "fr": "les fruits de mer",
            "en": "seafood (not word for word)"
          }
        ]
      },
      {
        "index": 3,
        "total": 3,
        "focus": "6️⃣ Building Your Arguments · 7️⃣ Parce que vs À cause de",
        "phrases": [
          {
            "fr": "une promenade · une balade",
            "en": "a stroll (marcher = to walk)"
          },
          {
            "fr": "faire de la randonnée · la vue",
            "en": "to go hiking · the view"
          },
          {
            "fr": "la nature · le camping",
            "en": "nature · camping"
          },
          {
            "fr": "le calme · la tranquillité",
            "en": "peace and quiet"
          },
          {
            "fr": "parce que + clause",
            "en": "J'aime la plage parce qu'il y a du soleil."
          },
          {
            "fr": "à cause de + noun",
            "en": "J'aime la plage à cause du soleil."
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Speaking: Beach vs Mountain\" without stopping."
      }
    ]
  },
  "69": {
    "id": 69,
    "level": "A2",
    "title": "Speaking: Role-Play, Ask for Information",
    "estMinutes": 30,
    "parts": [
      {
        "index": 1,
        "total": 3,
        "focus": "1️⃣ The Exam Format (Mock Test) · 2️⃣ The Role-Play: 3 Parts",
        "phrases": [
          {
            "fr": "Bonjour monsieur / madame. J'espère que vous allez bien.",
            "en": "Bonjour. Je vais bien, merci. Et vous ?"
          },
          {
            "fr": "Je vais bien, merci. Et vous ?",
            "en": "J'espère que vous allez bien aussi."
          },
          {
            "fr": "Je voudrais avoir des informations sur votre épicerie, s'il vous plaît.",
            "en": "I would like some information about your shop."
          },
          {
            "fr": "Je voudrais savoir si vous avez des fruits frais.",
            "en": "I would like to know if you have fresh fruit."
          },
          {
            "fr": "Avez-vous des produits locaux ?",
            "en": "Do you have local products?"
          },
          {
            "fr": "Quels produits locaux avez-vous ?",
            "en": "What local products do you have?"
          },
          {
            "fr": "Êtes-vous ouvert tous les jours ?",
            "en": "Are you open every day?"
          }
        ]
      },
      {
        "index": 2,
        "total": 3,
        "focus": "3️⃣ Greeting a Stranger: Use Vous · 4️⃣ Announcing the Subject",
        "phrases": [
          {
            "fr": "Que voulez-vous ? / Quels fruits voulez-vous ?",
            "en": "(They ask) What would you like?"
          },
          {
            "fr": "Pardon ?",
            "en": "Sorry? / Pardon?"
          },
          {
            "fr": "Pouvez-vous répéter, s'il vous plaît ?",
            "en": "Could you repeat, please?"
          },
          {
            "fr": "Répétez, s'il vous plaît.",
            "en": "Repeat, please."
          },
          {
            "fr": "Plus lentement, s'il vous plaît.",
            "en": "More slowly, please."
          },
          {
            "fr": "Reprenez, s'il vous plaît.",
            "en": "Start again, please."
          },
          {
            "fr": "Je m'appelle … J'ai … ans.",
            "en": "Name and age"
          }
        ]
      },
      {
        "index": 3,
        "total": 3,
        "focus": "6️⃣ Joker Questions: If You Do Not Understand · 7️⃣ Reading and Writing Formats",
        "phrases": [
          {
            "fr": "Je suis … J'habite à …, en …",
            "en": "Nationality and home"
          },
          {
            "fr": "Je suis étudiant(e). Je travaille dans une entreprise.",
            "en": "Job or studies"
          },
          {
            "fr": "Je parle anglais et un peu français.",
            "en": "Languages"
          },
          {
            "fr": "J'aime la musique. Mon rêve est de voyager.",
            "en": "Hobby and dream"
          },
          {
            "fr": "J'espère que vous allez bien aussi.",
            "en": "aussi = also / too, and it can come at the end:"
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Speaking: Role-Play, Ask for Information\" without stopping."
      }
    ]
  },
  "70": {
    "id": 70,
    "level": "A2",
    "title": "Speaking: Connectors for Convincing",
    "estMinutes": 35,
    "parts": [
      {
        "index": 1,
        "total": 5,
        "focus": "1️⃣ Giving Your Opinion",
        "phrases": [
          {
            "fr": "À mon avis",
            "en": "In my opinion"
          },
          {
            "fr": "Selon moi / D'après moi",
            "en": "According to me"
          },
          {
            "fr": "Je pense que / Je crois que",
            "en": "I think that / I believe that"
          },
          {
            "fr": "Je trouve que / J'estime que",
            "en": "I find that / I consider that"
          },
          {
            "fr": "À mes yeux",
            "en": "In my eyes"
          },
          {
            "fr": "Pour ma part",
            "en": "For my part"
          },
          {
            "fr": "En ce qui me concerne",
            "en": "As far as I am concerned"
          },
          {
            "fr": "Il me semble que",
            "en": "It seems to me that"
          }
        ]
      },
      {
        "index": 2,
        "total": 5,
        "focus": "2️⃣ Adding an Argument and Giving an Example · 3️⃣ Opposition and Nuance",
        "phrases": [
          {
            "fr": "Personnellement",
            "en": "Personally"
          },
          {
            "fr": "De plus",
            "en": "Add an argument"
          },
          {
            "fr": "En outre"
          },
          {
            "fr": "Par ailleurs · D'ailleurs"
          },
          {
            "fr": "Non seulement… mais encore"
          },
          {
            "fr": "De surcroît · Qui plus est"
          },
          {
            "fr": "Par exemple",
            "en": "Give an example"
          },
          {
            "fr": "Notamment"
          }
        ]
      },
      {
        "index": 3,
        "total": 5,
        "focus": "4️⃣ Concluding, and Acknowledging Your Friend",
        "phrases": [
          {
            "fr": "Comme le montre · Comme en témoigne"
          },
          {
            "fr": "C'est le cas de · À titre d'illustration"
          },
          {
            "fr": "Cependant · Toutefois",
            "en": "However"
          },
          {
            "fr": "Néanmoins",
            "en": "Nevertheless"
          },
          {
            "fr": "En revanche · Par contre",
            "en": "On the other hand · In contrast"
          },
          {
            "fr": "Certes… mais",
            "en": "Admittedly… but"
          },
          {
            "fr": "Bien que / Quoique",
            "en": "Although / even though"
          },
          {
            "fr": "Je comprends",
            "en": "Acknowledge"
          }
        ]
      },
      {
        "index": 4,
        "total": 5,
        "focus": "5️⃣ Putting It Together: The 4 Steps · 6️⃣ The 5 Exam Subjects",
        "phrases": [
          {
            "fr": "J'ai compris"
          },
          {
            "fr": "Je vois"
          },
          {
            "fr": "Tu as raison"
          },
          {
            "fr": "En conclusion · Pour conclure",
            "en": "Conclude"
          },
          {
            "fr": "C'est pourquoi · Donc"
          },
          {
            "fr": "Salut ! Voudrais-tu venir en vacances avec moi à la plage ?",
            "en": "1. Introduce"
          },
          {
            "fr": "Oui, mais je préférerais aller à la montagne.",
            "en": "(Friend)"
          },
          {
            "fr": "Je comprends. À mon avis, la plage est mieux.",
            "en": "2. Opinion"
          }
        ]
      },
      {
        "index": 5,
        "total": 5,
        "focus": "7️⃣ Arguments from Class: Beach and Mountain · Overall Mastery",
        "phrases": [
          {
            "fr": "Nous pourrons nager et jouer dans l'eau. De plus, nous pourrons manger des fruits de mer.",
            "en": "3. Argument"
          },
          {
            "fr": "Par exemple, au coucher du soleil, nous pourrons faire une promenade.",
            "en": "3. Example"
          },
          {
            "fr": "Certes, la montagne est tranquille, mais à la plage on peut aussi se détendre.",
            "en": "3. Nuance"
          },
          {
            "fr": "En conclusion, la plage est parfaite pour nous.",
            "en": "4. Conclude"
          },
          {
            "fr": "Nous pourrons apprécier le soleil au bord de l'eau.",
            "en": "C'est un lieu tranquille."
          },
          {
            "fr": "Nous pourrons aller à la plage pour participer à des activités nautiques et à cause du soleil.",
            "en": "Pour la vue."
          },
          {
            "fr": "Nous pouvons jouer dans l'eau et manger des fruits de mer.",
            "en": "L'air frais naturel."
          },
          {
            "fr": "Nous pourrons nager et faire des promenades au bord de la plage.",
            "en": "On peut faire de la marche, de la promenade et de la randonnée."
          }
        ],
        "challenge": "Have me speak for 45–60 seconds in French using at least 4 patterns from \"Speaking: Connectors for Convincing\" without stopping."
      }
    ]
  }
};
