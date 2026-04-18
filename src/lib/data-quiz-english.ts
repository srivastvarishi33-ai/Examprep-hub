export type QuizQuestion = {
  id: string;
  text: string;
  passage?: string;
  options: string[];
  answer: string;
  explanation: string;
  difficulty: "Easy" | "Moderate" | "Hard";
  topic: string;
};

export const bedEnglishMock1: QuizQuestion[] = [
  // ═══════════════════════════════════════════════════════════════
  // GRAMMAR — TENSES, ARTICLES, PREPOSITIONS  (21 questions)
  // ═══════════════════════════════════════════════════════════════

  // Easy
  { id: "gr_e1", topic: "Grammar", difficulty: "Easy", text: "Fill in the blank: He is ___ honest man.", options: ["a", "an", "the", "no article needed"], answer: "an", explanation: "'Honest' begins with a vowel sound (on-est), so 'an' is used." },
  { id: "gr_e2", topic: "Grammar", difficulty: "Easy", text: "Fill in the blank: She gave me ___ one-rupee coin.", options: ["a", "an", "the", "no article needed"], answer: "a", explanation: "'One' starts with a consonant sound ('wuh' sound), therefore 'a' is the correct article." },
  { id: "gr_e3", topic: "Grammar", difficulty: "Easy", text: "The book is ___ the table.", options: ["in", "on", "at", "over"], answer: "on", explanation: "When an object rests on a surface touching it, 'on' is used." },
  { id: "gr_e4", topic: "Grammar", difficulty: "Easy", text: "He was born ___ Monday.", options: ["in", "at", "on", "to"], answer: "on", explanation: "'On' is used for days of the week." },
  { id: "gr_e5", topic: "Grammar", difficulty: "Easy", text: "She _______ to school every day.", options: ["go", "goes", "is going", "gone"], answer: "goes", explanation: "For habitual actions in present tense with singular third-person subject, 'goes' is used." },
  { id: "gr_e6", topic: "Grammar", difficulty: "Easy", text: "They ___ playing football yesterday.", options: ["are", "were", "was", "will be"], answer: "were", explanation: "'Yesterday' indicates past tense. 'They' is plural, so 'were' is correct." },
  { id: "gr_e7", topic: "Grammar", difficulty: "Easy", text: "I _______ my homework before the teacher arrived.", options: ["completed", "has completed", "had completed", "was completing"], answer: "had completed", explanation: "For an action finished before another action in the past, past perfect (had + V3) is used." },
  { id: "gr_e8", topic: "Grammar", difficulty: "Easy", text: "We live ___ New Delhi.", options: ["at", "on", "in", "to"], answer: "in", explanation: "'In' is used before the names of cities, states, and countries." },

  // Moderate
  { id: "gr_m1", topic: "Grammar", difficulty: "Moderate", text: "He deals _______ scrap metal.", options: ["in", "with", "at", "for"], answer: "in", explanation: "'Deal in' means to trade or do business in a commodity." },
  { id: "gr_m2", topic: "Grammar", difficulty: "Moderate", text: "She differs _______ her sister on this issue.", options: ["to", "from", "with", "on"], answer: "with", explanation: "You differ 'with' a person on a matter (disagree), but differ 'from' in appearance/quality." },
  { id: "gr_m3", topic: "Grammar", difficulty: "Moderate", text: "Scarcely had he reached the station _______ the train left.", options: ["then", "when", "than", "and"], answer: "when", explanation: "'Scarcely/Hardly' is always followed by 'when', not 'than' or 'then'." },
  { id: "gr_m4", topic: "Grammar", difficulty: "Moderate", text: "By this time next year, she _______ her Master's degree.", options: ["will complete", "would complete", "will have completed", "completed"], answer: "will have completed", explanation: "An action to be finished at a specific future time requires the future perfect tense." },
  { id: "gr_m5", topic: "Grammar", difficulty: "Moderate", text: "If I _______ rich, I would buy a farmhouse.", options: ["am", "was", "were", "had been"], answer: "were", explanation: "In hypothetical/unreal conditions (Type II), 'were' is used for all subjects." },
  { id: "gr_m6", topic: "Grammar", difficulty: "Moderate", text: "She has been studying ___ 6 o'clock.", options: ["from", "since", "for", "by"], answer: "since", explanation: "'Since' is used with a point of time; 'for' is used with a period of time." },
  { id: "gr_m7", topic: "Grammar", difficulty: "Moderate", text: "The news ___ broadcast yesterday.", options: ["were", "was", "are", "have been"], answer: "was", explanation: "'News' is an uncountable noun and always takes a singular verb." },
  { id: "gr_m8", topic: "Grammar", difficulty: "Moderate", text: "He insisted ___ my going there.", options: ["on", "for", "at", "to"], answer: "on", explanation: "'Insist on' is the correct preposition combination." },

  // Hard
  { id: "gr_h1", topic: "Grammar", difficulty: "Hard", text: "The committee comprises _______ seven members.", options: ["of", "with", "from", "no preposition needed"], answer: "no preposition needed", explanation: "'Comprise' means 'to consist of', so no additional preposition is needed." },
  { id: "gr_h2", topic: "Grammar", difficulty: "Hard", text: "If I _______ a king, I would have reformed the kingdom.", options: ["am", "was", "were", "had been"], answer: "had been", explanation: "This is a Type III conditional (past unreal). 'Had been' is correct with 'would have + V3'." },
  { id: "gr_h3", topic: "Grammar", difficulty: "Hard", text: "No sooner did the thief see the police _______ he ran away.", options: ["when", "than", "then", "that"], answer: "than", explanation: "'No sooner... than' is the correct correlative conjunction pair." },
  { id: "gr_h4", topic: "Grammar", difficulty: "Hard", text: "He is one of those teachers who _______ dedicated to their profession.", options: ["is", "are", "was", "has been"], answer: "are", explanation: "The relative pronoun 'who' refers to 'teachers' (plural), so the verb must be plural." },
  { id: "gr_h5", topic: "Grammar", difficulty: "Hard", text: "The furniture in the rooms _______ been rearranged.", options: ["have", "has", "are", "were"], answer: "has", explanation: "'Furniture' is an uncountable noun and takes a singular verb." },

  // ═══════════════════════════════════════════════════════════════
  // VOCABULARY  (21 questions)
  // ═══════════════════════════════════════════════════════════════

  // Easy
  { id: "vo_e1", topic: "Vocabulary", difficulty: "Easy", text: "A person who loves books is called a:", options: ["Bibliophile", "Philanthropist", "Misogynist", "Optimist"], answer: "Bibliophile", explanation: "'Biblio' relates to books and 'phile' means lover." },
  { id: "vo_e2", topic: "Vocabulary", difficulty: "Easy", text: "What is the meaning of the word 'BENEVOLENT'?", options: ["Cruel", "Kind and generous", "Greedy", "Jealous"], answer: "Kind and generous", explanation: "Benevolent means well-meaning, kind, and charitable." },
  { id: "vo_e3", topic: "Vocabulary", difficulty: "Easy", text: "What does 'ANNUAL' mean?", options: ["Daily", "Weekly", "Monthly", "Yearly"], answer: "Yearly", explanation: "Annual means occurring once every year." },
  { id: "vo_e4", topic: "Vocabulary", difficulty: "Easy", text: "What is 'TRANSPARENT' material?", options: ["Something you can see through", "Something very heavy", "Something colourful", "Something breakable"], answer: "Something you can see through", explanation: "Transparent means allowing light to pass through so that objects behind can be distinctly seen." },
  { id: "vo_e5", topic: "Vocabulary", difficulty: "Easy", text: "A place where dead bodies are kept is called a:", options: ["Mortuary", "Monastery", "Dormitory", "Factory"], answer: "Mortuary", explanation: "A mortuary is a room or building in which dead bodies are kept." },
  { id: "vo_e6", topic: "Vocabulary", difficulty: "Easy", text: "What does 'INEVITABLE' mean?", options: ["Avoidable", "Uncertain", "Certain to happen", "Unlikely"], answer: "Certain to happen", explanation: "Inevitable means unable to be avoided; certain to happen." },
  { id: "vo_e7", topic: "Vocabulary", difficulty: "Easy", text: "A speech delivered without preparation is called:", options: ["Extempore", "Soliloquy", "Monologue", "Epilogue"], answer: "Extempore", explanation: "Extempore means spoken or done without preparation." },
  { id: "vo_e8", topic: "Vocabulary", difficulty: "Easy", text: "What is the meaning of 'APEX'?", options: ["Base", "Middle", "Highest point", "Side"], answer: "Highest point", explanation: "Apex refers to the top or highest part of something." },

  // Moderate
  { id: "vo_m1", topic: "Vocabulary", difficulty: "Moderate", text: "What is the meaning of 'MITIGATE'?", options: ["To worsen", "To reduce the severity", "To complain", "To copy"], answer: "To reduce the severity", explanation: "Mitigate means make less severe, serious, or painful." },
  { id: "vo_m2", topic: "Vocabulary", difficulty: "Moderate", text: "A person who is indifferent to pleasure or pain is a:", options: ["Stoic", "Cynic", "Epicurean", "Sadist"], answer: "Stoic", explanation: "A Stoic endures pain or hardship without showing feelings or complaining." },
  { id: "vo_m3", topic: "Vocabulary", difficulty: "Moderate", text: "'PRAGMATIC' means:", options: ["Idealistic", "Practical and realistic", "Theoretical", "Emotional"], answer: "Practical and realistic", explanation: "Pragmatic means dealing with things sensibly and realistically." },
  { id: "vo_m4", topic: "Vocabulary", difficulty: "Moderate", text: "What does 'AMBIGUOUS' mean?", options: ["Clear", "Open to more than one interpretation", "Direct", "Honest"], answer: "Open to more than one interpretation", explanation: "Ambiguous means having a double meaning; unclear or inexact." },
  { id: "vo_m5", topic: "Vocabulary", difficulty: "Moderate", text: "'EXONERATE' means:", options: ["To blame", "To free from guilt", "To punish", "To investigate"], answer: "To free from guilt", explanation: "Exonerate means to absolve someone from blame or fault." },
  { id: "vo_m6", topic: "Vocabulary", difficulty: "Moderate", text: "A 'PANACEA' is:", options: ["A disease", "A cure for all diseases", "A type of medicine", "A doctor"], answer: "A cure for all diseases", explanation: "Panacea refers to a solution or remedy for all difficulties or diseases." },
  { id: "vo_m7", topic: "Vocabulary", difficulty: "Moderate", text: "'VERBOSE' means:", options: ["Concise", "Using too many words", "Silent", "Rude"], answer: "Using too many words", explanation: "Verbose means using or expressed in more words than are needed." },
  { id: "vo_m8", topic: "Vocabulary", difficulty: "Moderate", text: "What does 'IMPECCABLE' mean?", options: ["Full of errors", "Without faults", "Average", "Questionable"], answer: "Without faults", explanation: "Impeccable means flawless, in accordance with the highest standards." },

  // Hard
  { id: "vo_h1", topic: "Vocabulary", difficulty: "Hard", text: "A person who falsely claims special knowledge or skill is called a:", options: ["Maverick", "Charlatan", "Virtuoso", "Pedant"], answer: "Charlatan", explanation: "A charlatan is a fraud, a person falsely claiming special knowledge." },
  { id: "vo_h2", topic: "Vocabulary", difficulty: "Hard", text: "'OBSEQUIOUS' means:", options: ["Rebellious", "Overly submissive", "Generous", "Brave"], answer: "Overly submissive", explanation: "Obsequious means obedient or attentive to an excessive degree." },
  { id: "vo_h3", topic: "Vocabulary", difficulty: "Hard", text: "'SYCOPHANT' refers to:", options: ["An honest person", "A person who flatters to gain advantage", "A scholar", "A rebel"], answer: "A person who flatters to gain advantage", explanation: "A sycophant is a person who acts obsequiously to gain advantage." },
  { id: "vo_h4", topic: "Vocabulary", difficulty: "Hard", text: "What does 'JUXTAPOSE' mean?", options: ["To separate", "To destroy", "To place side by side for comparison", "To hide"], answer: "To place side by side for comparison", explanation: "Juxtapose means to place close together or side by side for comparison or contrast." },
  { id: "vo_h5", topic: "Vocabulary", difficulty: "Hard", text: "'PERFIDIOUS' means:", options: ["Loyal", "Deceitful and untrustworthy", "Brave", "Generous"], answer: "Deceitful and untrustworthy", explanation: "Perfidious means deliberately faithless; treacherous." },

  // ═══════════════════════════════════════════════════════════════
  // SYNONYMS  (21 questions)
  // ═══════════════════════════════════════════════════════════════

  // Easy
  { id: "sy_e1", topic: "Synonyms", difficulty: "Easy", text: "Choose the exact meaning of the word 'ENORMOUS'.", options: ["Tiny", "Huge", "Fragile", "Weak"], answer: "Huge", explanation: "Enormous means very large in size, quantity, or extent." },
  { id: "sy_e2", topic: "Synonyms", difficulty: "Easy", text: "What is the synonym of 'BRAVE'?", options: ["Cowardly", "Timid", "Courageous", "Fearful"], answer: "Courageous", explanation: "Courageous is the direct synonym of brave." },
  { id: "sy_e3", topic: "Synonyms", difficulty: "Easy", text: "Synonym of 'HAPPY':", options: ["Sad", "Joyful", "Angry", "Bitter"], answer: "Joyful", explanation: "Joyful means feeling great delight, same as happy." },
  { id: "sy_e4", topic: "Synonyms", difficulty: "Easy", text: "Synonym of 'BEGIN':", options: ["End", "Commence", "Stop", "Finish"], answer: "Commence", explanation: "Commence means to begin or start." },
  { id: "sy_e5", topic: "Synonyms", difficulty: "Easy", text: "Synonym of 'DIFFICULT':", options: ["Simple", "Arduous", "Effortless", "Calm"], answer: "Arduous", explanation: "Arduous means involving or requiring strenuous effort; difficult." },
  { id: "sy_e6", topic: "Synonyms", difficulty: "Easy", text: "Synonym of 'QUICK':", options: ["Slow", "Lazy", "Rapid", "Dull"], answer: "Rapid", explanation: "Rapid means happening in a short time or at great speed." },
  { id: "sy_e7", topic: "Synonyms", difficulty: "Easy", text: "Synonym of 'ANCIENT':", options: ["Modern", "Old", "Recent", "New"], answer: "Old", explanation: "Ancient means belonging to the very distant past; very old." },
  { id: "sy_e8", topic: "Synonyms", difficulty: "Easy", text: "Synonym of 'EMPTY':", options: ["Full", "Packed", "Vacant", "Heavy"], answer: "Vacant", explanation: "Vacant means not occupied; empty." },

  // Moderate
  { id: "sy_m1", topic: "Synonyms", difficulty: "Moderate", text: "Synonym of 'CANDID':", options: ["Secretive", "Frank", "Shy", "Deceptive"], answer: "Frank", explanation: "Candid means truthful and straightforward; frank." },
  { id: "sy_m2", topic: "Synonyms", difficulty: "Moderate", text: "Synonym of 'DILIGENT':", options: ["Lazy", "Careless", "Industrious", "Sluggish"], answer: "Industrious", explanation: "Diligent and industrious both mean hardworking." },
  { id: "sy_m3", topic: "Synonyms", difficulty: "Moderate", text: "Synonym of 'ELOQUENT':", options: ["Inarticulate", "Fluent", "Silent", "Confused"], answer: "Fluent", explanation: "Eloquent means fluent or persuasive in speaking or writing." },
  { id: "sy_m4", topic: "Synonyms", difficulty: "Moderate", text: "Synonym of 'LUCID':", options: ["Vague", "Clear", "Opaque", "Dark"], answer: "Clear", explanation: "Lucid means expressed clearly; easy to understand." },
  { id: "sy_m5", topic: "Synonyms", difficulty: "Moderate", text: "Synonym of 'METICULOUS':", options: ["Careless", "Thorough", "Hasty", "Rough"], answer: "Thorough", explanation: "Meticulous means showing great attention to detail; very careful and precise." },
  { id: "sy_m6", topic: "Synonyms", difficulty: "Moderate", text: "Synonym of 'TRANQUIL':", options: ["Noisy", "Chaotic", "Peaceful", "Violent"], answer: "Peaceful", explanation: "Tranquil means free from disturbance; calm and peaceful." },
  { id: "sy_m7", topic: "Synonyms", difficulty: "Moderate", text: "Synonym of 'AFFLUENT':", options: ["Poor", "Wealthy", "Humble", "Average"], answer: "Wealthy", explanation: "Affluent means having a great deal of money; wealthy." },
  { id: "sy_m8", topic: "Synonyms", difficulty: "Moderate", text: "Synonym of 'NOVICE':", options: ["Expert", "Beginner", "Master", "Professional"], answer: "Beginner", explanation: "A novice is a person new to or inexperienced in a field; a beginner." },

  // Hard
  { id: "sy_h1", topic: "Synonyms", difficulty: "Hard", text: "Select the synonym for 'EPHEMERAL'.", options: ["Eternal", "Fleeting", "Luminous", "Opaque"], answer: "Fleeting", explanation: "Ephemeral means lasting for a very short time. 'Fleeting' is the exact synonym." },
  { id: "sy_h2", topic: "Synonyms", difficulty: "Hard", text: "Select the synonym for 'UBIQUITOUS'.", options: ["Omnipresent", "Rare", "Dangerous", "Lethargic"], answer: "Omnipresent", explanation: "Ubiquitous means found or appearing everywhere. Omnipresent is the exact synonym." },
  { id: "sy_h3", topic: "Synonyms", difficulty: "Hard", text: "Synonym of 'SURREPTITIOUS':", options: ["Open", "Clandestine", "Obvious", "Public"], answer: "Clandestine", explanation: "Surreptitious means kept secret, especially because it would not be approved of; clandestine." },
  { id: "sy_h4", topic: "Synonyms", difficulty: "Hard", text: "Synonym of 'RECALCITRANT':", options: ["Obedient", "Defiant", "Cooperative", "Submissive"], answer: "Defiant", explanation: "Recalcitrant means having an obstinately uncooperative attitude; defiant." },
  { id: "sy_h5", topic: "Synonyms", difficulty: "Hard", text: "Synonym of 'PERSPICACIOUS':", options: ["Dull", "Shrewd", "Naive", "Ignorant"], answer: "Shrewd", explanation: "Perspicacious means having a ready insight into and understanding of things; shrewd." },

  // ═══════════════════════════════════════════════════════════════
  // ANTONYMS  (21 questions)
  // ═══════════════════════════════════════════════════════════════

  // Easy
  { id: "an_e1", topic: "Antonyms", difficulty: "Easy", text: "Choose the word opposite in meaning to 'ABUNDANT'.", options: ["Plentiful", "Scarce", "Rich", "Excess"], answer: "Scarce", explanation: "Abundant means existing in large quantities. Scarce (insufficient) is the opposite." },
  { id: "an_e2", topic: "Antonyms", difficulty: "Easy", text: "Antonym of 'ACCEPT':", options: ["Receive", "Reject", "Allow", "Admit"], answer: "Reject", explanation: "Accept means to receive willingly; reject means to refuse." },
  { id: "an_e3", topic: "Antonyms", difficulty: "Easy", text: "Antonym of 'VICTORY':", options: ["Win", "Success", "Defeat", "Triumph"], answer: "Defeat", explanation: "Victory means winning; defeat means losing." },
  { id: "an_e4", topic: "Antonyms", difficulty: "Easy", text: "Antonym of 'EXPAND':", options: ["Enlarge", "Widen", "Contract", "Stretch"], answer: "Contract", explanation: "Expand means to make larger; contract means to make smaller." },
  { id: "an_e5", topic: "Antonyms", difficulty: "Easy", text: "Antonym of 'GENUINE':", options: ["Real", "Authentic", "Fake", "Original"], answer: "Fake", explanation: "Genuine means truly what it is said to be; fake means not genuine." },
  { id: "an_e6", topic: "Antonyms", difficulty: "Easy", text: "Antonym of 'CRUEL':", options: ["Harsh", "Kind", "Brutal", "Fierce"], answer: "Kind", explanation: "Cruel means causing pain or suffering; kind means considerate and generous." },
  { id: "an_e7", topic: "Antonyms", difficulty: "Easy", text: "Antonym of 'TEMPORARY':", options: ["Brief", "Fleeting", "Permanent", "Short"], answer: "Permanent", explanation: "Temporary means lasting for a limited time; permanent means lasting forever." },
  { id: "an_e8", topic: "Antonyms", difficulty: "Easy", text: "Antonym of 'SMOOTH':", options: ["Silky", "Glossy", "Rough", "Polished"], answer: "Rough", explanation: "Smooth means having an even and regular surface; rough means having an uneven surface." },

  // Moderate
  { id: "an_m1", topic: "Antonyms", difficulty: "Moderate", text: "Choose the antonym for 'OBSOLETE'.", options: ["Ancient", "Outdated", "Contemporary", "Broken"], answer: "Contemporary", explanation: "Obsolete means out of date. Contemporary means belonging to the present." },
  { id: "an_m2", topic: "Antonyms", difficulty: "Moderate", text: "Antonym of 'BENEVOLENT':", options: ["Generous", "Malevolent", "Charitable", "Noble"], answer: "Malevolent", explanation: "Benevolent means well-meaning and kindly; malevolent means having evil intent." },
  { id: "an_m3", topic: "Antonyms", difficulty: "Moderate", text: "Antonym of 'FRIVOLOUS':", options: ["Silly", "Trivial", "Serious", "Playful"], answer: "Serious", explanation: "Frivolous means not having any serious purpose; serious is the opposite." },
  { id: "an_m4", topic: "Antonyms", difficulty: "Moderate", text: "Antonym of 'CONCEAL':", options: ["Hide", "Mask", "Reveal", "Cover"], answer: "Reveal", explanation: "Conceal means to keep from sight; reveal means to make known." },
  { id: "an_m5", topic: "Antonyms", difficulty: "Moderate", text: "Antonym of 'PROLIFIC':", options: ["Productive", "Barren", "Fertile", "Creative"], answer: "Barren", explanation: "Prolific means producing much; barren means producing little or nothing." },
  { id: "an_m6", topic: "Antonyms", difficulty: "Moderate", text: "Antonym of 'EXTRAVAGANT':", options: ["Wasteful", "Lavish", "Frugal", "Luxurious"], answer: "Frugal", explanation: "Extravagant means spending excessively; frugal means economical." },
  { id: "an_m7", topic: "Antonyms", difficulty: "Moderate", text: "Antonym of 'OPTIMISTIC':", options: ["Hopeful", "Cheerful", "Pessimistic", "Positive"], answer: "Pessimistic", explanation: "Optimistic means hopeful about the future; pessimistic means expecting the worst." },
  { id: "an_m8", topic: "Antonyms", difficulty: "Moderate", text: "Antonym of 'TRANSPARENT':", options: ["Clear", "Obvious", "Opaque", "Visible"], answer: "Opaque", explanation: "Transparent allows light through; opaque does not." },

  // Hard
  { id: "an_h1", topic: "Antonyms", difficulty: "Hard", text: "Select the antonym for 'CACOPHONY'.", options: ["Noise", "Disharmony", "Symphony", "Silence"], answer: "Symphony", explanation: "Cacophony refers to harsh, discordant sounds. A symphony denotes harmonious sounds." },
  { id: "an_h2", topic: "Antonyms", difficulty: "Hard", text: "Antonym of 'GREGARIOUS':", options: ["Sociable", "Outgoing", "Reclusive", "Friendly"], answer: "Reclusive", explanation: "Gregarious means sociable; reclusive means avoiding the company of others." },
  { id: "an_h3", topic: "Antonyms", difficulty: "Hard", text: "Antonym of 'LOQUACIOUS':", options: ["Talkative", "Garrulous", "Taciturn", "Verbose"], answer: "Taciturn", explanation: "Loquacious means very talkative; taciturn means reserved or uncommunicative." },
  { id: "an_h4", topic: "Antonyms", difficulty: "Hard", text: "Antonym of 'MAGNANIMOUS':", options: ["Generous", "Noble", "Petty", "Charitable"], answer: "Petty", explanation: "Magnanimous means generous or forgiving; petty means of little importance or small-minded." },
  { id: "an_h5", topic: "Antonyms", difficulty: "Hard", text: "Antonym of 'VINDICATE':", options: ["Clear", "Acquit", "Incriminate", "Absolve"], answer: "Incriminate", explanation: "Vindicate means to clear of blame; incriminate means to make appear guilty." },

  // ═══════════════════════════════════════════════════════════════
  // IDIOMS & PHRASES  (20 questions)
  // ═══════════════════════════════════════════════════════════════

  // Easy
  { id: "id_e1", topic: "Idioms", difficulty: "Easy", text: "What does 'Under the weather' mean?", options: ["Raining heavily", "Feeling sick", "Enjoying the cold", "Standing outside"], answer: "Feeling sick", explanation: "'Under the weather' is an idiom that means feeling ill or sick." },
  { id: "id_e2", topic: "Idioms", difficulty: "Easy", text: "'Break the ice' means:", options: ["To break something", "To initiate a conversation", "To cause trouble", "To feel cold"], answer: "To initiate a conversation", explanation: "'Break the ice' means to relieve tension or start a conversation." },
  { id: "id_e3", topic: "Idioms", difficulty: "Easy", text: "'A piece of cake' means:", options: ["A type of dessert", "Something very easy", "Something expensive", "A bakery item"], answer: "Something very easy", explanation: "'A piece of cake' is used to describe something that is very easy to do." },
  { id: "id_e4", topic: "Idioms", difficulty: "Easy", text: "'Burn the midnight oil' means:", options: ["To waste oil", "To study or work late at night", "To set fire", "To cook at night"], answer: "To study or work late at night", explanation: "This idiom means to stay up late working or studying." },
  { id: "id_e5", topic: "Idioms", difficulty: "Easy", text: "'Let the cat out of the bag' means:", options: ["To release a cat", "To reveal a secret", "To lose something", "To be careless"], answer: "To reveal a secret", explanation: "It means to accidentally reveal information that was supposed to be kept secret." },
  { id: "id_e6", topic: "Idioms", difficulty: "Easy", text: "'Once in a blue moon' means:", options: ["Every night", "Very rarely", "Every month", "During full moon"], answer: "Very rarely", explanation: "This idiom means something that happens very infrequently." },

  // Moderate
  { id: "id_m1", topic: "Idioms", difficulty: "Moderate", text: "What is the meaning of the idiom: 'To spill the beans'?", options: ["To cook soup", "To reveal a secret", "To ruin food", "To work hard"], answer: "To reveal a secret", explanation: "To spill the beans means to reveal secret information indiscreetly." },
  { id: "id_m2", topic: "Idioms", difficulty: "Moderate", text: "What does 'Barking up the wrong tree' mean?", options: ["Looking in the wrong place or accusing the wrong person", "Being excessively angry", "Making noise for no reason", "Climbing a dangerous tree"], answer: "Looking in the wrong place or accusing the wrong person", explanation: "It means to pursue a false lead or make a mistake in judgment." },
  { id: "id_m3", topic: "Idioms", difficulty: "Moderate", text: "'Hit the nail on the head' means:", options: ["To cause damage", "To be exactly right", "To use a hammer", "To hurt someone"], answer: "To be exactly right", explanation: "This idiom means to describe exactly what is causing a situation or problem." },
  { id: "id_m4", topic: "Idioms", difficulty: "Moderate", text: "'Bite the bullet' means:", options: ["To eat something", "To face a difficult situation bravely", "To be aggressive", "To feel pain"], answer: "To face a difficult situation bravely", explanation: "It means to endure a painful or difficult situation with courage." },
  { id: "id_m5", topic: "Idioms", difficulty: "Moderate", text: "'To beat around the bush' means:", options: ["To chase birds", "To avoid the main topic", "To work in a garden", "To exercise"], answer: "To avoid the main topic", explanation: "It means to talk about unimportant things to avoid the main subject." },
  { id: "id_m6", topic: "Idioms", difficulty: "Moderate", text: "'Add insult to injury' means:", options: ["To help someone", "To make a bad situation worse", "To give first aid", "To apologize"], answer: "To make a bad situation worse", explanation: "This idiom means to worsen an unfavorable situation." },
  { id: "id_m7", topic: "Idioms", difficulty: "Moderate", text: "'Burning bridges' means:", options: ["Setting fire", "Destroying relationships permanently", "Building something", "Travelling"], answer: "Destroying relationships permanently", explanation: "It means to act in a way that makes it impossible to return to a previous situation." },
  { id: "id_m8", topic: "Idioms", difficulty: "Moderate", text: "'The ball is in your court' means:", options: ["A sports term only", "It's your turn to make a decision", "The game is over", "You lost the match"], answer: "It's your turn to make a decision", explanation: "It means the responsibility for action or decision is now yours." },

  // Hard
  { id: "id_h1", topic: "Idioms", difficulty: "Hard", text: "What does the idiom 'To throw down the gauntlet' imply?", options: ["To accept defeat", "To issue a challenge", "To behave arrogantly", "To surrender weapons"], answer: "To issue a challenge", explanation: "Throwing down the gauntlet refers to challenging someone, from the medieval custom of throwing a glove." },
  { id: "id_h2", topic: "Idioms", difficulty: "Hard", text: "Which of these means 'to completely fail or collapse'?", options: ["To fall through", "To fall out", "To fall back", "To fall over"], answer: "To fall through", explanation: "If a plan 'falls through', it fails to happen or to be completed." },
  { id: "id_h3", topic: "Idioms", difficulty: "Hard", text: "'To carry coals to Newcastle' means:", options: ["To do something laborious", "To do something unnecessary", "To trade internationally", "To travel far"], answer: "To do something unnecessary", explanation: "Newcastle was famous for coal, so carrying coal there is pointless — doing something unnecessary." },
  { id: "id_h4", topic: "Idioms", difficulty: "Hard", text: "'A Pyrrhic victory' means:", options: ["A great victory", "A victory at too great a cost", "A surprise win", "An easy victory"], answer: "A victory at too great a cost", explanation: "Named after King Pyrrhus, it means a win that comes at such a cost that it is not worth it." },
  { id: "id_h5", topic: "Idioms", difficulty: "Hard", text: "'To gild the lily' means:", options: ["To paint a flower", "To adorn something already beautiful, making it excessive", "To grow flowers", "To appreciate beauty"], answer: "To adorn something already beautiful, making it excessive", explanation: "It means to try to improve something that is already good enough." },
  { id: "id_h6", topic: "Idioms", difficulty: "Hard", text: "'Hobson's choice' means:", options: ["The best choice", "No real choice at all", "A difficult choice", "A lucky choice"], answer: "No real choice at all", explanation: "A Hobson's choice is a free choice in which only one thing is actually offered." },

  // ═══════════════════════════════════════════════════════════════
  // SENTENCE CORRECTION / ERROR FINDING  (22 questions)
  // ═══════════════════════════════════════════════════════════════

  // Easy
  { id: "sc_e1", topic: "Sentence Correction", difficulty: "Easy", text: "Find the error: (A) The cat / (B) are sleeping / (C) on the / (D) couch.", options: ["A", "B", "C", "D"], answer: "B", explanation: "'The cat' is singular, so the verb should be 'is sleeping', not 'are sleeping'." },
  { id: "sc_e2", topic: "Sentence Correction", difficulty: "Easy", text: "Find the error: (A) She / (B) don't like / (C) to eat / (D) sweets.", options: ["A", "B", "C", "D"], answer: "B", explanation: "'She' is third-person singular, so it should be 'doesn't like', not 'don't like'." },
  { id: "sc_e3", topic: "Sentence Correction", difficulty: "Easy", text: "Find the error: (A) Ram and Shyam / (B) is going / (C) to the / (D) market.", options: ["A", "B", "C", "D"], answer: "B", explanation: "'Ram and Shyam' is a compound subject (plural), so it should be 'are going'." },
  { id: "sc_e4", topic: "Sentence Correction", difficulty: "Easy", text: "Find the error: (A) He gived / (B) me / (C) a beautiful / (D) gift.", options: ["A", "B", "C", "D"], answer: "A", explanation: "The past tense of 'give' is 'gave', not 'gived'." },
  { id: "sc_e5", topic: "Sentence Correction", difficulty: "Easy", text: "Find the error: (A) Each of / (B) the boys / (C) have / (D) a pen.", options: ["A", "B", "C", "D"], answer: "C", explanation: "'Each' takes a singular verb. It should be 'has', not 'have'." },
  { id: "sc_e6", topic: "Sentence Correction", difficulty: "Easy", text: "Find the error: (A) The furnitures / (B) in the room / (C) are / (D) new.", options: ["A", "B", "C", "D"], answer: "A", explanation: "'Furniture' is an uncountable noun — it has no plural form. It should be 'The furniture'." },

  // Moderate
  { id: "sc_m1", topic: "Sentence Correction", difficulty: "Moderate", text: "Find the error: (A) Neither of the two brothers / (B) have returned / (C) from the trip. / (D) No error.", options: ["A", "B", "C", "D"], answer: "B", explanation: "'Neither' takes a singular verb. It should be 'has returned'." },
  { id: "sc_m2", topic: "Sentence Correction", difficulty: "Moderate", text: "Find the error: (A) I prefer / (B) coffee / (C) than tea. / (D) No error.", options: ["A", "B", "C", "D"], answer: "C", explanation: "'Prefer' is followed by 'to', not 'than'. It should be 'prefer coffee to tea'." },
  { id: "sc_m3", topic: "Sentence Correction", difficulty: "Moderate", text: "Find the error: (A) He said that / (B) he will come / (C) tomorrow. / (D) No error.", options: ["A", "B", "C", "D"], answer: "B", explanation: "In reported speech with past reporting verb, 'will' changes to 'would'. It should be 'he would come'." },
  { id: "sc_m4", topic: "Sentence Correction", difficulty: "Moderate", text: "Find the error: (A) One of the / (B) student / (C) is absent / (D) today.", options: ["A", "B", "C", "D"], answer: "B", explanation: "'One of' is followed by a plural noun. It should be 'One of the students'." },
  { id: "sc_m5", topic: "Sentence Correction", difficulty: "Moderate", text: "Find the error: (A) The teacher / (B) along with his students / (C) were present / (D) in the hall.", options: ["A", "B", "C", "D"], answer: "C", explanation: "When subjects are joined by 'along with', the verb agrees with the first subject. It should be 'was present'." },
  { id: "sc_m6", topic: "Sentence Correction", difficulty: "Moderate", text: "Find the error: (A) He is / (B) more taller / (C) than / (D) his brother.", options: ["A", "B", "C", "D"], answer: "B", explanation: "'More' is not used with comparative adjectives ending in '-er'. It should be just 'taller'." },
  { id: "sc_m7", topic: "Sentence Correction", difficulty: "Moderate", text: "Find the error: (A) Despite of / (B) the rain, / (C) we went / (D) for a walk.", options: ["A", "B", "C", "D"], answer: "A", explanation: "'Despite' does not take 'of'. Use either 'Despite the rain' or 'In spite of the rain'." },
  { id: "sc_m8", topic: "Sentence Correction", difficulty: "Moderate", text: "Find the error: (A) The sceneries / (B) of Kashmir / (C) are / (D) very beautiful.", options: ["A", "B", "C", "D"], answer: "A", explanation: "'Scenery' is uncountable. It should be 'The scenery of Kashmir is very beautiful'." },

  // Hard
  { id: "sc_h1", topic: "Sentence Correction", difficulty: "Hard", text: "Find the error: (A) Not only the manager / (B) but also the employees / (C) is responsible for the loss. / (D) No error.", options: ["A", "B", "C", "D"], answer: "C", explanation: "With 'not only... but also', the verb agrees with the nearest subject. 'Employees' is plural, so it should be 'are responsible'." },
  { id: "sc_h2", topic: "Sentence Correction", difficulty: "Hard", text: "Find the error: (A) Hardly had I left the house / (B) than it began / (C) to rain heavily. / (D) No error.", options: ["A", "B", "C", "D"], answer: "B", explanation: "'Hardly' is followed by 'when', not 'than'. ('No sooner' is followed by 'than')." },
  { id: "sc_h3", topic: "Sentence Correction", difficulty: "Hard", text: "Find the error: (A) The number of students / (B) attending the lecture / (C) are increasing every year. / (D) No error.", options: ["A", "B", "C", "D"], answer: "C", explanation: "'The number of...' takes a singular verb. It should be 'is increasing'." },
  { id: "sc_h4", topic: "Sentence Correction", difficulty: "Hard", text: "Find the error: (A) Unless you do not work hard / (B) you will not / (C) clear the examination. / (D) No error.", options: ["A", "B", "C", "D"], answer: "A", explanation: "'Unless' is inherently negative ('if not'). Using 'do not' creates a double negative. It should be 'Unless you work hard'." },
  { id: "sc_h5", topic: "Sentence Correction", difficulty: "Hard", text: "Find the error: (A) Had I known / (B) this earlier, / (C) I will have helped / (D) you.", options: ["A", "B", "C", "D"], answer: "C", explanation: "In Type III conditional, use 'would have helped', not 'will have helped'." },
  { id: "sc_h6", topic: "Sentence Correction", difficulty: "Hard", text: "Find the error: (A) It is I / (B) who is / (C) responsible / (D) for this.", options: ["A", "B", "C", "D"], answer: "B", explanation: "After 'It is I who...', the verb agrees with 'I'. It should be 'who am responsible'." },
  { id: "sc_h7", topic: "Sentence Correction", difficulty: "Hard", text: "Find the error: (A) The cattle / (B) is grazing / (C) in the / (D) field.", options: ["A", "B", "C", "D"], answer: "B", explanation: "'Cattle' is always plural. It should be 'The cattle are grazing'." },
  { id: "sc_h8", topic: "Sentence Correction", difficulty: "Hard", text: "Find the error: (A) Scarcely had he / (B) finished his work / (C) than the lights / (D) went off.", options: ["A", "B", "C", "D"], answer: "C", explanation: "'Scarcely... when' is the correct pair, not 'scarcely... than'." },

  // ═══════════════════════════════════════════════════════════════
  // ACTIVE / PASSIVE VOICE  (17 questions)
  // ═══════════════════════════════════════════════════════════════

  // Easy
  { id: "ap_e1", topic: "Active/Passive Voice", difficulty: "Easy", text: "Change to passive: 'The boy kicked the ball.'", options: ["The ball was kicked by the boy.", "The ball is kicked by the boy.", "The ball has been kicked by the boy.", "The ball were kicked by the boy."], answer: "The ball was kicked by the boy.", explanation: "Simple past active to simple past passive: Object + was/were + V3 + by + Subject." },
  { id: "ap_e2", topic: "Active/Passive Voice", difficulty: "Easy", text: "Change to passive: 'She writes a letter.'", options: ["A letter is written by her.", "A letter was written by her.", "A letter has been written by her.", "A letter will be written by her."], answer: "A letter is written by her.", explanation: "Simple present active to simple present passive: Object + is/am/are + V3 + by + Subject." },
  { id: "ap_e3", topic: "Active/Passive Voice", difficulty: "Easy", text: "Change to passive: 'They are playing cricket.'", options: ["Cricket is played by them.", "Cricket was being played by them.", "Cricket is being played by them.", "Cricket has been played by them."], answer: "Cricket is being played by them.", explanation: "Present continuous: Object + is/am/are + being + V3 + by + Subject." },
  { id: "ap_e4", topic: "Active/Passive Voice", difficulty: "Easy", text: "Change to active: 'A song was sung by Rita.'", options: ["Rita sang a song.", "Rita sings a song.", "Rita was singing a song.", "Rita has sung a song."], answer: "Rita sang a song.", explanation: "Simple past passive to simple past active: Subject + V2 + Object." },
  { id: "ap_e5", topic: "Active/Passive Voice", difficulty: "Easy", text: "Change to passive: 'The teacher will teach the lesson.'", options: ["The lesson will be taught by the teacher.", "The lesson was taught by the teacher.", "The lesson is taught by the teacher.", "The lesson would be taught by the teacher."], answer: "The lesson will be taught by the teacher.", explanation: "Simple future: Object + will be + V3 + by + Subject." },

  // Moderate
  { id: "ap_m1", topic: "Active/Passive Voice", difficulty: "Moderate", text: "Change the voice: 'Who broke the window?'", options: ["By whom was the window broken?", "The window was broken by who?", "Who had the window broken by?", "By whom the window was broken?"], answer: "By whom was the window broken?", explanation: "'Who' changes to 'By whom', followed by the helping verb before the subject." },
  { id: "ap_m2", topic: "Active/Passive Voice", difficulty: "Moderate", text: "Change to passive: 'Someone has stolen my purse.'", options: ["My purse has been stolen.", "My purse is stolen.", "My purse was stolen by someone.", "My purse had been stolen."], answer: "My purse has been stolen.", explanation: "Present perfect: Object + has/have been + V3. 'Someone' is omitted in passive." },
  { id: "ap_m3", topic: "Active/Passive Voice", difficulty: "Moderate", text: "Change to passive: 'The police were chasing the thief.'", options: ["The thief is being chased by the police.", "The thief was chased by the police.", "The thief was being chased by the police.", "The thief had been chased by the police."], answer: "The thief was being chased by the police.", explanation: "Past continuous: Object + was/were being + V3 + by + Subject." },
  { id: "ap_m4", topic: "Active/Passive Voice", difficulty: "Moderate", text: "Change to passive: 'Open the door.'", options: ["The door is opened.", "Let the door be opened.", "The door was opened.", "The door should be opened."], answer: "Let the door be opened.", explanation: "Imperative sentences use 'Let + Object + be + V3' in passive." },
  { id: "ap_m5", topic: "Active/Passive Voice", difficulty: "Moderate", text: "Change to passive: 'He had completed the work before sunset.'", options: ["The work had been completed by him before sunset.", "The work was completed by him before sunset.", "The work has been completed by him.", "The work would be completed by him."], answer: "The work had been completed by him before sunset.", explanation: "Past perfect: Object + had been + V3 + by + Subject." },
  { id: "ap_m6", topic: "Active/Passive Voice", difficulty: "Moderate", text: "Change to passive: 'Please help the poor.'", options: ["The poor should be helped.", "You are requested to help the poor.", "Let the poor be helped.", "The poor are helped."], answer: "You are requested to help the poor.", explanation: "Imperative with 'Please': You are requested + to + V1 + Object." },
  { id: "ap_m7", topic: "Active/Passive Voice", difficulty: "Moderate", text: "Change to passive: 'Do not pluck the flowers.'", options: ["The flowers should not be plucked.", "Let the flowers not be plucked.", "The flowers are not to be plucked.", "You are advised not to pluck the flowers."], answer: "Let the flowers not be plucked.", explanation: "Negative imperative: Let + Object + not + be + V3." },

  // Hard
  { id: "ap_h1", topic: "Active/Passive Voice", difficulty: "Hard", text: "Change to Passive Voice: 'People believe that he is a spy.'", options: ["He is believed to be a spy.", "That he is a spy is believed by people.", "It is being believed that he is a spy.", "He was believed as a spy by people."], answer: "He is believed to be a spy.", explanation: "'People believe that + clause' becomes 'Subject + is believed to + infinitive'." },
  { id: "ap_h2", topic: "Active/Passive Voice", difficulty: "Hard", text: "Change to passive: 'They made him the captain.'", options: ["He was made captain by them.", "He was made the captain by them.", "He has been made the captain.", "The captain was made of him."], answer: "He was made the captain by them.", explanation: "Verbs with two objects: Object(person) + was made + Object(complement) + by + Subject." },
  { id: "ap_h3", topic: "Active/Passive Voice", difficulty: "Hard", text: "Change to passive: 'It is time to close the shop.'", options: ["It is time for the shop to be closed.", "The shop should be closed now.", "The shop is to be closed.", "It was time the shop was closed."], answer: "It is time for the shop to be closed.", explanation: "'It is time to + V1 + Object' becomes 'It is time for + Object + to be + V3'." },
  { id: "ap_h4", topic: "Active/Passive Voice", difficulty: "Hard", text: "Change to passive: 'Who taught you English?'", options: ["By whom were you taught English?", "By whom was English taught to you?", "English was taught to you by whom?", "Who was English taught by?"], answer: "By whom were you taught English?", explanation: "'Who' becomes 'By whom' and the structure inverts: By whom + was/were + subject + V3." },
  { id: "ap_h5", topic: "Active/Passive Voice", difficulty: "Hard", text: "Change to passive: 'One should keep one's promises.'", options: ["Promises should be kept.", "One's promises should be kept by one.", "Promises are to be kept.", "Promises must be kept."], answer: "Promises should be kept.", explanation: "With indefinite subjects like 'one', the agent is dropped in passive voice." },

  // ═══════════════════════════════════════════════════════════════
  // DIRECT / INDIRECT SPEECH  (17 questions)
  // ═══════════════════════════════════════════════════════════════

  // Easy
  { id: "di_e1", topic: "Direct/Indirect Speech", difficulty: "Easy", text: "Change to indirect: He said, 'I am happy.'", options: ["He said that he was happy.", "He said that he is happy.", "He said that I am happy.", "He told that he was happy."], answer: "He said that he was happy.", explanation: "In indirect speech, 'am' changes to 'was' and 'I' changes to 'he'." },
  { id: "di_e2", topic: "Direct/Indirect Speech", difficulty: "Easy", text: "Change to indirect: She said, 'I like mangoes.'", options: ["She said that she liked mangoes.", "She said that she likes mangoes.", "She told that she liked mangoes.", "She said she like mangoes."], answer: "She said that she liked mangoes.", explanation: "'Like' (present) changes to 'liked' (past) in indirect speech." },
  { id: "di_e3", topic: "Direct/Indirect Speech", difficulty: "Easy", text: "Change to indirect: He said, 'I will come tomorrow.'", options: ["He said that he would come the next day.", "He said that he will come tomorrow.", "He said he would come tomorrow.", "He told that he will come the next day."], answer: "He said that he would come the next day.", explanation: "'Will' becomes 'would' and 'tomorrow' becomes 'the next day'." },
  { id: "di_e4", topic: "Direct/Indirect Speech", difficulty: "Easy", text: "Change to direct: She said that she was tired.", options: ["She said, 'I am tired.'", "She said, 'She is tired.'", "She said, 'I was tired.'", "She told, 'I am tired.'"], answer: "She said, 'I am tired.'", explanation: "'Was' in indirect becomes 'am' in direct speech, and 'she' becomes 'I'." },
  { id: "di_e5", topic: "Direct/Indirect Speech", difficulty: "Easy", text: "Change to indirect: He said, 'I am reading a book.'", options: ["He said that he was reading a book.", "He said that he is reading a book.", "He told he was reading a book.", "He said he reads a book."], answer: "He said that he was reading a book.", explanation: "'Am reading' (present continuous) becomes 'was reading' (past continuous)." },

  // Moderate
  { id: "di_m1", topic: "Direct/Indirect Speech", difficulty: "Moderate", text: "Change to indirect: He said to me, 'Where do you live?'", options: ["He asked me where I lived.", "He asked me where do I live.", "He told me where I lived.", "He said me where I lived."], answer: "He asked me where I lived.", explanation: "In indirect questions, 'said to' becomes 'asked', with normal word order (no inversion)." },
  { id: "di_m2", topic: "Direct/Indirect Speech", difficulty: "Moderate", text: "Change to indirect: She said, 'Let us go for a walk.'", options: ["She suggested that they should go for a walk.", "She said they go for a walk.", "She told to go for a walk.", "She advised that they went for a walk."], answer: "She suggested that they should go for a walk.", explanation: "'Let us' in direct speech is reported using 'suggested that they should...'." },
  { id: "di_m3", topic: "Direct/Indirect Speech", difficulty: "Moderate", text: "Change to indirect: The teacher said to the students, 'Work hard.'", options: ["The teacher advised the students to work hard.", "The teacher told the students work hard.", "The teacher said the students to work hard.", "The teacher ordered the students that work hard."], answer: "The teacher advised the students to work hard.", explanation: "Imperative sentences: 'said to' becomes 'advised/ordered/requested' + Object + to + V1." },
  { id: "di_m4", topic: "Direct/Indirect Speech", difficulty: "Moderate", text: "Change to indirect: He said, 'Alas! I am ruined.'", options: ["He exclaimed with sorrow that he was ruined.", "He said sadly that he was ruined.", "He shouted that he was ruined.", "He told that he is ruined."], answer: "He exclaimed with sorrow that he was ruined.", explanation: "Exclamatory sentences with 'Alas!' use 'exclaimed with sorrow/grief that...'." },
  { id: "di_m5", topic: "Direct/Indirect Speech", difficulty: "Moderate", text: "Change to indirect: She said to him, 'Please help me.'", options: ["She requested him to help her.", "She told him to help her.", "She said him to be helped.", "She asked him that help her."], answer: "She requested him to help her.", explanation: "'Please' indicates a request: Subject + requested + Object + to + V1." },
  { id: "di_m6", topic: "Direct/Indirect Speech", difficulty: "Moderate", text: "Change to indirect: He said, 'Did you finish the work?'", options: ["He asked whether I had finished the work.", "He asked did I finish the work.", "He told if I finished the work.", "He said had I finished the work."], answer: "He asked whether I had finished the work.", explanation: "Yes/No questions use 'whether/if'; 'did finish' becomes 'had finished'." },
  { id: "di_m7", topic: "Direct/Indirect Speech", difficulty: "Moderate", text: "Change to indirect: He said, 'Hurrah! We have won.'", options: ["He exclaimed with joy that they had won.", "He shouted that they won.", "He said happily that they have won.", "He told that they had won."], answer: "He exclaimed with joy that they had won.", explanation: "'Hurrah!' indicates joy: 'exclaimed with joy that...' + tense shift." },

  // Hard
  { id: "di_h1", topic: "Direct/Indirect Speech", difficulty: "Hard", text: "Change to indirect: He said, 'Had I known, I would have helped.'", options: ["He said that had he known, he would have helped.", "He said that if he had known, he would have helped.", "He told that if he knew, he would help.", "He said that if he would know, he would have helped."], answer: "He said that if he had known, he would have helped.", explanation: "Past unreal conditionals retain their form but 'Had I' becomes 'if he had'." },
  { id: "di_h2", topic: "Direct/Indirect Speech", difficulty: "Hard", text: "Change to indirect: The judge said, 'Let the accused be released.'", options: ["The judge ordered that the accused should be released.", "The judge said the accused be released.", "The judge told to release the accused.", "The judge requested that accused be released."], answer: "The judge ordered that the accused should be released.", explanation: "'Let + Object + be + V3' (authoritative) changes to 'ordered that + Subject + should be + V3'." },
  { id: "di_h3", topic: "Direct/Indirect Speech", difficulty: "Hard", text: "Change to indirect: She said to me, 'Would you mind closing the door?'", options: ["She asked me whether I would mind closing the door.", "She told me to close the door.", "She requested me would I mind closing the door.", "She asked me if I minded closing the door."], answer: "She asked me whether I would mind closing the door.", explanation: "Polite requests with 'would you mind' retain 'whether/if + subject + would mind + gerund'." },
  { id: "di_h4", topic: "Direct/Indirect Speech", difficulty: "Hard", text: "Change to indirect: He said, 'I wish I were a bird.'", options: ["He wished that he were a bird.", "He said that he wished he was a bird.", "He wished he had been a bird.", "He told that he wishes he were a bird."], answer: "He wished that he were a bird.", explanation: "'I wish I were' expresses an unreal wish. In indirect, it becomes 'He wished that he were' (subjunctive retained)." },
  { id: "di_h5", topic: "Direct/Indirect Speech", difficulty: "Hard", text: "Change to indirect: 'Do not touch the exhibits,' the guard said to the visitors.", options: ["The guard warned the visitors not to touch the exhibits.", "The guard told the visitors do not touch the exhibits.", "The guard said to visitors that do not touch the exhibits.", "The guard ordered the visitors don't touch the exhibits."], answer: "The guard warned the visitors not to touch the exhibits.", explanation: "Negative imperative: Subject + warned/forbade + Object + not + to + V1 + Object." },

  // ═══════════════════════════════════════════════════════════════
  // FILL IN THE BLANKS  (18 questions)
  // ═══════════════════════════════════════════════════════════════

  // Easy
  { id: "fb_e1", topic: "Fill in the Blanks", difficulty: "Easy", text: "I am confident _______ winning the match.", options: ["of", "in", "to", "for"], answer: "of", explanation: "'Confident' is generally followed by the preposition 'of'." },
  { id: "fb_e2", topic: "Fill in the Blanks", difficulty: "Easy", text: "She is good _______ painting.", options: ["in", "at", "on", "with"], answer: "at", explanation: "'Good at' is the correct preposition to indicate skill or proficiency." },
  { id: "fb_e3", topic: "Fill in the Blanks", difficulty: "Easy", text: "He is fond _______ music.", options: ["of", "in", "at", "with"], answer: "of", explanation: "'Fond of' is the correct collocation meaning to like something." },
  { id: "fb_e4", topic: "Fill in the Blanks", difficulty: "Easy", text: "The match was called _______ due to rain.", options: ["on", "off", "up", "out"], answer: "off", explanation: "'Called off' means cancelled." },
  { id: "fb_e5", topic: "Fill in the Blanks", difficulty: "Easy", text: "We must abide _______ the rules.", options: ["with", "by", "to", "on"], answer: "by", explanation: "'Abide by' means to follow or comply with." },
  { id: "fb_e6", topic: "Fill in the Blanks", difficulty: "Easy", text: "She takes _______ her mother in looks.", options: ["after", "to", "for", "on"], answer: "after", explanation: "'Take after' means to resemble a parent or relative in appearance." },

  // Moderate
  { id: "fb_m1", topic: "Fill in the Blanks", difficulty: "Moderate", text: "He could not _______ his anger.", options: ["put up", "hold back", "look after", "take off"], answer: "hold back", explanation: "'Hold back' means to control or restrain oneself." },
  { id: "fb_m2", topic: "Fill in the Blanks", difficulty: "Moderate", text: "The accused was absolved _______ all charges.", options: ["of", "from", "with", "for"], answer: "of", explanation: "'Absolved of' is used specifically for guilt/charges." },
  { id: "fb_m3", topic: "Fill in the Blanks", difficulty: "Moderate", text: "She has a flair _______ writing.", options: ["of", "for", "in", "at"], answer: "for", explanation: "'Flair for' means a natural talent for something." },
  { id: "fb_m4", topic: "Fill in the Blanks", difficulty: "Moderate", text: "He was accused _______ theft.", options: ["for", "of", "with", "on"], answer: "of", explanation: "'Accused of' is the correct preposition for charges." },
  { id: "fb_m5", topic: "Fill in the Blanks", difficulty: "Moderate", text: "The new policy is conducive _______ growth.", options: ["for", "to", "of", "in"], answer: "to", explanation: "'Conducive to' means making something possible or likely." },
  { id: "fb_m6", topic: "Fill in the Blanks", difficulty: "Moderate", text: "He abstained _______ voting.", options: ["of", "from", "in", "to"], answer: "from", explanation: "'Abstain from' means to refrain from doing something." },
  { id: "fb_m7", topic: "Fill in the Blanks", difficulty: "Moderate", text: "The manager dispensed _______ his services.", options: ["of", "with", "off", "from"], answer: "with", explanation: "'Dispense with' means to get rid of or manage without." },

  // Hard
  { id: "fb_h1", topic: "Fill in the Blanks", difficulty: "Hard", text: "You should not bear a _______ against anyone.", options: ["grudge", "hate", "malice", "vengeance"], answer: "grudge", explanation: "The correct collocation is 'bear a grudge'." },
  { id: "fb_h2", topic: "Fill in the Blanks", difficulty: "Hard", text: "His proposal was tantamount _______ a threat.", options: ["to", "of", "with", "as"], answer: "to", explanation: "'Tantamount to' means equivalent in seriousness to." },
  { id: "fb_h3", topic: "Fill in the Blanks", difficulty: "Hard", text: "She was _______ in her praise of the students.", options: ["profuse", "diffuse", "refuse", "confuse"], answer: "profuse", explanation: "'Profuse' means plentiful, abundant — 'profuse in praise' is the correct usage." },
  { id: "fb_h4", topic: "Fill in the Blanks", difficulty: "Hard", text: "The committee decided to _______ the decision to the next meeting.", options: ["defer", "differ", "refer", "confer"], answer: "defer", explanation: "'Defer' means to postpone or put off to a later time." },
  { id: "fb_h5", topic: "Fill in the Blanks", difficulty: "Hard", text: "He has a _______ for collecting rare stamps.", options: ["penchant", "pendant", "pennant", "peasant"], answer: "penchant", explanation: "'Penchant' means a strong or habitual liking for something." },

  // ═══════════════════════════════════════════════════════════════
  // READING COMPREHENSION  (16 questions — 4 passages)
  // ═══════════════════════════════════════════════════════════════

  // Passage 1 — Easy
  { id: "rc_e1", topic: "Comprehension", difficulty: "Easy",
    passage: "The sun is the primary source of energy for Earth. It provides light and heat that sustain life. Plants use sunlight to make food through photosynthesis. Without the sun, the Earth would be a cold, dark, lifeless place. The sun also drives weather patterns and ocean currents.",
    text: "What is the primary source of energy for Earth?",
    options: ["The moon", "The sun", "The wind", "The ocean"], answer: "The sun",
    explanation: "The passage clearly states: 'The sun is the primary source of energy for Earth.'" },
  { id: "rc_e2", topic: "Comprehension", difficulty: "Easy",
    passage: "The sun is the primary source of energy for Earth. It provides light and heat that sustain life. Plants use sunlight to make food through photosynthesis. Without the sun, the Earth would be a cold, dark, lifeless place. The sun also drives weather patterns and ocean currents.",
    text: "How do plants make food?",
    options: ["Through respiration", "Through photosynthesis", "Through decomposition", "Through evaporation"], answer: "Through photosynthesis",
    explanation: "The passage says: 'Plants use sunlight to make food through photosynthesis.'" },
  { id: "rc_e3", topic: "Comprehension", difficulty: "Easy",
    passage: "The sun is the primary source of energy for Earth. It provides light and heat that sustain life. Plants use sunlight to make food through photosynthesis. Without the sun, the Earth would be a cold, dark, lifeless place. The sun also drives weather patterns and ocean currents.",
    text: "What would happen without the sun?",
    options: ["Earth would become warmer", "Earth would have more light", "Earth would be cold, dark, and lifeless", "Nothing would change"], answer: "Earth would be cold, dark, and lifeless",
    explanation: "The passage states: 'Without the sun, the Earth would be a cold, dark, lifeless place.'" },
  { id: "rc_e4", topic: "Comprehension", difficulty: "Easy",
    passage: "The sun is the primary source of energy for Earth. It provides light and heat that sustain life. Plants use sunlight to make food through photosynthesis. Without the sun, the Earth would be a cold, dark, lifeless place. The sun also drives weather patterns and ocean currents.",
    text: "What else does the sun drive besides sustaining life?",
    options: ["Earthquakes and volcanoes", "Weather patterns and ocean currents", "Seasons and tides only", "Forest fires"], answer: "Weather patterns and ocean currents",
    explanation: "The passage says: 'The sun also drives weather patterns and ocean currents.'" },

  // Passage 2 — Moderate
  { id: "rc_m1", topic: "Comprehension", difficulty: "Moderate",
    passage: "The Industrial Revolution, which began in Britain in the late 18th century, transformed agrarian economies into industrial powerhouses. Innovations like the steam engine renovated manufacturing and transportation. While it led to unprecedented economic growth, it also caused significant social upheaval, including urbanization, child labor, and poor working conditions in factories.",
    text: "Where did the Industrial Revolution begin?",
    options: ["France", "Germany", "Britain", "America"], answer: "Britain",
    explanation: "The passage states it 'began in Britain in the late 18th century'." },
  { id: "rc_m2", topic: "Comprehension", difficulty: "Moderate",
    passage: "The Industrial Revolution, which began in Britain in the late 18th century, transformed agrarian economies into industrial powerhouses. Innovations like the steam engine renovated manufacturing and transportation. While it led to unprecedented economic growth, it also caused significant social upheaval, including urbanization, child labor, and poor working conditions in factories.",
    text: "What was one negative consequence of the Industrial Revolution?",
    options: ["Decreased population", "Child labor", "Reduced trade", "Agricultural growth"], answer: "Child labor",
    explanation: "The passage lists 'child labor' as one of the negative social effects." },
  { id: "rc_m3", topic: "Comprehension", difficulty: "Moderate",
    passage: "The Industrial Revolution, which began in Britain in the late 18th century, transformed agrarian economies into industrial powerhouses. Innovations like the steam engine renovated manufacturing and transportation. While it led to unprecedented economic growth, it also caused significant social upheaval, including urbanization, child labor, and poor working conditions in factories.",
    text: "Which innovation is specifically mentioned in the passage?",
    options: ["The telephone", "The printing press", "The steam engine", "Electricity"], answer: "The steam engine",
    explanation: "The passage mentions 'Innovations like the steam engine'." },

  // Passage 3 — Moderate
  { id: "rc_m4", topic: "Comprehension", difficulty: "Moderate",
    passage: "Mahatma Gandhi believed in the principles of non-violence and truth. He led several movements against British rule in India, including the Salt March in 1930. His philosophy of 'Satyagraha' or passive resistance inspired civil rights movements worldwide. Gandhi emphasized self-reliance through the concept of 'Swadeshi', encouraging Indians to use homemade goods.",
    text: "What is 'Satyagraha'?",
    options: ["Armed rebellion", "Passive resistance", "Economic boycott", "Trade agreement"], answer: "Passive resistance",
    explanation: "The passage defines Satyagraha as 'passive resistance'." },
  { id: "rc_m5", topic: "Comprehension", difficulty: "Moderate",
    passage: "Mahatma Gandhi believed in the principles of non-violence and truth. He led several movements against British rule in India, including the Salt March in 1930. His philosophy of 'Satyagraha' or passive resistance inspired civil rights movements worldwide. Gandhi emphasized self-reliance through the concept of 'Swadeshi', encouraging Indians to use homemade goods.",
    text: "When did the Salt March take place?",
    options: ["1920", "1930", "1942", "1947"], answer: "1930",
    explanation: "The passage clearly states 'the Salt March in 1930'." },
  { id: "rc_m6", topic: "Comprehension", difficulty: "Moderate",
    passage: "Mahatma Gandhi believed in the principles of non-violence and truth. He led several movements against British rule in India, including the Salt March in 1930. His philosophy of 'Satyagraha' or passive resistance inspired civil rights movements worldwide. Gandhi emphasized self-reliance through the concept of 'Swadeshi', encouraging Indians to use homemade goods.",
    text: "What did the concept of 'Swadeshi' encourage?",
    options: ["International trade", "Using homemade goods", "British education", "Industrial growth"], answer: "Using homemade goods",
    explanation: "The passage says Gandhi encouraged 'Indians to use homemade goods' through Swadeshi." },

  // Passage 4 — Hard
  { id: "rc_h1", topic: "Comprehension", difficulty: "Hard",
    passage: "Although the exact origins of chess are debated, it is widely believed to have originated in India during the Gupta Empire. The game traveled to Persia, where it became embedded in the culture of the nobility. Following the Islamic conquest of Persia, chess spread through the Islamic world and eventually to Europe. By the 15th century, the rules of the game were modified to resemble the modern game we play today.",
    text: "Based on the passage, what happened immediately after the Islamic conquest of Persia?",
    options: ["Chess was invented in India.", "The rules were modified to the modern version.", "Chess spread through the Islamic world.", "Chess became embedded in Persian nobility culture."],
    answer: "Chess spread through the Islamic world.",
    explanation: "The passage states: 'Following the Islamic conquest of Persia, chess spread through the Islamic world.'" },
  { id: "rc_h2", topic: "Comprehension", difficulty: "Hard",
    passage: "Although the exact origins of chess are debated, it is widely believed to have originated in India during the Gupta Empire. The game traveled to Persia, where it became embedded in the culture of the nobility. Following the Islamic conquest of Persia, chess spread through the Islamic world and eventually to Europe. By the 15th century, the rules of the game were modified to resemble the modern game we play today.",
    text: "What can be inferred about the rules of chess prior to the 15th century?",
    options: ["They were lost during the Islamic conquest.", "They were different from the modern game.", "They were identical to the modern rules.", "They were only understood by the Persian nobility."],
    answer: "They were different from the modern game.",
    explanation: "'By the 15th century, the rules were modified to resemble the modern game', implying they were different before." },
  { id: "rc_h3", topic: "Comprehension", difficulty: "Hard",
    passage: "Climate change represents one of the most significant challenges facing humanity. Rising global temperatures, caused primarily by the burning of fossil fuels, are leading to melting polar ice caps, rising sea levels, and more frequent extreme weather events. Scientists warn that without dramatic reductions in greenhouse gas emissions, the consequences could be irreversible, potentially displacing millions and threatening global food security.",
    text: "What is the primary cause of rising global temperatures according to the passage?",
    options: ["Deforestation", "Overpopulation", "Burning of fossil fuels", "Natural volcanic activity"],
    answer: "Burning of fossil fuels",
    explanation: "The passage states temperatures are 'caused primarily by the burning of fossil fuels'." },
  { id: "rc_h4", topic: "Comprehension", difficulty: "Hard",
    passage: "Climate change represents one of the most significant challenges facing humanity. Rising global temperatures, caused primarily by the burning of fossil fuels, are leading to melting polar ice caps, rising sea levels, and more frequent extreme weather events. Scientists warn that without dramatic reductions in greenhouse gas emissions, the consequences could be irreversible, potentially displacing millions and threatening global food security.",
    text: "What does the passage suggest about the consequences of inaction on climate change?",
    options: ["They will be minor and manageable.", "They could be irreversible.", "They will only affect coastal areas.", "Scientists are not concerned."],
    answer: "They could be irreversible.",
    explanation: "The passage warns 'the consequences could be irreversible'." },

  // ═══════════════════════════════════════════════════════════════
  // ONE WORD SUBSTITUTION  (17 questions)
  // ═══════════════════════════════════════════════════════════════

  // Easy
  { id: "ow_e1", topic: "One Word Substitution", difficulty: "Easy", text: "A person who eats too much:", options: ["Glutton", "Vegetarian", "Cannibal", "Herbivore"], answer: "Glutton", explanation: "A glutton is an excessively greedy eater." },
  { id: "ow_e2", topic: "One Word Substitution", difficulty: "Easy", text: "A place where birds are kept:", options: ["Apiary", "Aquarium", "Aviary", "Kennel"], answer: "Aviary", explanation: "An aviary is a large enclosure for keeping birds." },
  { id: "ow_e3", topic: "One Word Substitution", difficulty: "Easy", text: "A person who can speak two languages:", options: ["Polyglot", "Bilingual", "Linguist", "Translator"], answer: "Bilingual", explanation: "Bilingual means able to speak two languages fluently." },
  { id: "ow_e4", topic: "One Word Substitution", difficulty: "Easy", text: "A government by the rich:", options: ["Democracy", "Theocracy", "Plutocracy", "Autocracy"], answer: "Plutocracy", explanation: "Plutocracy is government by the wealthy." },
  { id: "ow_e5", topic: "One Word Substitution", difficulty: "Easy", text: "Study of the human mind:", options: ["Biology", "Sociology", "Psychology", "Geology"], answer: "Psychology", explanation: "Psychology is the scientific study of the human mind and its functions." },
  { id: "ow_e6", topic: "One Word Substitution", difficulty: "Easy", text: "One who is unable to pay debts:", options: ["Insolvent", "Indolent", "Solvent", "Volunteer"], answer: "Insolvent", explanation: "Insolvent means unable to pay debts owed — bankrupt." },

  // Moderate
  { id: "ow_m1", topic: "One Word Substitution", difficulty: "Moderate", text: "A person who hates mankind:", options: ["Philanthropist", "Misanthrope", "Misogynist", "Narcissist"], answer: "Misanthrope", explanation: "A misanthrope is a person who dislikes humankind." },
  { id: "ow_m2", topic: "One Word Substitution", difficulty: "Moderate", text: "One who speaks many languages:", options: ["Bilingual", "Polyglot", "Linguist", "Interpreter"], answer: "Polyglot", explanation: "A polyglot is a person who knows and is able to use several languages." },
  { id: "ow_m3", topic: "One Word Substitution", difficulty: "Moderate", text: "A speech made without preparation:", options: ["Extempore", "Eulogy", "Soliloquy", "Dialogue"], answer: "Extempore", explanation: "Extempore means spoken or done without preparation." },
  { id: "ow_m4", topic: "One Word Substitution", difficulty: "Moderate", text: "One who walks in sleep:", options: ["Somnambulist", "Somniloquist", "Egotist", "Fatalist"], answer: "Somnambulist", explanation: "A somnambulist is a person who walks in their sleep." },
  { id: "ow_m5", topic: "One Word Substitution", difficulty: "Moderate", text: "Murder of a king:", options: ["Homicide", "Genocide", "Regicide", "Fratricide"], answer: "Regicide", explanation: "Regicide refers to the killing of a king." },
  { id: "ow_m6", topic: "One Word Substitution", difficulty: "Moderate", text: "A written statement about the character of a person:", options: ["Certificate", "Testimonial", "Credential", "Warrant"], answer: "Testimonial", explanation: "A testimonial is a formal statement testifying to someone's character and qualifications." },

  // Hard
  { id: "ow_h1", topic: "One Word Substitution", difficulty: "Hard", text: "A disease that spreads over a whole country or the whole world:", options: ["Endemic", "Epidemic", "Pandemic", "Sporadic"], answer: "Pandemic", explanation: "A pandemic is prevalent over a whole country or the world." },
  { id: "ow_h2", topic: "One Word Substitution", difficulty: "Hard", text: "One who does not believe in the existence of God:", options: ["Agnostic", "Atheist", "Theist", "Heretic"], answer: "Atheist", explanation: "An atheist is a person who disbelieves or lacks belief in the existence of God." },
  { id: "ow_h3", topic: "One Word Substitution", difficulty: "Hard", text: "A word or practice that has gone out of use:", options: ["Antique", "Ancient", "Obsolete", "Archaic"], answer: "Obsolete", explanation: "Obsolete means no longer produced or used; out of date." },
  { id: "ow_h4", topic: "One Word Substitution", difficulty: "Hard", text: "Government by a small group of powerful people:", options: ["Monarchy", "Oligarchy", "Aristocracy", "Democracy"], answer: "Oligarchy", explanation: "Oligarchy is a form of government in which power rests with a small number of people." },
  { id: "ow_h5", topic: "One Word Substitution", difficulty: "Hard", text: "To officially end a law, agreement, or practice:", options: ["Abrogate", "Abdicate", "Abbreviate", "Alleviate"], answer: "Abrogate", explanation: "Abrogate means to repeal or do away with a law, right, or formal agreement." },

  // ═══════════════════════════════════════════════════════════════
  // SENTENCE REARRANGEMENT  (15 questions)
  // ═══════════════════════════════════════════════════════════════

  // Easy
  { id: "sr_e1", topic: "Sentence Rearrangement", difficulty: "Easy", text: "Rearrange to form a sentence:\nP: to the market\nQ: every Sunday\nR: she goes\nS: to buy vegetables", options: ["R P S Q", "R P Q S", "Q R P S", "P R S Q"], answer: "R P S Q", explanation: "'She goes to the market to buy vegetables every Sunday' is the logical arrangement." },
  { id: "sr_e2", topic: "Sentence Rearrangement", difficulty: "Easy", text: "Rearrange:\nP: a beautiful\nQ: she wore\nR: dress\nS: red", options: ["Q P S R", "P S R Q", "Q S P R", "S P Q R"], answer: "Q P S R", explanation: "'She wore a beautiful red dress' follows proper adjective order." },
  { id: "sr_e3", topic: "Sentence Rearrangement", difficulty: "Easy", text: "Rearrange:\nP: the children\nQ: in the park\nR: were playing\nS: happily", options: ["P R S Q", "P S R Q", "Q P R S", "R P Q S"], answer: "P R S Q", explanation: "'The children were playing happily in the park' is the correct sequence." },
  { id: "sr_e4", topic: "Sentence Rearrangement", difficulty: "Easy", text: "Rearrange:\nP: early in the morning\nQ: the birds\nR: sing\nS: sweetly", options: ["Q R S P", "P Q R S", "R Q S P", "Q S R P"], answer: "Q R S P", explanation: "'The birds sing sweetly early in the morning' is the logical order." },

  // Moderate
  { id: "sr_m1", topic: "Sentence Rearrangement", difficulty: "Moderate", text: "Rearrange the fragments:\nP: decided to go\nQ: it was raining\nR: we\nS: even though", options: ["R P S Q", "S Q R P", "R S Q P", "Q S R P"], answer: "R P S Q", explanation: "'We decided to go even though it was raining' logically connects subject+verb+clause." },
  { id: "sr_m2", topic: "Sentence Rearrangement", difficulty: "Moderate", text: "Rearrange to form a paragraph:\nP: The boy found a wallet on the street.\nQ: He gave the wallet to the police.\nR: He opened it to find an ID.\nS: The police thanked him for his honesty.", options: ["P R Q S", "P Q R S", "R P Q S", "Q S P R"], answer: "P R Q S", explanation: "Chronological: Finding wallet → Checking ID → Giving to police → Police thanking." },
  { id: "sr_m3", topic: "Sentence Rearrangement", difficulty: "Moderate", text: "Rearrange:\nP: finished his homework\nQ: he went out to play\nR: after he had\nS: with his friends", options: ["R P Q S", "Q S R P", "P R Q S", "R Q P S"], answer: "R P Q S", explanation: "'After he had finished his homework, he went out to play with his friends.'" },
  { id: "sr_m4", topic: "Sentence Rearrangement", difficulty: "Moderate", text: "Arrange in correct order:\n1: Water is essential for life.\n2: Hence, we must conserve water.\n3: Many regions face water scarcity.\n4: Pollution further reduces clean water supply.", options: ["1 3 4 2", "3 1 4 2", "1 4 3 2", "2 1 3 4"], answer: "1 3 4 2", explanation: "Introduction → Problem → Worsening → Conclusion: 1 3 4 2." },
  { id: "sr_m5", topic: "Sentence Rearrangement", difficulty: "Moderate", text: "Rearrange:\nP: Reading books\nQ: is a great habit\nR: that helps\nS: in developing knowledge", options: ["P Q R S", "R S P Q", "Q P R S", "P R S Q"], answer: "P Q R S", explanation: "'Reading books is a great habit that helps in developing knowledge.'" },
  { id: "sr_m6", topic: "Sentence Rearrangement", difficulty: "Moderate", text: "Arrange:\n1: She studied very hard for the exam.\n2: Finally, she topped the class.\n3: She wanted to make her parents proud.\n4: Her dedication paid off.", options: ["3 1 4 2", "1 3 4 2", "1 2 3 4", "3 1 2 4"], answer: "3 1 4 2", explanation: "Motivation → Effort → Result → Achievement: 3 1 4 2." },

  // Hard
  { id: "sr_h1", topic: "Sentence Rearrangement", difficulty: "Hard", text: "Rearrange to form a logical paragraph:\nP: In 1914, the war broke out in Europe.\nQ: Consequently, global trade was severely disrupted.\nR: It initially involved only a few nations, but soon escalated.\nS: Millions of young men were sent to the frontlines.", options: ["P Q R S", "P R S Q", "R P S Q", "P S R Q"], answer: "P R S Q", explanation: "P establishes context. R elaborates. S details human impact. Q details consequences." },
  { id: "sr_h2", topic: "Sentence Rearrangement", difficulty: "Hard", text: "Arrange correctly:\nP: However, they face numerous challenges.\nQ: Small businesses are the backbone of the economy.\nR: A lack of access to capital is a primary hurdle.\nS: Therefore, government support programs are crucial.", options: ["Q P R S", "R S P Q", "Q R P S", "P Q R S"], answer: "Q P R S", explanation: "Q introduces topic. P adds contrast (challenges). R specifies. S concludes with solution." },
  { id: "sr_h3", topic: "Sentence Rearrangement", difficulty: "Hard", text: "Arrange:\n1: The internet has revolutionized communication.\n2: However, it has also raised concerns about privacy.\n3: Social media platforms connect billions of people.\n4: Governments are now enacting data protection laws.\n5: Balancing connectivity and privacy remains a major challenge.", options: ["1 3 2 4 5", "3 1 2 4 5", "1 2 3 4 5", "2 1 3 5 4"], answer: "1 3 2 4 5", explanation: "Introduction → Elaboration → Contrast → Response → Conclusion." },
  { id: "sr_h4", topic: "Sentence Rearrangement", difficulty: "Hard", text: "Arrange:\nP: Einstein published his theory of relativity.\nQ: This theory transformed our understanding of space and time.\nR: It was initially met with skepticism by many scientists.\nS: Eventually, experimental evidence confirmed his predictions.", options: ["P Q R S", "P R Q S", "Q P R S", "P R S Q"], answer: "P Q R S", explanation: "Event → Impact → Reaction → Confirmation: P Q R S." },
  { id: "sr_h5", topic: "Sentence Rearrangement", difficulty: "Hard", text: "Arrange:\n1: Education is the foundation of national development.\n2: Investing in education yields long-term economic benefits.\n3: Unfortunately, many developing nations lack adequate educational infrastructure.\n4: International aid can help bridge this gap.\n5: Ultimately, educated citizens drive innovation and progress.", options: ["1 2 3 4 5", "1 3 4 2 5", "2 1 3 4 5", "1 5 3 4 2"], answer: "1 3 4 2 5", explanation: "Thesis → Problem → Solution → Benefit → Conclusion." },

  // ═══════════════════════════════════════════════════════════════
  // SPELLING & COLLOCATIONS  (17 questions)
  // ═══════════════════════════════════════════════════════════════

  // Easy
  { id: "sp_e1", topic: "Spelling", difficulty: "Easy", text: "Choose the correctly spelt word.", options: ["Recieve", "Receive", "Receeve", "Riceive"], answer: "Receive", explanation: "The correct spelling follows 'i before e except after c'." },
  { id: "sp_e2", topic: "Spelling", difficulty: "Easy", text: "Choose the correctly spelt word.", options: ["Accomodation", "Accommodation", "Acomodation", "Acommodation"], answer: "Accommodation", explanation: "Accommodation has double 'c' and double 'm'." },
  { id: "sp_e3", topic: "Spelling", difficulty: "Easy", text: "Choose the correctly spelt word.", options: ["Occassion", "Ocasion", "Occasion", "Ocassion"], answer: "Occasion", explanation: "Occasion has double 'c' and single 's'." },
  { id: "sp_e4", topic: "Spelling", difficulty: "Easy", text: "Choose the correctly spelt word.", options: ["Neccessary", "Necessary", "Neccesary", "Necesary"], answer: "Necessary", explanation: "Necessary: one 'c' and double 's'." },
  { id: "sp_e5", topic: "Spelling", difficulty: "Easy", text: "Choose the correctly spelt word.", options: ["Beutiful", "Beautiful", "Beautifull", "Beatiful"], answer: "Beautiful", explanation: "Beautiful: b-e-a-u-t-i-f-u-l." },
  { id: "sp_e6", topic: "Spelling", difficulty: "Easy", text: "Choose the correctly spelt word.", options: ["Definately", "Definatly", "Definitely", "Defintely"], answer: "Definitely", explanation: "Definitely: d-e-f-i-n-i-t-e-l-y." },

  // Moderate
  { id: "sp_m1", topic: "Spelling", difficulty: "Moderate", text: "Choose the correctly spelt word.", options: ["Occurence", "Occurrence", "Occurrance", "Ocurrence"], answer: "Occurrence", explanation: "Occurrence: double 'c', double 'r', -ence." },
  { id: "sp_m2", topic: "Spelling", difficulty: "Moderate", text: "Choose the correctly spelt word.", options: ["Embarassment", "Embarrassment", "Embarrasment", "Embarassement"], answer: "Embarrassment", explanation: "Embarrassment: double 'r', double 's'." },
  { id: "sp_m3", topic: "Spelling", difficulty: "Moderate", text: "Choose the correctly spelt word.", options: ["Consciencious", "Conscientious", "Conscentious", "Conscientous"], answer: "Conscientious", explanation: "Conscientious: c-o-n-s-c-i-e-n-t-i-o-u-s." },
  { id: "sp_m4", topic: "Collocations", difficulty: "Moderate", text: "Choose the correct collocation: He made a ___ impression.", options: ["big", "large", "strong", "heavy"], answer: "strong", explanation: "'Strong impression' is the correct collocation in English." },
  { id: "sp_m5", topic: "Collocations", difficulty: "Moderate", text: "Choose the correct collocation: She ___ a mistake.", options: ["did", "made", "took", "had"], answer: "made", explanation: "'Make a mistake' is the correct collocation, not 'do a mistake'." },
  { id: "sp_m6", topic: "Collocations", difficulty: "Moderate", text: "Choose the correct collocation: He ___ his best in the exam.", options: ["made", "took", "did", "gave"], answer: "did", explanation: "'Do one's best' is the correct collocation." },

  // Hard
  { id: "sp_h1", topic: "Spelling", difficulty: "Hard", text: "Choose the correctly spelt word.", options: ["Supercede", "Superseed", "Supersede", "Superceed"], answer: "Supersede", explanation: "Supersede is the only English word ending in '-sede'." },
  { id: "sp_h2", topic: "Spelling", difficulty: "Hard", text: "Choose the correctly spelt word.", options: ["Manoeuver", "Manoeuvre", "Maneuver", "Maneuvre"], answer: "Manoeuvre", explanation: "Manoeuvre is the British English spelling (Maneuver is American)." },
  { id: "sp_h3", topic: "Collocations", difficulty: "Hard", text: "Choose the correct collocation: The company ___ bankruptcy.", options: ["declared", "filed for", "made", "did"], answer: "filed for", explanation: "'File for bankruptcy' is the correct legal collocation." },
  { id: "sp_h4", topic: "Collocations", difficulty: "Hard", text: "Choose the correct collocation: He ___ a promise to his mother.", options: ["did", "made", "gave", "took"], answer: "made", explanation: "'Make a promise' is the correct collocation." },
  { id: "sp_h5", topic: "Collocations", difficulty: "Hard", text: "Choose the correct collocation: She ___ an apology.", options: ["made", "gave", "offered", "told"], answer: "offered", explanation: "While 'made an apology' is acceptable, 'offered an apology' is the more formal and correct collocation." },
];
