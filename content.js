/* Holiday Quest — starter content bank (v1).
   After the kids finish onboarding, Claude rewrites the interest quests and adds
   custom tasks from their answers. Maths and spelling questions are generated
   in generators.js, so they never run out. */
window.HQ_CONTENT = {
  version: 'starter-1',

  interestOptions: ['Space', 'Animals', 'Dinosaurs', 'Ocean', 'Sport', 'Soccer', 'Art & drawing', 'Music', 'Cooking', 'Science experiments',
    'Building & engineering', 'Coding & robots', 'Weather', 'Human body', 'History', 'Countries', 'Bugs', 'Volcanoes', 'Cars & machines',
    'Writing stories', 'Puzzles & magic', 'Plants & gardening', 'Dance', 'Inventions'],

  struggleOptions: [
    { label: 'Times tables', topic: 'mult' }, { label: 'Division', topic: 'division' }, { label: 'Adding & taking away', topic: 'addsub' },
    { label: 'Fractions', topic: 'fractions' }, { label: 'Place value & big numbers', topic: 'placevalue' }, { label: 'Telling time', topic: 'time' },
    { label: 'Money', topic: 'money' }, { label: 'Maths word problems', topic: 'problem' }, { label: 'Spelling', topic: 'spelling' },
    { label: 'Grammar & punctuation', topic: 'grammar' }, { label: 'Reading', topic: 'reading' }, { label: 'Writing stories', topic: 'writing' },
    { label: 'Science', topic: 'science' }
  ],

  topicNames: {
    mult: 'Multiplication', division: 'Division', addsub: 'Adding & taking away', fractions: 'Fractions', placevalue: 'Place value',
    time: 'Time', money: 'Money', problem: 'Word problems', spelling: 'Spelling', grammar: 'Grammar & punctuation',
    reading: 'Reading', writing: 'Writing', science: 'Science'
  },

  spelling: {
    3: ['because', 'friend', 'could', 'would', 'should', 'people', 'before', 'around', 'every', 'after', 'again', 'brought', 'school', 'little', 'happen', 'heard', 'answer', 'sometimes', 'thought', 'together', 'really', 'which', 'water', 'father', 'mother', 'outside', 'animal', 'birthday', 'garden', 'holiday'],
    4: ['beautiful', 'different', 'important', 'favourite', 'question', 'surprise', 'believe', 'caught', 'February', 'enough', 'through', 'island', 'minute', 'notice', 'special', 'straight', 'strength', 'weight', 'height', 'knowledge', 'library', 'probably', 'remember', 'separate', 'calendar', 'centre', 'colour', 'thought', 'heard', 'early'],
    5: ['necessary', 'environment', 'government', 'immediately', 'temperature', 'opportunity', 'restaurant', 'technology', 'vegetable', 'accident', 'definitely', 'disappear', 'experience', 'familiar', 'guarantee', 'interrupt', 'medicine', 'neighbour', 'occasion', 'popular', 'quarter', 'rhythm', 'science', 'suggest', 'thorough', 'vehicle', 'achieve', 'aggressive', 'apparent', 'committee'],
    6: ['accommodate', 'conscience', 'embarrass', 'exaggerate', 'harass', 'independent', 'mischievous', 'occurrence', 'parliament', 'possession', 'privilege', 'pronunciation', 'questionnaire', 'recommend', 'sincerely', 'sufficient', 'symbol', 'unnecessary', 'vicious', 'yacht', 'communicate', 'controversy', 'correspond', 'curiosity', 'desperate', 'determined', 'equipment', 'explanation', 'foreign', 'hindrance']
  },

  grammar: {
    L: [
      { q: 'Which sentence has the correct capital letters?', o: ['we went to brisbane on monday.', 'We went to Brisbane on Monday.', 'We went to brisbane on Monday.', 'we went to Brisbane on monday.'], a: 1, e: 'Start of a sentence, place names and days of the week all need capitals.' },
      { q: 'Which word is a noun? "The happy dog ran fast."', o: ['happy', 'dog', 'ran', 'fast'], a: 1, e: 'A noun is a person, place or thing — the dog!' },
      { q: 'Which word is a verb? "Ruby jumped on the trampoline."', o: ['Ruby', 'jumped', 'trampoline', 'the'], a: 1, e: 'A verb is a doing word — jumped.' },
      { q: 'Which word is an adjective? "The tiny frog sat still."', o: ['tiny', 'frog', 'sat', 'the'], a: 0, e: 'An adjective describes a noun — tiny describes the frog.' },
      { q: 'Pick the right word: "___ going to the park."', o: ["They're", 'There', 'Their', 'Theyre'], a: 0, e: "They're = they are." },
      { q: 'What goes at the end of a question?', o: ['.', '!', '?', ','], a: 2, e: 'Questions end with a question mark.' },
      { q: 'Which is the past tense of "run"?', o: ['runned', 'ran', 'running', 'runs'], a: 1, e: 'Run is irregular: today I run, yesterday I ran.' },
      { q: 'Which word joins the ideas? "I wanted to swim ___ it was raining."', o: ['but', 'the', 'very', 'quickly'], a: 0, e: '"But" is a conjunction that shows a contrast.' },
      { q: 'Choose the plural of "box".', o: ['boxs', 'boxes', 'boxies', 'box'], a: 1, e: 'Words ending in x add -es.' },
      { q: 'Choose the plural of "baby".', o: ['babys', 'babies', 'babyes', 'babis'], a: 1, e: 'Consonant + y: change y to i and add -es.' },
      { q: 'Which sentence uses commas correctly in a list?', o: ['I like apples, pears, and, grapes.', 'I like apples pears and grapes.', 'I like apples, pears and grapes.', 'I, like apples pears and grapes.'], a: 2, e: 'Commas separate items in a list; no comma needed before "and".' },
      { q: '"The dog\'s bone" — what does the apostrophe show?', o: ['More than one dog', 'The bone belongs to the dog', 'A missing letter', 'Nothing'], a: 1, e: 'Apostrophe + s shows belonging (possession).' },
      { q: 'What is "can\'t" short for?', o: ['can it', 'cannot', 'can try', 'could not'], a: 1, e: "Can't = cannot. The apostrophe replaces missing letters." },
      { q: 'Which word is an adverb? "She whispered quietly."', o: ['She', 'whispered', 'quietly', 'none'], a: 2, e: 'Adverbs tell how — quietly.' },
      { q: 'Pick the right word: "I have ___ apples."', o: ['to', 'too', 'two', 'tow'], a: 2, e: 'Two is the number 2.' },
      { q: 'Which is a complete sentence?', o: ['Running down the hill.', 'The big red ball.', 'Oscar kicked the ball.', 'Because it was hot.'], a: 2, e: 'A sentence needs a subject and a verb and makes sense on its own.' }
    ],
    U: [
      { q: 'Which sentence uses an apostrophe correctly?', o: ["The kids' bikes were in the shed.", "The kid's bikes were in the shed's.", 'The kids bike\'s were in the shed.', "The kids bikes' were in the shed."], a: 0, e: "Plural owner ending in s: put the apostrophe after the s (kids')." },
      { q: 'Pick the right word: "The weather will ___ our plans."', o: ['effect', 'affect', 'afect', 'effects'], a: 1, e: 'Affect is usually the verb; effect is usually the noun.' },
      { q: 'Which is a complex sentence?', o: ['I ran.', 'I ran and I jumped.', 'Although it was hot, we played outside.', 'Hot day.'], a: 2, e: 'A complex sentence has a main clause and a dependent clause (although...).' },
      { q: 'Which word is a pronoun? "Ruby lost her hat."', o: ['Ruby', 'lost', 'her', 'hat'], a: 2, e: 'Pronouns replace nouns — her.' },
      { q: 'Which sentence is in the passive voice?', o: ['The cat chased the mouse.', 'The mouse was chased by the cat.', 'The cat is chasing.', 'Chase the mouse!'], a: 1, e: 'Passive: the thing receiving the action comes first.' },
      { q: 'What is the correct punctuation for speech?', o: ['"Come here, said Mum."', '"Come here," said Mum.', 'Come here," said Mum.', '"Come here" said, Mum.'], a: 1, e: 'Speech marks go around the spoken words; the comma sits inside.' },
      { q: 'Which word is a modal verb showing high certainty?', o: ['might', 'could', 'must', 'may'], a: 2, e: '"Must" shows high certainty or obligation.' },
      { q: 'Choose the correct word: "Neither of the boys ___ ready."', o: ['were', 'are', 'was', 'be'], a: 2, e: '"Neither" is singular, so use "was".' },
      { q: 'What does the prefix "un-" mean in "unhappy"?', o: ['very', 'not', 'again', 'before'], a: 1, e: 'Un- means not.' },
      { q: 'What does the suffix "-less" mean in "fearless"?', o: ['full of', 'without', 'more', 'able to'], a: 1, e: '-less means without.' },
      { q: 'Which is a synonym for "enormous"?', o: ['tiny', 'gigantic', 'quick', 'quiet'], a: 1, e: 'Synonyms have similar meanings.' },
      { q: 'Which is an antonym for "generous"?', o: ['kind', 'selfish', 'friendly', 'giving'], a: 1, e: 'Antonyms have opposite meanings.' },
      { q: 'Which sentence uses a colon correctly?', o: ['Bring: a hat, water and sunscreen.', 'Bring three things: a hat, water and sunscreen.', 'Bring three: things a hat.', 'Bring three things a hat: water.'], a: 1, e: 'A colon introduces a list after a complete clause.' },
      { q: 'Pick the right word: "I would ___ gone if I had known."', o: ['of', 'have', 'off', 'av'], a: 1, e: '"Would have" — never "would of".' },
      { q: '"The wind howled through the trees." This is an example of…', o: ['simile', 'personification', 'alliteration', 'rhyme'], a: 1, e: 'Giving a human action (howling) to a non-human thing is personification.' },
      { q: '"As brave as a lion" is an example of…', o: ['metaphor', 'simile', 'onomatopoeia', 'personification'], a: 1, e: 'A simile compares using "as" or "like".' }
    ]
  },

  science: {
    L: [
      { q: 'What do plants need to make their own food?', o: ['Sunlight, water and air', 'Only soil', 'Darkness', 'Sugar'], a: 0, e: 'Plants use sunlight, water and carbon dioxide (photosynthesis).' },
      { q: 'What happens to water when it freezes?', o: ['It becomes a gas', 'It becomes ice (solid)', 'It disappears', 'It gets hotter'], a: 1, e: 'Water turns solid at 0°C.' },
      { q: 'Which is a mammal?', o: ['Shark', 'Kookaburra', 'Kangaroo', 'Frog'], a: 2, e: 'Mammals have fur and feed their babies milk.' },
      { q: 'Why does the Sun seem to move across the sky?', o: ['The Sun moves around Earth', 'Earth spins', 'Clouds push it', 'The Moon pulls it'], a: 1, e: 'Earth spins once every 24 hours.' },
      { q: 'Which material is a good conductor of heat?', o: ['Wood', 'Metal', 'Plastic', 'Wool'], a: 1, e: 'Metal lets heat move through it quickly.' },
      { q: 'What is a push or a pull called?', o: ['A force', 'Energy', 'Gravity only', 'Friction only'], a: 0, e: 'Any push or pull is a force.' },
      { q: 'Where does a caterpillar turn into a butterfly?', o: ['In an egg', 'In a chrysalis', 'In a nest', 'Underground'], a: 1, e: 'The caterpillar forms a chrysalis (pupa).' },
      { q: 'What makes a shadow?', o: ['Light being blocked', 'Wind', 'Water', 'Sound'], a: 0, e: 'An object blocks light, leaving a dark shape.' },
      { q: 'Which animal is a herbivore?', o: ['Koala', 'Crocodile', 'Dingo', 'Eagle'], a: 0, e: 'Koalas only eat plants (gum leaves).' },
      { q: 'What do we call water falling from clouds?', o: ['Evaporation', 'Precipitation', 'Condensation', 'Erosion'], a: 1, e: 'Rain, hail and snow are precipitation.' },
      { q: 'Which is a living thing?', o: ['Rock', 'Tree', 'Cloud', 'Car'], a: 1, e: 'Living things grow, need food and reproduce.' },
      { q: 'What does a magnet attract?', o: ['Wood', 'Paper', 'Iron', 'Glass'], a: 2, e: 'Magnets attract iron and steel.' },
      { q: 'How many legs does an insect have?', o: ['4', '6', '8', '10'], a: 1, e: 'Insects have 6 legs; spiders have 8.' },
      { q: 'Why do we wear sunscreen in Queensland summer?', o: ['To stay cool', 'To protect skin from UV rays', 'To swim faster', 'To keep bugs away'], a: 1, e: 'UV rays from the Sun can burn skin.' }
    ],
    U: [
      { q: 'What causes day and night?', o: ['Earth orbiting the Sun', 'Earth rotating on its axis', 'The Moon blocking the Sun', 'Clouds'], a: 1, e: 'Earth rotates once every 24 hours.' },
      { q: 'What is the closest star to Earth?', o: ['Polaris', 'The Sun', 'Sirius', 'The Moon'], a: 1, e: 'The Sun is a star about 150 million km away.' },
      { q: 'Which is a renewable energy source?', o: ['Coal', 'Solar', 'Oil', 'Natural gas'], a: 1, e: 'Sunlight will not run out — solar is renewable.' },
      { q: 'What is the change from liquid to gas called?', o: ['Melting', 'Freezing', 'Evaporation', 'Condensation'], a: 2, e: 'Evaporation turns liquid into gas.' },
      { q: 'Which is an adaptation that helps a camel live in the desert?', o: ['Webbed feet', 'Storing fat in its hump', 'Thick fur for snow', 'Gills'], a: 1, e: 'The hump stores fat for energy when food is scarce.' },
      { q: 'What does an electrical circuit need to work?', o: ['A gap', 'A complete loop', 'Only a battery', 'Water'], a: 1, e: 'Electricity flows only around a complete loop.' },
      { q: 'Which material is an electrical insulator?', o: ['Copper', 'Plastic', 'Aluminium', 'Steel'], a: 1, e: 'Plastic stops electricity flowing — that is why wires are coated in it.' },
      { q: 'What causes earthquakes?', o: ['Wind', 'Movement of tectonic plates', 'Tides', 'Rain'], a: 1, e: 'Earth\'s crust is made of moving plates.' },
      { q: 'Which planet is known as the Red Planet?', o: ['Venus', 'Mars', 'Jupiter', 'Saturn'], a: 1, e: 'Iron oxide (rust) makes Mars look red.' },
      { q: 'What is a reversible change?', o: ['Burning paper', 'Melting chocolate', 'Baking a cake', 'Rusting'], a: 1, e: 'Melted chocolate can set again — it can be reversed.' },
      { q: 'What does light do when it hits a mirror?', o: ['Absorbs', 'Reflects', 'Disappears', 'Bends into colours'], a: 1, e: 'Mirrors reflect light.' },
      { q: 'In a food chain, what is a producer?', o: ['An animal that eats plants', 'A plant that makes its own food', 'A top predator', 'A decomposer'], a: 1, e: 'Producers (plants) make food from sunlight.' },
      { q: 'Why does the Moon seem to change shape?', o: ['It shrinks', 'We see different amounts of its lit side', 'Clouds cover it', 'Earth\'s shadow every night'], a: 1, e: 'The Moon\'s phases depend on how much of its sunlit side faces us.' },
      { q: 'What is gravity?', o: ['A force that pulls objects towards each other', 'A type of energy drink', 'Air pressure', 'Magnetism'], a: 0, e: 'Gravity pulls things towards Earth (and other masses).' }
    ]
  },

  reading: {
    L: [
      { title: 'The Backyard Bilby', passage: 'Mia found a small, sandy-coloured animal under the lemon tree. It had long ears like a rabbit and a pointy nose. "It\'s a bilby!" said Dad. "They usually live in the desert, far from Brisbane." Mia wondered how it got there. The next morning, a ranger came and explained that the bilby had escaped from the wildlife park down the road. Mia waved goodbye as the ranger carried it gently to her truck.', qs: [
        { q: 'Where did Mia find the animal?', o: ['Under the lemon tree', 'In the shed', 'At the park', 'In the desert'], a: 0 },
        { q: 'What did the animal look like?', o: ['Big and black', 'Long ears and a pointy nose', 'Feathers and a beak', 'Spots and a tail'], a: 1 },
        { q: 'Where had the bilby come from?', o: ['The desert', 'A pet shop', 'The wildlife park', 'Mia\'s school'], a: 2 },
        { q: 'How do you think Mia felt at the end?', o: ['Angry', 'A bit sad but happy it was safe', 'Scared', 'Bored'], a: 1, e: 'She waved goodbye as it was carried gently — it was going home safely.' }
      ] },
      { title: 'The Great Cubby', passage: 'Sam and his sister Lily wanted to build a cubby. They collected old sheets, four chairs and some pegs. First, they put the chairs in a square. Next, they pegged the sheets over the top. Lily added cushions inside, and Sam brought a torch. When it got dark, they read books inside with the torch. "This is the best cubby ever," Lily whispered.', qs: [
        { q: 'What did they use for the roof?', o: ['Cardboard', 'Old sheets', 'Towels', 'Leaves'], a: 1 },
        { q: 'What did they do FIRST?', o: ['Pegged sheets', 'Put chairs in a square', 'Read books', 'Brought a torch'], a: 1 },
        { q: 'Why did Sam bring a torch?', o: ['To scare Lily', 'So they could see when it got dark', 'To fix the chairs', 'It was a gift'], a: 1 },
        { q: 'What word tells us how Lily spoke?', o: ['shouted', 'whispered', 'sang', 'cried'], a: 1 }
      ] },
      { title: 'Rainy Day Puddles', passage: 'It had rained all night. In the morning, the yard was full of puddles. Jai pulled on his gumboots and jumped into the biggest one. SPLASH! Mud flew everywhere, even onto the dog. Mum laughed and said, "Bath time for both of you!" Jai thought the dog looked even happier than him.', qs: [
        { q: 'Why were there puddles?', o: ['The hose was left on', 'It had rained all night', 'The pool overflowed', 'The dog dug holes'], a: 1 },
        { q: 'What did Jai wear on his feet?', o: ['Thongs', 'Runners', 'Gumboots', 'Nothing'], a: 2 },
        { q: '"SPLASH!" is an example of…', o: ['A sound word', 'A name', 'A question', 'A number'], a: 0, e: 'Words that sound like the noise are called onomatopoeia.' },
        { q: 'Who needed a bath?', o: ['Just Jai', 'Just the dog', 'Jai and the dog', 'Mum'], a: 2 }
      ] }
    ],
    U: [
      { title: 'The Reef at Risk', passage: 'The Great Barrier Reef stretches more than 2,300 kilometres along the Queensland coast. It is made by tiny animals called coral polyps, which build hard skeletons over thousands of years. When ocean water becomes too warm, corals push out the algae living inside them. Without the algae, the coral turns white — this is called bleaching. Bleached coral is not dead, but it is stressed, and if the water stays hot for too long, it can die. Scientists and volunteers are now growing coral in nurseries and replanting it on damaged parts of the reef.', qs: [
        { q: 'What builds the reef?', o: ['Fish', 'Coral polyps', 'Seaweed', 'Rocks from volcanoes'], a: 1 },
        { q: 'What causes coral bleaching?', o: ['Too much rain', 'Water becoming too warm', 'Too many fish', 'Boats'], a: 1 },
        { q: 'Which statement is TRUE according to the text?', o: ['Bleached coral is always dead', 'Bleached coral is stressed but can recover', 'Coral grows in one year', 'The reef is in WA'], a: 1 },
        { q: 'What is the main purpose of the last sentence?', o: ['To scare the reader', 'To show people are helping', 'To describe fish', 'To explain tides'], a: 1 }
      ] },
      { title: 'The Inventor\'s Notebook', passage: 'Every invention starts as a question. When Grace noticed her grandfather struggling to open jars, she asked, "What if a jar could open itself?" She sketched ideas in a notebook: levers, rubber grips, even a tiny motor. Most designs failed. One snapped; another slipped. But each failure taught her something new. After six weeks, she built a simple rubber band grip that doubled the force of a twist. Her grandfather now uses it every morning — and Grace has already started a new page.', qs: [
        { q: 'What problem was Grace trying to solve?', o: ['Opening jars', 'Fixing a motor', 'Writing faster', 'Finding her notebook'], a: 0 },
        { q: 'What does the text say about failure?', o: ['It means you should stop', 'Each failure taught her something', 'It only happens to adults', 'It never happened'], a: 1 },
        { q: 'What does "doubled the force" mean?', o: ['Made it half as strong', 'Made it twice as strong', 'Made it break', 'Made it slower'], a: 1 },
        { q: 'What does "already started a new page" suggest?', o: ['She is giving up', 'She is working on a new invention', 'She lost the notebook', 'She is drawing a picture'], a: 1 }
      ] },
      { title: 'Night Shift at the DC', passage: 'While most people sleep, a distribution centre is wide awake. Trucks back into loading docks, and workers scan boxes so the computer knows exactly where every product is. Robots carry shelves to pickers, who choose the items for each online order. A single order might travel hundreds of metres inside the building before it is packed. By sunrise, thousands of parcels are loaded and on their way to stores and front doors across the country.', qs: [
        { q: 'Why do workers scan boxes?', o: ['To weigh them', 'So the computer knows where products are', 'To open them', 'To clean them'], a: 1 },
        { q: 'What do the robots do?', o: ['Drive trucks', 'Carry shelves to pickers', 'Deliver to houses', 'Answer phones'], a: 1 },
        { q: 'What is the text mainly about?', o: ['How a distribution centre works at night', 'How to build robots', 'Why people sleep', 'Truck driving'], a: 0 },
        { q: '"Wide awake" here means…', o: ['The building has eyes', 'Very busy and active', 'Very noisy', 'Brightly painted'], a: 1, e: 'It is a figure of speech — the place is busy.' }
      ] }
    ]
  },

  writingPrompts: {
    L: ['Write a story about a dog who becomes a superhero for one day.', 'Imagine you found a door at the bottom of the garden. Where does it go?', 'Write instructions for making the perfect sandwich.', 'Describe your perfect holiday day from morning to night.', 'Write a letter to your future self in Year 4.', 'Your toy comes to life at night. What happens?', 'Write about a time you felt really proud.', 'Invent a new animal. What does it look like and where does it live?', 'Write a recount of your favourite day so far these holidays.', 'If you were the boss of school for a day, what would you change?'],
    U: ['Write a persuasive letter: kids should get a longer lunch break. Give 3 reasons.', 'Write a mystery story that starts with: "The parcel had no return address…"', 'You wake up and you are 30 centimetres tall. Write the first chapter.', 'Write a news report about something that happened in your house this week.', 'Write a diary entry from the point of view of the family dog.', 'Explain how to be a good teammate, as if teaching a younger player.', 'Write a story set 100 years in the future in Brisbane.', 'Write a review of a movie or book you love. Would you recommend it?', 'Persuade your parents to let you choose dinner every Friday.', 'Write a story where the main character must make a hard choice.']
  },

  // {t} = an interest topic picked by the kid
  interestTemplates: [
    { title: 'Become a {t} expert', mins: 30, steps: ['Find out 5 cool facts about {t} — use a book, or ask a grown-up to help you search.', 'Write each fact in your own words.', 'Draw a picture for your favourite fact.', 'Tell someone in the family your best fact at lunch.'] },
    { title: '{t} fact poster', mins: 30, steps: ['Get a big sheet of paper (or tape two together).', 'Write "{t}" as a big bubble-letter title.', 'Add 4 facts and 2 drawings.', 'Stick it on your bedroom door!'] },
    { title: 'Make a {t} quiz for the family', mins: 30, steps: ['Learn about {t} for 10 minutes.', 'Write 5 quiz questions with answers on the back.', 'Quiz the family after dinner. Who gets the most right?'] },
    { title: '{t} comic strip', mins: 30, steps: ['Fold a page into 6 boxes.', 'Make up a hero who loves {t}.', 'Draw a 6-box comic where your hero solves a problem using {t} knowledge.'] },
    { title: 'Invent something for {t}', mins: 30, steps: ['Think of a problem to do with {t}.', 'Draw an invention that solves it. Label the parts.', 'Give it a catchy name and a price!'] },
    { title: '{t} news report', mins: 30, steps: ['Imagine big news just happened in the world of {t}.', 'Write a headline and 5 sentences: who, what, where, when, why.', 'Read it out like a TV news presenter.'] },
    { title: 'Teach a grown-up about {t}', mins: 30, steps: ['Pick one thing about {t} you can explain.', 'Plan your lesson: 3 key points and a drawing.', 'Teach it to a grown-up in 3 minutes. Ask them 2 questions at the end!'] },
    { title: '{t} model', mins: 30, adult: false, steps: ['Find recycling: boxes, tubes, bottle lids.', 'Build a model of something to do with {t}.', 'Make a little label card explaining what it is.'] },
    { title: '{t} top-10 list', mins: 30, steps: ['Make a ranked list of the top 10 most amazing things about {t}.', 'Write one sentence for each explaining why.', 'Circle your number 1 and draw it.'] },
    { title: '{t} story', mins: 30, steps: ['Write a short story (at least 10 sentences) that has {t} in it.', 'Give it a beginning, a problem and an ending.', 'Add a title and a cover picture.'] }
  ],

  creative: [
    { id: 'c1', title: 'Cardboard marble run', mins: 60, materials: ['Toilet rolls or paper towel tubes', 'Sticky tape', 'A marble or small ball', 'A wall or a big box'], steps: ['Cut some tubes in half lengthways to make chutes.', 'Tape them to a wall or big box in a zig-zag.', 'Test with your marble. Fix any spots where it gets stuck.', 'Challenge: make the marble take 10 seconds to reach the bottom!'], adult: true },
    { id: 'c2', title: 'Sock puppet show', mins: 60, materials: ['Old socks', 'Buttons or paper eyes', 'Glue or tape', 'Markers'], steps: ['Make 2 puppet characters.', 'Give them names and personalities.', 'Write a 2-minute show with a beginning, problem and ending.', 'Perform it for the family behind the couch!'] },
    { id: 'c3', title: 'Spaghetti tower challenge', mins: 45, materials: ['Dry spaghetti', 'Blu Tack or marshmallows', 'Ruler or tape measure'], steps: ['Build the tallest tower you can in 20 minutes.', 'It must stand on its own for 10 seconds.', 'Measure it and write the height down.', 'Try again — can you beat it?'] },
    { id: 'c4', title: 'Recycling robot', mins: 60, materials: ['Boxes, bottles, lids from the recycling', 'Tape', 'Markers', 'Foil (optional)'], steps: ['Plan your robot on paper first — what is its special power?', 'Build the body, head and arms.', 'Decorate with foil and buttons.', 'Write a "robot manual" with 3 instructions.'] },
    { id: 'c5', title: 'Paper plane test lab', mins: 45, materials: ['A4 paper', 'Tape measure', 'Pencil'], steps: ['Make 3 different paper plane designs.', 'Throw each one 3 times and measure the distance.', 'Write results in a table.', 'Which design won? Why do you think it flew best?'] },
    { id: 'c6', title: 'Homemade playdough', mins: 45, materials: ['1 cup plain flour', '1/4 cup salt', '1/2 cup water', '1 tbsp oil', 'Food colouring'], steps: ['Mix flour and salt in a bowl.', 'Add water, oil and food colouring.', 'Knead until smooth (add more flour if sticky).', 'Make a mini zoo with at least 5 animals!'], adult: true },
    { id: 'c7', title: 'Texture rubbing art', mins: 45, materials: ['Paper', 'Crayons (paper peeled off)', 'Leaves, coins, mesh, anything bumpy'], steps: ['Hunt the house for 10 textures.', 'Put paper over each and rub with the side of a crayon.', 'Cut out the rubbings and make a collage picture.'] },
    { id: 'c8', title: 'Design a board game', mins: 60, materials: ['Cardboard (cereal box)', 'Markers', 'Bottle lids for counters', 'Paper for cards'], steps: ['Pick a theme for your game.', 'Draw a path with at least 30 squares and some special squares.', 'Write the rules (how to win, what special squares do).', 'Play it with someone!'] },
    { id: 'c9', title: 'Shadow puppet theatre', mins: 60, materials: ['Black paper or cardboard', 'Skewers or pencils', 'Tape', 'A torch', 'A sheet or white wall'], steps: ['Cut out character shapes and tape them to sticks.', 'Shine the torch onto the wall in a darkened room.', 'Perform a short story with your shadows.'], adult: true },
    { id: 'c10', title: 'Origami jumping frog', mins: 30, materials: ['Square paper (cut A4 into a square)'], steps: ['Ask a grown-up to find jumping frog folding instructions in a book or online.', 'Fold carefully along each line.', 'Press its back to make it jump.', 'Make 3 frogs and hold a jumping competition!'] },
    { id: 'c11', title: 'Bottle bowling', mins: 45, materials: ['6–10 empty plastic bottles', 'A small ball', 'Markers or stickers'], steps: ['Decorate the bottles as characters.', 'Add a little water to each so they don\'t blow over.', 'Set them up in a triangle and play 5 rounds.', 'Keep score on paper — add up your totals!'] },
    { id: 'c12', title: 'Fruit kebab chefs', mins: 45, materials: ['Fruit (strawberries, banana, melon, grapes)', 'Skewers', 'Chopping board'], steps: ['Wash your hands and the fruit.', 'With a grown-up, cut the fruit into chunks.', 'Make kebabs with a pattern (e.g. red, yellow, green).', 'Serve them at afternoon tea!'], adult: true },
    { id: 'c13', title: 'Pasta pattern jewellery', mins: 45, materials: ['Dry pasta tubes', 'String or wool', 'Markers or paint'], steps: ['Colour your pasta in 3 colours.', 'Plan a repeating pattern (like ABBC).', 'Thread it into a necklace or bracelet.', 'Can someone guess your pattern rule?'] },
    { id: 'c14', title: 'Cardboard box creation', mins: 60, materials: ['A big cardboard box', 'Tape', 'Markers', 'Scissors'], steps: ['Decide: car, rocket, shop or castle?', 'Plan where the doors, windows and controls go.', 'Build and decorate it.', 'Use it for a game this afternoon!'], adult: true },
    { id: 'c15', title: 'Paper chain challenge', mins: 30, materials: ['One A4 sheet only', 'Scissors', 'Glue stick or tape'], steps: ['Using ONE sheet, make the longest paper chain you can.', 'Plan first — thinner strips make more links!', 'Measure your chain. Can you beat 2 metres?'] },
    { id: 'c16', title: 'Tissue box guitar', mins: 45, materials: ['Empty tissue box', 'Rubber bands of different sizes', 'A pencil or ruler'], steps: ['Stretch 4–6 rubber bands around the box over the hole.', 'Slide a pencil under the bands near one end.', 'Pluck each band — which is highest? Why?', 'Make up a short tune!'] },
    { id: 'c17', title: 'Pantry portrait', mins: 60, materials: ['Cardboard', 'Glue', 'Lentils, pasta, rice, cereal'], steps: ['Draw a simple outline of a face or animal.', 'Glue different pantry items to fill in each part.', 'Let it dry, then give your artwork a title.'] },
    { id: 'c18', title: 'Bake simple biscuits', mins: 60, materials: ['A simple biscuit recipe', 'Mixing bowl', 'Oven (with an adult)'], steps: ['Read the recipe with a grown-up and get everything out.', 'Measure carefully — that\'s maths!', 'Shape the biscuits and an adult puts them in the oven.', 'Decorate when cool and share at afternoon tea.'], adult: true },
    { id: 'c19', title: 'Family newspaper', mins: 60, materials: ['Paper', 'Pencils and markers'], steps: ['Make a front page called "The [Your surname] Times".', 'Write a main story about something that happened this week.', 'Add a weather report, a joke and a drawing.', 'Interview someone in the family for a quote!'] },
    { id: 'c20', title: 'Mini zine book', mins: 45, materials: ['One A4 sheet', 'Scissors', 'Pencils'], steps: ['Fold the paper into an 8-page mini book (ask a grown-up for the zine fold).', 'Write and draw a story across the pages.', 'Make a cover with a title and your name as author.'], adult: true },
    { id: 'c21', title: 'Cup telephone', mins: 30, materials: ['2 paper cups', 'Long string (3–5 m)', 'A pencil'], steps: ['Poke a small hole in the bottom of each cup.', 'Thread the string through and tie a knot inside.', 'Pull the string tight and talk to someone in another room.', 'Does it work when the string is loose? Why not?'] },
    { id: 'c22', title: 'Pop-stick catapult', mins: 45, materials: ['Pop sticks or pencils', 'Rubber bands', 'A plastic spoon', 'Scrunched-paper balls'], steps: ['Stack 5 sticks and band them together at both ends.', 'Put 2 sticks across, wedge the stack between, and band the spoon on top.', 'Launch paper balls and measure the distance.', 'Change one thing — does it go further?'] }
  ],

  build: [
    { id: 'b1', title: 'Paper bridge challenge', mins: 50, materials: ['Paper', 'Tape', 'Two books', 'Coins'], steps: ['Put two books 20 cm apart.', 'Build a bridge between them using only paper and tape.', 'Load coins one at a time. How many before it collapses?', 'Improve your design and test again.'] },
    { id: 'b2', title: 'Straw rocket', mins: 50, materials: ['Straws', 'Paper', 'Tape'], steps: ['Wrap paper around a pencil to make a tube, tape it, and close one end to make a nose cone.', 'Add fins.', 'Slide it on a straw and blow!', 'Measure 3 launches. What makes it go further?'] },
    { id: 'b3', title: 'Foil boat float test', mins: 50, materials: ['Foil', 'A sink or tub of water', 'Coins or marbles'], steps: ['Build a boat from a square of foil.', 'Float it and add coins one at a time.', 'Record how many it holds before sinking.', 'Redesign: wider? taller sides? Test again.'] },
    { id: 'b4', title: 'Egg-drop protector', mins: 50, materials: ['A raw egg (or a water balloon)', 'Recycling', 'Tape'], steps: ['Design a container to protect your egg.', 'Drop it from 1 metre (outside!).', 'Did it survive? Try from higher.'], adult: true },
    { id: 'b5', title: 'Ramp racers', mins: 50, materials: ['A board or big book for a ramp', 'Toy cars', 'Tape measure'], steps: ['Make a ramp and roll each car 3 times.', 'Measure how far they travel.', 'Change the ramp height. What happens?', 'Write a sentence about what you found out.'] },
    { id: 'b6', title: 'Newspaper tower', mins: 50, materials: ['Old newspaper or junk mail', 'Tape (1 metre only!)'], steps: ['Roll paper into tubes.', 'Build the tallest free-standing tower using only 1 metre of tape.', 'Measure it. Explain what made it strong.'] },
    { id: 'b7', title: 'Building blocks city', mins: 50, materials: ['LEGO, blocks or boxes'], steps: ['Build a mini city with at least 5 buildings.', 'Include a road, a park and something no city has ever had!', 'Make a map of your city on paper.'] },
    { id: 'b8', title: 'Balloon-powered car', mins: 50, materials: ['Cardboard', 'Bottle lids (wheels)', 'Skewers', 'A straw', 'A balloon', 'Tape'], steps: ['Make a cardboard base with skewer axles and lid wheels.', 'Tape a balloon to a straw and tape the straw on top.', 'Blow up the balloon through the straw, put it down and let go!', 'How far did it go?'], adult: true }
  ],

  outdoorHome: [
    { id: 'o1', title: 'Backyard scavenger hunt', mins: 40, steps: ['Find: something smooth, something rough, a feather, 3 different leaves, something yellow, a seed, something that smells nice.', 'Tick each off on paper.', 'Arrange your finds into a pattern on the grass and take a photo with a grown-up.'] },
    { id: 'o2', title: 'Obstacle course champion', mins: 40, steps: ['Use chairs, hoops, pool noodles or cones to build a course.', 'Time yourself with a stopwatch (ask a grown-up).', 'Do it 3 times and try to beat your time.', 'Write your times down — which was fastest?'] },
    { id: 'o3', title: 'Trampoline maths', mins: 40, steps: ['Someone calls out a times-table question.', 'Jump the answer! (e.g. 3 × 4 = 12 jumps)', 'Swap turns.', 'Bonus: count by 3s while you jump to 30.'] },
    { id: 'o4', title: 'Bike & scooter skills course', mins: 40, steps: ['Helmet on!', 'Set up a slalom with shoes or cones.', 'Practise: slow riding, tight turns, stopping on a line.', 'Time 3 runs and record them.'] },
    { id: 'o5', title: 'Bug hotel', mins: 40, steps: ['Collect sticks, leaves, bark, pinecones and an old pot or box.', 'Stuff the materials into the box in layers.', 'Put it in a shady corner.', 'Check it each day — draw any visitors.'] },
    { id: 'o6', title: 'Chalk mural', mins: 40, steps: ['Find a safe path or concrete area.', 'Plan a big picture together.', 'Draw it with chalk.', 'Wash it away with the hose when you\'re done (or keep it for tomorrow!).'] },
    { id: 'o7', title: 'Shadow science', mins: 40, steps: ['Stand in the same spot at 9am, 12pm and 3pm.', 'Have someone trace your shadow with chalk each time.', 'Measure each shadow.', 'Why did it change? Write your idea.'] },
    { id: 'o8', title: 'Sprinkler games', mins: 40, steps: ['Swimmers on, sunscreen on.', 'Set up the sprinkler.', 'Play freeze tag, limbo and long-jump through the water.', 'Can you invent a new sprinkler game?'] },
    { id: 'o9', title: 'Backyard Olympics', mins: 40, steps: ['Plan 5 events: long jump, sock throw, sprint, hop race, balance.', 'Measure or time each event.', 'Make medals from paper.', 'Hold a medal ceremony!'] },
    { id: 'o10', title: 'Soccer skills circuit', mins: 40, steps: ['Keepy-uppies: count your best in 3 tries.', 'Pass against a wall 20 times each foot.', 'Dribble around 5 cones.', 'Defender drill: shadow someone\'s moves for 1 minute.'] },
    { id: 'o11', title: 'Plant something', mins: 40, steps: ['Find a pot or a patch of garden.', 'Plant seeds (or a cutting) with a grown-up.', 'Make a label with the plant\'s name and date.', 'Water it and measure it every few days.'] },
    { id: 'o12', title: 'Make a rain gauge', mins: 40, steps: ['Cut the top off a plastic bottle (grown-up job) and flip it in as a funnel.', 'Mark centimetres up the side with a ruler.', 'Put it in an open spot.', 'Check and record the rain every morning.'], adult: true },
    { id: 'o13', title: 'Trampoline animal moves', mins: 40, steps: ['Do 10 jumps as each animal: kangaroo, frog, bunny, starfish.', 'Invent your own animal jump.', 'Teach your moves to someone.'] },
    { id: 'o14', title: 'Target throw', mins: 40, steps: ['Draw targets with chalk: 10, 20, 50 points.', 'Throw rolled-up socks or bean bags from a line.', 'Add up your score after 10 throws.', 'Move the line back and try again.'] },
    { id: 'o15', title: 'Nature journal', mins: 40, steps: ['Sit quietly in the yard for 5 minutes.', 'Draw 3 things you see, hear and feel.', 'Write a sentence about each.', 'What is the smallest living thing you found?'] },
    { id: 'o16', title: 'Hopscotch maths', mins: 40, steps: ['Draw a hopscotch grid with chalk, numbered 1–10.', 'Play normal hopscotch.', 'Then: only hop on squares that are answers to a sum someone calls out.'] }
  ],

  outdoorAny: [
    { id: 'oa1', title: 'Nature walk: find 10', mins: 40, steps: ['With a grown-up, go for a walk.', 'Find 10 different natural things.', 'Draw or write them down.', 'Which one surprised you most?'] },
    { id: 'oa2', title: 'Rock stacking', mins: 30, steps: ['Collect flat rocks.', 'Stack the tallest tower you can.', 'Count how many rocks before it fell.'] },
    { id: 'oa3', title: 'Stick sculpture', mins: 40, steps: ['Collect sticks, leaves and gumnuts.', 'Build a sculpture of an animal.', 'Give it a name and story.'] },
    { id: 'oa4', title: 'Animal spotting', mins: 40, steps: ['Look for birds, insects and animal tracks.', 'Tally each type you see.', 'Which animal did you see most?'] },
    { id: 'oa5', title: 'Landscape sketch', mins: 30, steps: ['Find a spot with a good view.', 'Sketch what you see: sky, hills, trees.', 'Write 3 words that describe this place.'] },
    { id: 'oa6', title: 'Running races & relays', mins: 30, steps: ['Mark a start and finish.', 'Run 3 races — try different styles: sprint, hop, skip.', 'Time each one if you can.'] },
    { id: 'oa7', title: 'Nature colour hunt', mins: 30, steps: ['Find something in nature for every colour of the rainbow.', 'Lay them out in order.', 'Which colour was hardest?'] },
    { id: 'oa8', title: 'Cloud stories', mins: 20, steps: ['Lie on the grass and look at the clouds.', 'Find 3 shapes.', 'Make up a story that links all 3.'] }
  ],

  awayCreative: [
    { id: 'ac1', title: 'Map where we\'re staying', mins: 45, materials: ['Paper', 'Pencils'], steps: ['Draw a bird\'s-eye map of where you are staying.', 'Add a key with symbols.', 'Mark your 3 favourite spots.'] },
    { id: 'ac2', title: 'Postcard home', mins: 30, materials: ['Paper or card', 'Pencils'], steps: ['Draw a picture of something from the trip on one side.', 'On the back, write to a friend about your trip (at least 4 sentences).'] },
    { id: 'ac3', title: 'Make up a play', mins: 45, materials: ['Nothing needed!'], steps: ['Plan a short play with 2–3 characters.', 'Rehearse it.', 'Perform it for the grown-ups after dinner.'] },
    { id: 'ac4', title: 'Paper fortune teller', mins: 30, materials: ['Square paper', 'Pencils'], steps: ['Fold a fortune teller (chatterbox).', 'Write 8 fun fortunes or challenges inside.', 'Play with everyone!'] },
    { id: 'ac5', title: 'Nature collage', mins: 45, materials: ['Paper', 'Leaves, flowers, sticks you find'], steps: ['Collect fallen leaves and petals.', 'Arrange them into a picture.', 'Draw details around them.'] },
    { id: 'ac6', title: 'Trip journal page', mins: 30, materials: ['Notebook', 'Pencils'], steps: ['Write the date and where you are.', 'Write 5 things you did today.', 'Draw the best moment.', 'Rate today out of 10 and explain why.'] },
    { id: 'ac7', title: 'Design a dream holiday house', mins: 45, materials: ['Paper', 'Pencils'], steps: ['Draw a floor plan of your dream holiday house.', 'Include at least one crazy room.', 'Label every room.'] },
    { id: 'ac8', title: 'Family portrait gallery', mins: 45, materials: ['Paper', 'Pencils'], steps: ['Draw a portrait of each person on the trip (and Perry!).', 'Write one fun fact under each.', 'Present your gallery.'] }
  ],

  car: [
    { id: 'car1', title: 'Number-plate maths', mins: 30, steps: ['Look at the next number plate you see.', 'Add all the digits together.', 'Highest total in 10 plates wins!', 'Harder: multiply the first two digits.'] },
    { id: 'car2', title: 'Aussie animal bingo', mins: 30, steps: ['Draw a 3 × 3 grid: cow, sheep, horse, kangaroo, emu, bird of prey, dog, goat, alpaca.', 'Cross them off when you see them.', 'First to get a line wins.'] },
    { id: 'car3', title: '20 questions', mins: 20, steps: ['One person thinks of an animal, person or thing.', 'Others ask yes/no questions — 20 max.', 'Swap turns.'] },
    { id: 'car4', title: 'Alphabet hunt', mins: 30, steps: ['Find A, then B, then C… on signs and trucks.', 'Who reaches Z first?', 'Q and X are the hardest — keep a lookout!'] },
    { id: 'car5', title: 'How far to the next town?', mins: 30, steps: ['Spot a distance sign (e.g. "Dubbo 84").', 'If we drive at 100 km/h, how many minutes will that take?', 'Check the clock when we arrive. Were you close?'] },
    { id: 'car6', title: 'Story chain', mins: 30, steps: ['Someone says the first sentence of a story.', 'Each person adds one sentence.', 'Keep going for 10 minutes — try to end it with a twist!'] },
    { id: 'car7', title: 'Car colour tally', mins: 30, steps: ['Make a tally chart: white, black, silver, red, blue, other.', 'Tally every car you pass for 15 minutes.', 'Which colour wins? Draw a bar graph when we stop.'] },
    { id: 'car8', title: 'Memory picnic game', mins: 20, steps: ['"I\'m going on a picnic and I\'m bringing an apple…"', 'Each person repeats the list and adds the next letter (B, C, D…).', 'How far through the alphabet can you get?'] },
    { id: 'car9', title: 'Would you rather', mins: 20, steps: ['Take turns asking "Would you rather…" questions.', 'Everyone must explain their answer with a reason.'] },
    { id: 'car10', title: 'Speed maths', mins: 30, steps: ['At 100 km/h, how far do we go in 30 minutes? In 15?', 'If the trip is 600 km, how many hours is that?', 'Make up 3 questions for someone else.'] },
    { id: 'car11', title: 'Travel journal on the iPad', mins: 30, steps: ['Open Notes on your iPad.', 'Write about the trip so far: 5 sentences.', 'Take 2 photos out the window and add them.'] },
    { id: 'car12', title: 'Rhyme chain', mins: 20, steps: ['Say a word. The next person says a rhyme.', 'Keep going until someone gets stuck.', 'Start a new word — longest chain wins.'] },
    { id: 'car13', title: 'Spot the sign shapes', mins: 30, steps: ['Look for road signs that are: triangles, circles, rectangles, diamonds and octagons.', 'Tally each shape.', 'What do the different shapes mean? Ask a grown-up.'] },
    { id: 'car14', title: 'Estimate & check', mins: 30, steps: ['Guess how many trucks we will pass in 15 minutes.', 'Count them.', 'How close was your estimate?'] }
  ],

  readingTasks: [
    { id: 'r1', title: 'Quiet reading + 3 things', mins: 20, steps: ['Read your book for 15 minutes.', 'Tell someone (or write) 3 things that happened.'] },
    { id: 'r2', title: 'Read aloud to someone', mins: 20, steps: ['Choose a chapter or picture book.', 'Read it aloud to someone — use voices for characters!'] },
    { id: 'r3', title: 'Draw your favourite scene', mins: 20, steps: ['Read for 15 minutes.', 'Draw the most exciting part.', 'Write a caption.'] },
    { id: 'r4', title: 'Predict the ending', mins: 20, steps: ['Read for 15 minutes.', 'Write what you think will happen next and why.'] },
    { id: 'r5', title: 'New word hunt', mins: 20, steps: ['Read for 15 minutes.', 'Write down 3 new or interesting words.', 'Find out what they mean and use one in a sentence.'] },
    { id: 'r6', title: 'Character interview', mins: 20, steps: ['Read for 15 minutes.', 'Write 3 questions you would ask the main character.', 'Answer them as if you were that character.'] },
    { id: 'r7', title: 'Non-fiction dip', mins: 20, steps: ['Read a non-fiction book or page about something you like.', 'Write the 2 most surprising facts.'] },
    { id: 'r8', title: 'Book review', mins: 20, steps: ['Read for 15 minutes.', 'Give your book a star rating out of 5.', 'Write 2 sentences: who would love this book and why?'] }
  ],

  driveReading: [
    { id: 'dr1', title: 'Audiobook or reading time', mins: 20, steps: ['Listen to an audiobook or read your book for 20 minutes.', 'At the next stop, tell someone what happened.'] },
    { id: 'dr2', title: 'Reading in the car', mins: 20, steps: ['Read for 15–20 minutes (stop if you feel car-sick!).', 'Write one sentence in your trip notes about what you read.'] }
  ]
};

/* ---- v2 additions: report-card focus areas, Friends & Feelings quests ---- */
Object.assign(window.HQ_CONTENT, {
 "heart": {
  "U": [
   {
    "id": "hu1",
    "kind": "scenario",
    "title": "When friend groups change",
    "intro": "Friendships change sometimes. That is normal, and there are smart ways to handle it.",
    "scenes": [
     {
      "emoji": "🧑‍🤝‍🧑",
      "s": "Your best mate has started sitting with a new group at lunch. You feel a bit left out.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Ask if you can join them, or invite your mate to do something you both like.",
        "r": "best",
        "fb": "Great choice. Staying open and friendly keeps the friendship going, and you might make new friends too."
       },
       {
        "t": "Say nothing and sit alone every day.",
        "r": "no",
        "fb": "That can make you feel worse, and your mate may not even know you feel left out."
       },
       {
        "t": "Tell your mate they are a bad friend.",
        "r": "no",
        "fb": "Strong words can push people away. Try saying how YOU feel instead: \"I miss hanging out.\""
       },
       {
        "t": "Spend some lunches with other kids too, and still say hi to your mate.",
        "r": "ok",
        "fb": "That is a healthy idea. It is good to have more than one friend."
       }
      ]
     },
     {
      "emoji": "🎮",
      "s": "Your friends planned a game on the weekend and didn't invite you.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Message one friend: \"I saw you played on Saturday. I'd love to come next time.\"",
        "r": "best",
        "fb": "Brave and calm. You told them what you want without blaming anyone."
       },
       {
        "t": "Pretend you don't care and ignore them at school.",
        "r": "no",
        "fb": "Hiding feelings often makes them bigger. Ignoring friends can make the gap wider."
       },
       {
        "t": "Talk to Mum or Dad about how it felt.",
        "r": "ok",
        "fb": "Good idea. Talking to someone you trust helps you work out what to do next."
       },
       {
        "t": "Plan your own game and invite them.",
        "r": "best",
        "fb": "Nice. Being the one who invites people is a great way to stay connected."
       }
      ]
     },
     {
      "emoji": "💬",
      "s": "A friend makes a joke about you in front of others and everyone laughs. It hurt.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Later, privately say: \"I felt embarrassed when you said that. Please don't do it again.\"",
        "r": "best",
        "fb": "This is an I-statement. Calm, clear and respectful. It gives your friend a chance to fix it."
       },
       {
        "t": "Make a meaner joke back.",
        "r": "no",
        "fb": "It might feel good for a second, but it usually turns into a bigger fight."
       },
       {
        "t": "Laugh along even though it hurt.",
        "r": "ok",
        "fb": "Lots of people do this, but your feelings matter. It is OK to tell them later."
       },
       {
        "t": "Walk away and talk to a teacher or parent if it keeps happening.",
        "r": "best",
        "fb": "Smart. If something keeps hurting, getting help from an adult is the right move."
       }
      ]
     }
    ],
    "reflect": "Has your friend group ever changed? What helped, and what would you try next time?",
    "mission": "Today, start one conversation with a friend or family member by asking a question about them."
   },
   {
    "id": "hu2",
    "kind": "scenario",
    "title": "Big tasks, calm brain",
    "intro": "When work feels too big, your brain can switch to panic mode. Here are ways to switch it back.",
    "scenes": [
     {
      "emoji": "📚",
      "s": "You open a worksheet and it looks HUGE. You feel like giving up before you start.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Cover everything except question 1. Just do that one.",
        "r": "best",
        "fb": "Yes! Breaking it into small steps makes big tasks manageable. One tick at a time."
       },
       {
        "t": "Shove it away and do something else.",
        "r": "no",
        "fb": "Avoiding it makes the worry grow, and it is still waiting for you later."
       },
       {
        "t": "Take 3 slow breaths, then start with the easiest question.",
        "r": "best",
        "fb": "Great combo. Calm body first, then an easy win to get moving."
       },
       {
        "t": "Rush through and guess everything to get it over with.",
        "r": "ok",
        "fb": "It's done, but rushing means mistakes. Slow and steady usually feels better."
       }
      ]
     },
     {
      "emoji": "❌",
      "s": "You got 2 quiz answers wrong in a row. You feel frustrated.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Read the tip, then try the next one carefully.",
        "r": "best",
        "fb": "That's persistence. Mistakes are information, not failure."
       },
       {
        "t": "Say \"I'm just dumb at maths\" and stop.",
        "r": "no",
        "fb": "That thought isn't true. Try: \"I can't do this YET.\""
       },
       {
        "t": "Take a 2-minute break, then come back.",
        "r": "ok",
        "fb": "A short break can reset your brain. Just make sure you come back."
       },
       {
        "t": "Ask a grown-up to show you one example.",
        "r": "best",
        "fb": "Asking for help is a strength. Even experts ask questions."
       }
      ]
     },
     {
      "emoji": "🙋",
      "s": "You're stuck on a question and everyone around you seems to know the answer.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Put your hand up or ask: \"Can you help me with this bit?\"",
        "r": "best",
        "fb": "Brave and smart. Most of the time, other people are stuck too."
       },
       {
        "t": "Copy someone else's answer.",
        "r": "no",
        "fb": "You won't learn it that way, and you'll be stuck again next time."
       },
       {
        "t": "Try a different way: draw it, or use smaller numbers.",
        "r": "best",
        "fb": "Great problem-solving. A new strategy often unlocks it."
       },
       {
        "t": "Sit quietly and hope nobody notices.",
        "r": "no",
        "fb": "The worry stays and so does the question. Asking feels scary for 5 seconds, then it's done."
       }
      ]
     }
    ],
    "reflect": "What helps you most when something feels too hard? Tell a grown-up your top strategy.",
    "mission": "Next time a task looks big today, cover it up and do just the first step. Notice how it feels."
   },
   {
    "id": "hu3",
    "kind": "scenario",
    "title": "Seeing it their way",
    "intro": "Great friends and great teammates try to understand how other people feel.",
    "scenes": [
     {
      "emoji": "🏉",
      "s": "In touch footy, your teammate drops the ball and your team loses the game.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Say: \"Unlucky, we'll get them next time.\"",
        "r": "best",
        "fb": "That's what a great teammate does. They probably feel terrible already."
       },
       {
        "t": "Tell them they lost the game for everyone.",
        "r": "no",
        "fb": "Blaming hurts and doesn't help the team improve."
       },
       {
        "t": "Say nothing.",
        "r": "ok",
        "fb": "Better than blaming, but a kind word would mean a lot right now."
       },
       {
        "t": "Offer to practise catching together.",
        "r": "best",
        "fb": "Kind and helpful. You turned a bad moment into teamwork."
       }
      ]
     },
     {
      "emoji": "🧸",
      "s": "Your sister used your things without asking and you're annoyed.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Say: \"I feel annoyed when you use my stuff without asking. Next time please ask first.\"",
        "r": "best",
        "fb": "Perfect I-statement. Clear, calm and fair."
       },
       {
        "t": "Grab it back and yell.",
        "r": "no",
        "fb": "Yelling usually starts a bigger fight, and someone might get hurt."
       },
       {
        "t": "Think about why she wanted it. Maybe she wanted to be like you?",
        "r": "best",
        "fb": "Seeing it from her side helps you stay calm. Then you can still ask her to ask first."
       },
       {
        "t": "Get a grown-up straight away.",
        "r": "ok",
        "fb": "Sometimes needed, but try using your words first."
       }
      ]
     },
     {
      "emoji": "🪑",
      "s": "A new kid is sitting alone at lunch.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Say hi and ask if they want to join your game.",
        "r": "best",
        "fb": "Small actions like this can change someone's whole day."
       },
       {
        "t": "Think \"Someone else will do it.\"",
        "r": "no",
        "fb": "Often everyone thinks that, so nobody does. You can be the one."
       },
       {
        "t": "Wave and smile.",
        "r": "ok",
        "fb": "Nice start! Next step: say a few words."
       },
       {
        "t": "Ask them what they like doing.",
        "r": "best",
        "fb": "Great conversation starter. Everyone likes being asked about themselves."
       }
      ]
     }
    ],
    "reflect": "Think of a time someone was kind to you when you felt left out or upset. How did it feel?",
    "mission": "Today, notice how someone in your family is feeling and do one kind thing for them."
   },
   {
    "id": "hu4",
    "kind": "scenario",
    "title": "Speak up, sort it out",
    "intro": "Disagreements happen. Sorting them out well is a superpower.",
    "scenes": [
     {
      "emoji": "🗣️",
      "s": "A friend keeps interrupting you whenever you talk.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Say calmly: \"Can I finish my idea first? Then I'd love to hear yours.\"",
        "r": "best",
        "fb": "Respectful and clear. You stood up for yourself kindly."
       },
       {
        "t": "Stop talking and sulk.",
        "r": "no",
        "fb": "Your ideas matter. Sulking doesn't tell them what you need."
       },
       {
        "t": "Talk louder over them.",
        "r": "ok",
        "fb": "Understandable, but it can turn into a shouting match."
       },
       {
        "t": "Tell them after: \"I felt like I didn't get a turn to talk.\"",
        "r": "best",
        "fb": "Good timing. Talking privately often works best."
       }
      ]
     },
     {
      "emoji": "⚽",
      "s": "You and a friend disagree about the rules of a game. It's getting heated.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Suggest: \"Let's each try one game with our rules.\"",
        "r": "best",
        "fb": "Compromise! Everyone gets something and the game continues."
       },
       {
        "t": "Quit and take the ball home.",
        "r": "no",
        "fb": "Then nobody plays, including you."
       },
       {
        "t": "Ask someone neutral to decide.",
        "r": "ok",
        "fb": "Can work, as long as you both agree to accept the decision."
       },
       {
        "t": "Take 3 breaths before you reply.",
        "r": "best",
        "fb": "Calming down first makes a fair solution much easier."
       }
      ]
     },
     {
      "emoji": "🤝",
      "s": "You said something mean when you were angry and now your friend won't talk to you.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Say sorry and name what you did: \"Sorry I called you that. It wasn't fair.\"",
        "r": "best",
        "fb": "A real apology names the mistake. That's how trust gets rebuilt."
       },
       {
        "t": "Wait for them to come to you.",
        "r": "ok",
        "fb": "Sometimes people need space, but a sorry from you can speed things up."
       },
       {
        "t": "Say \"Sorry, but you started it.\"",
        "r": "no",
        "fb": "A \"sorry, but\" isn't really a sorry. Leave out the \"but\"."
       },
       {
        "t": "Write them a short note.",
        "r": "best",
        "fb": "Great if talking feels hard. Kind words on paper still count."
       }
      ]
     }
    ],
    "reflect": "What is the hardest part about saying sorry? Why does it matter?",
    "mission": "Practise one I-statement today: \"I feel ___ when ___. Could we ___?\""
   },
   {
    "id": "hu5",
    "kind": "scenario",
    "title": "Group chats & online",
    "intro": "The same friendship rules apply online, but it's easier to get them wrong.",
    "scenes": [
     {
      "emoji": "📱",
      "s": "A group chat starts making fun of someone who isn't in it.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Don't join in, and say \"Not cool, let's stop.\"",
        "r": "best",
        "fb": "Upstanders change what happens. It takes courage, and you have it."
       },
       {
        "t": "Add a laughing emoji so you fit in.",
        "r": "no",
        "fb": "Even an emoji joins in. The person could see it later."
       },
       {
        "t": "Leave the chat and tell a grown-up.",
        "r": "best",
        "fb": "Good choice, especially if it keeps going."
       },
       {
        "t": "Stay quiet.",
        "r": "ok",
        "fb": "Better than joining in, but a kind word or telling an adult helps more."
       }
      ]
     },
     {
      "emoji": "🙁",
      "s": "You find out you were left out of a group chat.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Talk to a friend you trust about how you feel.",
        "r": "best",
        "fb": "Sharing feelings with someone safe makes them easier to handle."
       },
       {
        "t": "Start a new chat about the people who left you out.",
        "r": "no",
        "fb": "That repeats the hurt for someone else."
       },
       {
        "t": "Remind yourself: one chat doesn't decide who you are.",
        "r": "best",
        "fb": "Strong thinking. Your worth isn't a group chat."
       },
       {
        "t": "Ask to be added.",
        "r": "ok",
        "fb": "Totally fine to ask politely, just be ready for any answer."
       }
      ]
     },
     {
      "emoji": "📸",
      "s": "Someone posts a photo of you that you don't like.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Ask them politely to take it down.",
        "r": "best",
        "fb": "You're allowed to say how your image is used."
       },
       {
        "t": "Post an embarrassing photo of them back.",
        "r": "no",
        "fb": "Revenge makes it worse for everyone."
       },
       {
        "t": "Tell a grown-up if they won't take it down.",
        "r": "best",
        "fb": "That's exactly what adults are there for."
       },
       {
        "t": "Ignore it and hope it goes away.",
        "r": "ok",
        "fb": "Sometimes it does, but it's OK to speak up."
       }
      ]
     }
    ],
    "reflect": "What makes a good online friend? Come up with 3 rules for kind group chats.",
    "mission": "Send someone a kind message today (with a grown-up's OK)."
   },
   {
    "id": "hu6",
    "kind": "steps",
    "title": "Build your calm-down toolkit",
    "materials": [
     "Paper",
     "Pencils"
    ],
    "steps": [
     "Draw a big toolbox on your page.",
     "Inside, draw or write 5 things that help YOU calm down (e.g. slow breathing, shooting hoops, drawing, music, a hug, a walk).",
     "Circle the one that works fastest.",
     "Add one \"stuck tool\": what you'll say when you need help, e.g. \"Can you help me get started?\"",
     "Stick it on your wall so future-you can use it."
    ]
   },
   {
    "id": "hu7",
    "kind": "steps",
    "title": "Chunk it! Big job planner",
    "materials": [
     "Paper",
     "Pencil"
    ],
    "steps": [
     "Pick a big job (tidy your room, a project, a hard worksheet).",
     "Break it into 5 tiny steps, each one should take under 10 minutes.",
     "Draw a tick box next to each step.",
     "Do step 1 right now.",
     "Celebrate each tick, even small ones count! Then show a grown-up your planner."
    ]
   },
   {
    "id": "hu8",
    "kind": "steps",
    "title": "Power of YET",
    "materials": [
     "Paper",
     "Pencil"
    ],
    "steps": [
     "Write 5 things you think \"I can't do\".",
     "Add the word YET to the end of each one.",
     "Next to each, write one tiny step to get better (e.g. \"practise 5 minutes a day\").",
     "Pick one and do the first step today."
    ]
   },
   {
    "id": "hu9",
    "kind": "steps",
    "title": "Friendship detective",
    "materials": [
     "Paper",
     "Pencil"
    ],
    "steps": [
     "Write the names of 3 people who are good friends to you (family counts!).",
     "For each, write ONE thing they do that makes them a good friend.",
     "Circle the qualities you also do, and star one you want to do more.",
     "Plan: how will you show that quality this week?"
    ]
   },
   {
    "id": "hu10",
    "kind": "steps",
    "title": "Cooperation challenge",
    "materials": [
     "Blocks, cups or recycling",
     "A partner (sister, parent)"
    ],
    "steps": [
     "With a partner, build the tallest tower you can, but each person can only use ONE hand.",
     "You must agree on the plan before you start.",
     "Take turns being the leader for 2 minutes each.",
     "After: what helped you work together? What was tricky? Talk about it."
    ]
   },
   {
    "id": "hu11",
    "kind": "steps",
    "title": "Body clues map",
    "materials": [
     "Paper",
     "Coloured pencils"
    ],
    "steps": [
     "Draw an outline of a person (that's you!).",
     "Colour where you feel ANGER (red), WORRY (purple) and HAPPY (yellow), e.g. hot face, tight tummy.",
     "Write: \"When I notice these clues, I can…\" and list 2 calm tools.",
     "Share it with a grown-up so they know your clues too."
    ]
   },
   {
    "id": "hu12",
    "kind": "breathe",
    "title": "Calm skills practice"
   }
  ],
  "L": [
   {
    "id": "hl1",
    "kind": "scenario",
    "title": "Playing together",
    "intro": "Playing with friends is more fun when everyone feels included.",
    "scenes": [
     {
      "emoji": "🎲",
      "s": "Your friend wants to play a different game than you.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Say: \"Let's play yours first, then mine.\"",
        "r": "best",
        "fb": "Taking turns is fair, and everyone gets a go!"
       },
       {
        "t": "Say: \"Fine, I'm not playing then.\"",
        "r": "no",
        "fb": "Then nobody has fun. Try a deal instead."
       },
       {
        "t": "Make up a new game that mixes both ideas.",
        "r": "best",
        "fb": "So creative! Mixing ideas is great teamwork."
       },
       {
        "t": "Play their game but grumble the whole time.",
        "r": "ok",
        "fb": "Nice that you joined in. Try to have fun too!"
       }
      ]
     },
     {
      "emoji": "👋",
      "s": "Someone you don't know well asks to join your game.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Say: \"Sure! Do you want to be on my team?\"",
        "r": "best",
        "fb": "Including people makes friends. Great job!"
       },
       {
        "t": "Say: \"No, it's only for us.\"",
        "r": "no",
        "fb": "Being left out feels sad. Imagine if it was you."
       },
       {
        "t": "Explain the rules so they can play.",
        "r": "best",
        "fb": "Helpful and kind. Now they know how to have fun too."
       },
       {
        "t": "Shrug and keep playing.",
        "r": "ok",
        "fb": "They might not know if they can join. Use your words!"
       }
      ]
     },
     {
      "emoji": "😤",
      "s": "You lose a game and you feel cross.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Say \"Good game!\" and take a big breath.",
        "r": "best",
        "fb": "Being a good sport is a real skill. Well done!"
       },
       {
        "t": "Say it's not fair and stomp off.",
        "r": "no",
        "fb": "Big feelings are OK, but stomping off can hurt friendships."
       },
       {
        "t": "Ask to play again.",
        "r": "ok",
        "fb": "Sure! Just make sure you can be calm if you lose again."
       },
       {
        "t": "Tell yourself: \"It's just a game. I had fun.\"",
        "r": "best",
        "fb": "Great self-talk. That helps your feelings shrink."
       }
      ]
     }
    ],
    "reflect": "What makes a game fun for everyone? Tell a grown-up your best idea.",
    "mission": "Today, ask someone in your family to choose a game and play it their way."
   },
   {
    "id": "hl2",
    "kind": "scenario",
    "title": "Using our words",
    "intro": "Our words help others understand what we need. Speak up clearly!",
    "scenes": [
     {
      "emoji": "🪑",
      "s": "Someone takes your seat when you get up for a second.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Say clearly: \"Excuse me, I was sitting there.\"",
        "r": "best",
        "fb": "Clear and polite. Using a strong, clear voice helps people hear you."
       },
       {
        "t": "Push them off.",
        "r": "no",
        "fb": "Pushing can hurt someone. Use words first."
       },
       {
        "t": "Find another seat this time.",
        "r": "ok",
        "fb": "That's easy-going! It's also OK to speak up."
       },
       {
        "t": "Cry and say nothing.",
        "r": "no",
        "fb": "Your feelings are OK, but they won't know what's wrong. Try telling them."
       }
      ]
     },
     {
      "emoji": "📢",
      "s": "You're telling the group an idea, but nobody can hear you.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Use your big, clear voice and look at them.",
        "r": "best",
        "fb": "Yes! Your ideas deserve to be heard."
       },
       {
        "t": "Give up and stay quiet.",
        "r": "no",
        "fb": "Your idea might be the best one! Try again, louder."
       },
       {
        "t": "Wait for a quiet moment, then speak up.",
        "r": "best",
        "fb": "Smart timing. Now everyone can listen."
       },
       {
        "t": "Tug someone's sleeve.",
        "r": "ok",
        "fb": "That gets attention, then use your words!"
       }
      ]
     },
     {
      "emoji": "👑",
      "s": "A friend is being bossy and telling everyone what to do.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Say: \"Can we all have a turn to choose?\"",
        "r": "best",
        "fb": "Fair and kind. You stood up for everyone."
       },
       {
        "t": "Call them a mean name.",
        "r": "no",
        "fb": "Name-calling hurts. Say what you need instead."
       },
       {
        "t": "Go play something else.",
        "r": "ok",
        "fb": "OK sometimes, but you could try sharing your idea first."
       },
       {
        "t": "Say: \"I feel left out when I don't get a choice.\"",
        "r": "best",
        "fb": "That's an I-statement! Super clear."
       }
      ]
     }
    ],
    "reflect": "When is it hard to speak up? What could you say next time?",
    "mission": "Today, practise your big clear voice: tell your family one fun fact at dinner."
   },
   {
    "id": "hl3",
    "kind": "scenario",
    "title": "Kind and thoughtful",
    "intro": "Noticing how others feel is called empathy. You can be an empathy hero!",
    "scenes": [
     {
      "emoji": "😢",
      "s": "Your friend is sad because they lost their favourite toy.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Say: \"Oh no, that's really sad. Do you want help looking?\"",
        "r": "best",
        "fb": "You noticed their feelings and offered help. That's empathy!"
       },
       {
        "t": "Say: \"It's just a toy.\"",
        "r": "no",
        "fb": "To them it's important. Try to imagine how they feel."
       },
       {
        "t": "Give them a hug if they want one.",
        "r": "best",
        "fb": "Kind! Always check they want a hug first."
       },
       {
        "t": "Change the subject.",
        "r": "ok",
        "fb": "Sometimes that helps, but first show them you care."
       }
      ]
     },
     {
      "emoji": "🧒",
      "s": "A new girl at holiday care is standing by herself.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Smile and ask her name.",
        "r": "best",
        "fb": "A smile and a hello can make someone's day!"
       },
       {
        "t": "Wait for her to come to you.",
        "r": "ok",
        "fb": "She might feel too shy. You could be brave first."
       },
       {
        "t": "Invite her to play with you.",
        "r": "best",
        "fb": "Wonderful. You just helped someone feel welcome."
       },
       {
        "t": "Whisper about her with friends.",
        "r": "no",
        "fb": "Whispering about someone can make them feel bad."
       }
      ]
     },
     {
      "emoji": "🏠",
      "s": "Your brother is grumpy after a hard day.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Ask: \"Are you OK? Do you want to play something?\"",
        "r": "best",
        "fb": "Caring question! Asking shows you notice."
       },
       {
        "t": "Annoy him to make him laugh.",
        "r": "no",
        "fb": "That might make the grumps worse."
       },
       {
        "t": "Give him some quiet space.",
        "r": "best",
        "fb": "Sometimes space is the kindest thing. Good thinking."
       },
       {
        "t": "Tell Mum he's being grumpy.",
        "r": "ok",
        "fb": "Grown-ups can help, but you could try being kind first."
       }
      ]
     }
    ],
    "reflect": "How can you tell when someone is sad? What clues do you notice?",
    "mission": "Do 3 kind things today and tell a grown-up about them at dinner."
   },
   {
    "id": "hl4",
    "kind": "scenario",
    "title": "Big feelings",
    "intro": "Everyone has big feelings. We can learn what to do with them.",
    "scenes": [
     {
      "emoji": "😡",
      "s": "You feel REALLY angry because your tower got knocked over.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Stop, take 3 big breaths, then talk.",
        "r": "best",
        "fb": "Breathing first helps your brain think clearly."
       },
       {
        "t": "Knock someone else's thing over.",
        "r": "no",
        "fb": "That makes two people upset. Try breathing first."
       },
       {
        "t": "Say: \"I'm angry because my tower fell!\"",
        "r": "best",
        "fb": "Naming your feeling makes it smaller. Great job!"
       },
       {
        "t": "Squeeze a pillow until you calm down.",
        "r": "ok",
        "fb": "Safe way to let the anger out! Then talk about it."
       }
      ]
     },
     {
      "emoji": "😟",
      "s": "You feel worried about trying something new.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Tell a grown-up: \"I feel nervous.\"",
        "r": "best",
        "fb": "Sharing worries helps them shrink."
       },
       {
        "t": "Refuse to try at all.",
        "r": "no",
        "fb": "You might miss something fun! Try a little bit first."
       },
       {
        "t": "Say to yourself: \"I can try. It's OK to make mistakes.\"",
        "r": "best",
        "fb": "Brave self-talk! You've got this."
       },
       {
        "t": "Watch for a bit first, then join.",
        "r": "ok",
        "fb": "That's a gentle way to start. Good plan."
       }
      ]
     },
     {
      "emoji": "🧮",
      "s": "You're stuck on a maths question and feel frustrated.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Use your fingers, or draw it.",
        "r": "best",
        "fb": "Trying a new strategy is smart thinking!"
       },
       {
        "t": "Scribble all over the page.",
        "r": "no",
        "fb": "That makes it harder. Try a calm breath instead."
       },
       {
        "t": "Ask a grown-up: \"Can you help me start?\"",
        "r": "best",
        "fb": "Asking for help is brave and clever."
       },
       {
        "t": "Skip it and come back later.",
        "r": "ok",
        "fb": "Good idea sometimes. Just remember to come back!"
       }
      ]
     }
    ],
    "reflect": "Which calm-down idea do you like best? Show a grown-up how you do it.",
    "mission": "When you feel a big feeling today, try your favourite calm tool and notice what happens."
   },
   {
    "id": "hl5",
    "kind": "scenario",
    "title": "Making up",
    "intro": "Even good friends have problems. Fixing them makes friendships stronger.",
    "scenes": [
     {
      "emoji": "💔",
      "s": "You said something unkind and your friend is upset.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Say: \"I'm sorry I said that. That was unkind.\"",
        "r": "best",
        "fb": "A great sorry says what you did. Well done."
       },
       {
        "t": "Say: \"I was only joking.\"",
        "r": "no",
        "fb": "Even jokes can hurt. A real sorry is better."
       },
       {
        "t": "Draw them a sorry picture.",
        "r": "best",
        "fb": "Lovely. Actions can say sorry too."
       },
       {
        "t": "Pretend it didn't happen.",
        "r": "ok",
        "fb": "They might still feel hurt. Try saying sorry."
       }
      ]
     },
     {
      "emoji": "🧩",
      "s": "Your friend broke your puzzle by accident.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Say: \"That's OK, accidents happen. Can you help me fix it?\"",
        "r": "best",
        "fb": "Kind and fair! Working together to fix it is great."
       },
       {
        "t": "Shout: \"You ruined it!\"",
        "r": "no",
        "fb": "They didn't mean to. Shouting makes them feel worse."
       },
       {
        "t": "Tell them you feel sad, then forgive them.",
        "r": "best",
        "fb": "Sharing feelings AND forgiving. Super friend!"
       },
       {
        "t": "Stop being their friend.",
        "r": "no",
        "fb": "One accident isn't worth losing a friend."
       }
      ]
     },
     {
      "emoji": "👭",
      "s": "Two friends both want to play with you, but they don't want to play together.",
      "q": "What could you do?",
      "o": [
       {
        "t": "Say: \"Let's all play together!\" and suggest a game.",
        "r": "best",
        "fb": "Bringing people together is a special skill."
       },
       {
        "t": "Pick one and ignore the other.",
        "r": "no",
        "fb": "The other friend might feel very left out."
       },
       {
        "t": "Play with one now and the other after.",
        "r": "ok",
        "fb": "Fair turns! Even better if you can all play together."
       },
       {
        "t": "Ask a grown-up for game ideas for three.",
        "r": "best",
        "fb": "Smart. Grown-ups know lots of 3-person games!"
       }
      ]
     }
    ],
    "reflect": "Why is saying sorry important? How do you feel after making up?",
    "mission": "Make a \"kindness card\" for someone special and give it to them today."
   },
   {
    "id": "hl6",
    "kind": "steps",
    "title": "Make a calm-down jar",
    "adult": true,
    "materials": [
     "A clear jar or plastic bottle with lid",
     "Warm water",
     "Glitter glue or clear glue + glitter",
     "Food colouring (optional)"
    ],
    "steps": [
     "With a grown-up, fill the jar 3/4 with warm water.",
     "Add 2 big squeezes of glitter glue (or glue + glitter) and shake.",
     "Add a drop of food colouring if you like.",
     "Screw the lid on tight (a grown-up can tape it).",
     "When you feel a big feeling, shake it and breathe slowly until the glitter settles."
    ]
   },
   {
    "id": "hl7",
    "kind": "steps",
    "title": "Feelings charades",
    "materials": [
     "Paper slips",
     "Pencil"
    ],
    "steps": [
     "Write 8 feelings on slips: happy, sad, angry, worried, excited, proud, bored, scared.",
     "Fold them and take turns picking one.",
     "Act it out with no words, using just your face and body!",
     "Others guess. Then say one time you felt that feeling."
    ]
   },
   {
    "id": "hl8",
    "kind": "steps",
    "title": "Friendship recipe",
    "materials": [
     "Paper",
     "Pencils"
    ],
    "steps": [
     "Write \"Recipe for a Great Friend\" at the top.",
     "List ingredients, e.g. \"2 cups of sharing, 1 spoon of listening\".",
     "Write the method: what do you DO to be a good friend?",
     "Decorate it like a real recipe card!"
    ]
   },
   {
    "id": "hl9",
    "kind": "steps",
    "title": "Kindness bingo",
    "materials": [
     "Paper",
     "Pencil"
    ],
    "steps": [
     "Draw a 3 × 3 grid.",
     "Fill each box with a kind act, e.g. \"help set the table\", \"say thank you\", \"share a toy\", \"give a compliment\".",
     "Try to cross off a line today!",
     "Keep going this week to fill the whole card."
    ]
   },
   {
    "id": "hl10",
    "kind": "steps",
    "title": "Listening game",
    "materials": [
     "A partner"
    ],
    "steps": [
     "Ask your partner to tell you about their favourite thing for 1 minute.",
     "Listen with your eyes and ears, no interrupting!",
     "Repeat back 3 things they said.",
     "Swap! How did it feel to be really listened to?"
    ]
   },
   {
    "id": "hl11",
    "kind": "steps",
    "title": "Conversation starter cards",
    "materials": [
     "Paper cut into 10 cards",
     "Pencils"
    ],
    "steps": [
     "Write one question on each card, e.g. \"What's your favourite animal?\" or \"If you could fly, where would you go?\"",
     "Decorate the cards.",
     "Use 3 of them at dinner tonight.",
     "Bring them to your next play date!"
    ]
   },
   {
    "id": "hl12",
    "kind": "breathe",
    "title": "Calm skills practice"
   }
  ]
 },
 "kidTasks": {
  "oscar": {
   "interest": [
    {
     "title": "Disaster-proof shelter",
     "mins": 30,
     "materials": [
      "Recycling (boxes, tubes, foil)",
      "Tape"
     ],
     "steps": [
      "Pick a disaster: bushfire, flood, cyclone or earthquake.",
      "Sketch a shelter design and label 3 features that keep people safe.",
      "Build a model from recycling.",
      "Test it with a grown-up (a fan for wind, a spray bottle for rain). What would you improve?"
     ]
    },
    {
     "title": "Secret binary messages",
     "mins": 30,
     "steps": [
      "Computers use only 0s and 1s (binary). Ask a grown-up to show you a binary alphabet chart, or make one together (A = 1, B = 10, C = 11…).",
      "Write your name in binary.",
      "Write a secret 3-word message in binary and give it to Ruby or a parent to crack.",
      "Bonus: what is 1010 in normal numbers?"
     ]
    },
    {
     "title": "Touch footy coach",
     "mins": 30,
     "steps": [
      "Design 3 drills that would make your touch team better (draw them with arrows).",
      "Write the coaching tip for each drill.",
      "Draw one attacking play on a mini field diagram.",
      "Teach one drill to a family member in the backyard!"
     ]
    },
    {
     "title": "2-minute expert talk",
     "mins": 30,
     "steps": [
      "Pick a topic you love.",
      "Write 4 cue cards: hook, 2 big facts, a cool ending.",
      "Practise it twice out loud: big voice, look up from your cards.",
      "Present it at dinner. Ask for one star (something good) and one wish (something to improve)."
     ]
    },
    {
     "title": "Algorithm challenge",
     "mins": 30,
     "steps": [
      "Write step-by-step instructions (an algorithm) for making a sandwich.",
      "A grown-up must follow EXACTLY what you wrote, nothing more!",
      "Laugh at the bugs, then fix your algorithm.",
      "Try again. How many steps did you need in the end?"
     ]
    }
   ],
   "readingTasks": [
    {
     "id": "or1",
     "title": "Smooth reader",
     "mins": 20,
     "steps": [
      "Pick one page of your book.",
      "Read it aloud 3 times. Time each read with a stopwatch.",
      "Notice: does it get smoother and faster each time?",
      "Write your 3 times down and circle your best."
     ]
    },
    {
     "id": "or2",
     "title": "Reading detective",
     "mins": 20,
     "steps": [
      "Read for 15 minutes.",
      "Find 2 places where the author doesn't SAY how a character feels, but gives clues.",
      "Write: \"I think ___ feels ___ because ___.\""
     ]
    },
    {
     "id": "or3",
     "title": "Read like a narrator",
     "mins": 20,
     "steps": [
      "Choose an exciting page.",
      "Read it aloud to a grown-up with expression: pause at full stops, change your voice for speech.",
      "Ask for one star and one wish."
     ]
    },
    {
     "id": "or4",
     "title": "Between the lines",
     "mins": 20,
     "steps": [
      "Read for 15 minutes.",
      "Write 2 questions whose answers are NOT written in the text.",
      "Answer them using clues from the story."
     ]
    }
   ],
   "writingSteps": [
    "Idea storm: set a 3-minute timer and write 5 ideas. No wrong answers!",
    "Circle your favourite idea.",
    "Plan in 3 boxes: Beginning, Problem, Ending (dot points only).",
    "Write one sentence for each dot point.",
    "Sentence stretcher: make 3 sentences longer by adding WHO, WHERE, WHEN or WHY.",
    "Read it to someone and ask: \"What do you want to know more about?\" Add it in."
   ]
  },
  "ruby": {
   "interest": [
    {
     "title": "River time detective",
     "mins": 30,
     "materials": [
      "Paper",
      "Pencils"
     ],
     "steps": [
      "Draw the Brisbane River as a long wiggly line across your page.",
      "Add a timeline: long ago (First Nations people, canoes), then (ships, settlers), now (ferries, bridges).",
      "Ask a grown-up to help you find one old photo of Brisbane online.",
      "Write 3 ways the river has changed."
     ]
    },
    {
     "title": "Mini movie maker",
     "mins": 30,
     "adult": true,
     "steps": [
      "Pick a message, e.g. \"How to be a good friend\" or \"My favourite healthy snack\".",
      "Draw a 4-box storyboard: what will each shot show?",
      "With a grown-up, film your 4 shots on the iPad.",
      "Add a title and show your family!"
     ]
    },
    {
     "title": "Choir star practice",
     "mins": 30,
     "steps": [
      "Choose a song you sing at choir or love.",
      "Warm up: hum, then sing \"la la la\" up and down.",
      "Practise the song with actions and your BIG, clear voice.",
      "Perform it for the family, and teach them the chorus!"
     ]
    },
    {
     "title": "Robot code game",
     "mins": 30,
     "materials": [
      "Paper",
      "Pencil"
     ],
     "steps": [
      "A grown-up or Oscar is the robot. They can only do what your code says!",
      "Write code with arrows: ⬆️ 1 step, ⬅️ turn left, ➡️ turn right.",
      "Guide your robot across the room to a \"treasure\".",
      "Debug: if the robot goes wrong, fix your code and try again."
     ]
    },
    {
     "title": "Healthy snack inventor",
     "mins": 30,
     "adult": true,
     "steps": [
      "Design a healthy snack using fruit, veggies or yoghurt. Draw it and give it a fun name.",
      "Make it with a grown-up.",
      "Write a recipe card with ingredients and steps.",
      "Rate it out of 5 and ask the family to rate it too!"
     ]
    },
    {
     "title": "Family history interview",
     "mins": 30,
     "steps": [
      "Pick a grandparent or older family member.",
      "Write 5 questions, e.g. \"What games did you play as a kid?\"",
      "Interview them (in person or on a call) and write their answers.",
      "Draw a picture of their childhood from what they told you."
     ]
    }
   ],
   "readingTasks": [
    {
     "id": "rr1",
     "title": "Across-the-room reader",
     "mins": 20,
     "steps": [
      "Ask a grown-up to stand on the other side of the room.",
      "Read a page aloud. They give a thumbs up when they can hear EVERY word.",
      "Try the speech parts too: keep your voice big for the dialogue!"
     ]
    },
    {
     "id": "rr2",
     "title": "Radio presenter",
     "mins": 20,
     "adult": true,
     "steps": [
      "Pretend you're on the radio.",
      "With a grown-up, record yourself reading a page on the iPad.",
      "Listen back: loud enough? clear enough? exciting enough?",
      "Record one more time and hear how you improved!"
     ]
    },
    {
     "id": "rr3",
     "title": "Character voices",
     "mins": 20,
     "steps": [
      "Pick a page with lots of talking.",
      "Give each character a different voice, but keep every voice loud and clear.",
      "Perform it for someone!"
     ]
    },
    {
     "id": "rr4",
     "title": "Read and react",
     "mins": 20,
     "steps": [
      "Read for 15 minutes.",
      "For 2 big moments, draw the character's face.",
      "Write how they REACTED: what did they say, do or feel?"
     ]
    }
   ],
   "writingSteps": [
    "Plan: who is in it, where, the problem, and the ending.",
    "Write your story (at least 8 sentences).",
    "Feelings check: after each big event, add what your character SAID, DID or THOUGHT.",
    "Senses check: add one thing they could see, hear or smell.",
    "Read it aloud in your big, clear reading voice!"
   ]
  }
 },
 "kidFocus": {
  "oscar": {
   "topics": [
    "mult",
    "area",
    "reading",
    "writing"
   ]
  },
  "ruby": {
   "topics": [
    "placevalue",
    "fractions",
    "addsub",
    "writing"
   ]
  }
 }
});
window.HQ_CONTENT.version = 'v2-reports';
window.HQ_CONTENT.topicNames.area = 'Area & perimeter';
window.HQ_CONTENT.struggleOptions.splice(5, 0, { label: 'Area & perimeter', topic: 'area' });
window.HQ_CONTENT.reading.U.push(...[{"title": "The Empty Seat", "passage": "Leo arrived at the bus stop and looked for Kai, who usually saved him a spot. Today Kai was sitting at the back with three boys from the soccer team, laughing loudly. Leo hesitated, then sat in the front row and stared out the window, his backpack hugged tight against his chest. At the next stop, a quiet girl named Ava climbed on and sat next to him. \"I like your drawing,\" she said, pointing at the dragon on his pencil case. Leo felt his shoulders drop a little. By the time the bus pulled up at school, they had invented a whole comic about dragons that played soccer.", "qs": [{"q": "How do you think Leo felt when he saw Kai at the back?", "o": ["Excited", "Left out and unsure", "Angry at Ava", "Sleepy"], "a": 1, "e": "He hesitated and hugged his backpack tight: clues that he felt unsure and left out."}, {"q": "What does \"his shoulders dropped a little\" suggest?", "o": ["He was tired", "He started to relax", "He dropped his bag", "He was cold"], "a": 1, "e": "When we relax, tension leaves our shoulders. The author shows feelings through the body."}, {"q": "Why might Kai be sitting with the soccer boys?", "o": ["He hates Leo", "He was making new friends from his team", "The bus driver told him to", "It was raining"], "a": 1, "e": "The text doesn't say Kai was being mean. Friends can make new friends too."}, {"q": "What is the main message of the story?", "o": ["Buses are noisy", "A new friendship can start when you least expect it", "Dragons play soccer", "Never sit in the front"], "a": 1}]}, {"title": "The Science Fair", "passage": "Mia stared at her volcano. It was supposed to erupt with bubbly red foam, but when she poured in the vinegar, nothing happened except a sad little fizz. The judges were three tables away. Her hands felt sweaty. She remembered what her coach always said: \"When plan A fails, the alphabet has 25 more letters.\" Mia checked her notes, noticed she'd used plain flour instead of baking soda, and asked her teacher if there was any baking soda in the staffroom. Two minutes later, when the judges arrived, the volcano roared to life.", "qs": [{"q": "Why did Mia's hands feel sweaty?", "o": ["It was hot", "She was nervous about the judges", "She had washed them", "She spilled vinegar"], "a": 1}, {"q": "What does her coach's saying mean?", "o": ["Learn the alphabet", "If one plan fails, try another", "Only use plan A", "Give up quickly"], "a": 1}, {"q": "Which word best describes Mia?", "o": ["Lazy", "Persistent", "Rude", "Careless"], "a": 1, "e": "She didn't give up. She found the problem and asked for help."}, {"q": "What can you infer about why the volcano failed at first?", "o": ["The vinegar was old", "She used the wrong ingredient", "It was too cold", "The judges were watching"], "a": 1}]}, {"title": "Captain's Call", "passage": "Coach handed Jordan the captain's armband before the final. Jordan grinned, but as the game went on, the team fell behind by two tries. Sam, the fastest player, kept grabbing the ball and running alone. Jordan felt frustrated. At half-time, instead of yelling, Jordan gathered everyone in a circle. \"Sam, you're our fastest, so let's set up plays where we pass it to you on the wing.\" Sam nodded slowly. In the second half, the team passed more, and Sam scored twice from the wing.", "qs": [{"q": "Why was Jordan frustrated?", "o": ["It was raining", "Sam was playing alone instead of as a team", "Coach yelled", "Jordan was tired"], "a": 1}, {"q": "What does Jordan's half-time choice tell us about Jordan?", "o": ["Jordan is bossy", "Jordan is a thoughtful leader", "Jordan wants to quit", "Jordan is shy"], "a": 1}, {"q": "Why might Sam have \"nodded slowly\"?", "o": ["He was sleepy", "He was thinking about the idea and agreeing", "He didn't hear", "He was angry"], "a": 1}, {"q": "What is the big idea in this story?", "o": ["Fast players should always run alone", "Using each person's strengths helps the whole team", "Captains should yell", "Finals are easy"], "a": 1}]}]);
window.HQ_CONTENT.reading.L.push(...[{"title": "The Choir Concert", "passage": "Ella's knees were wobbly as she walked onto the stage. Her part was a solo line in the middle of the song. When it was her turn, her voice came out as a tiny whisper. Then she saw her grandma in the front row, giving her a big thumbs up. Ella took a deep breath, stood tall, and sang the next line loud and clear. The whole audience clapped. Afterwards, Grandma said, \"I heard every single word!\"", "qs": [{"q": "How did Ella feel at the start?", "o": ["Nervous", "Bored", "Angry", "Sleepy"], "a": 0, "e": "Wobbly knees and a tiny whisper are clues she was nervous."}, {"q": "What helped Ella sing louder?", "o": ["A microphone", "Seeing Grandma's thumbs up and taking a breath", "The teacher yelling", "Drinking water"], "a": 1}, {"q": "What does \"stood tall\" tell us?", "o": ["She grew taller", "She felt braver", "She was on a box", "She was tired"], "a": 1}, {"q": "How do you think Ella felt at the end?", "o": ["Proud", "Scared", "Grumpy", "Lonely"], "a": 0}]}, {"title": "The Sandcastle Team", "passage": "Max and Zoe both wanted to build a sandcastle at the beach. Max wanted a tall tower. Zoe wanted a moat. They started to argue, and Zoe kicked some sand. Then Max had an idea. \"What if we build a tall tower AND a moat around it?\" Zoe smiled. Max piled up the sand while Zoe dug the moat. When the waves came, the water filled the moat and the tower stayed safe.", "qs": [{"q": "Why did Max and Zoe argue?", "o": ["They wanted different things", "They were hungry", "It was raining", "They lost a bucket"], "a": 0}, {"q": "Why do you think Zoe kicked sand?", "o": ["She was frustrated", "She was happy", "She was cold", "She was dancing"], "a": 0}, {"q": "How did they solve the problem?", "o": ["They went home", "They did both ideas together", "Max gave up", "A parent decided"], "a": 1}, {"q": "What lesson does the story teach?", "o": ["Never go to the beach", "Working together can be better than arguing", "Towers are best", "Moats are boring"], "a": 1}]}, {"title": "River Explorers", "passage": "Long ago, people travelled along the Brisbane River in canoes made from bark. Later, big ships brought goods from far away. Today, ferries carry people to work and school. Ruby's class went on a ferry ride and counted the bridges. They saw eleven! Their teacher said each bridge was built at a different time, so each one tells a little story about the city.", "qs": [{"q": "What were the earliest boats on the river made from?", "o": ["Metal", "Bark", "Plastic", "Glass"], "a": 1}, {"q": "How many bridges did the class count?", "o": ["Five", "Eight", "Eleven", "Twenty"], "a": 2}, {"q": "What does the teacher mean by \"each one tells a little story\"?", "o": ["Bridges can talk", "Each bridge shows something about the time it was built", "Bridges have books", "Stories are written on bridges"], "a": 1}, {"q": "Which sentence shows how river use has changed?", "o": ["Ferries carry people today", "The class counted bridges", "The teacher talked", "Boats float"], "a": 0}]}]);
window.HQ_CONTENT.outdoorHome.push(...[{"id": "o17", "title": "Touch footy skills", "mins": 40, "steps": ["Passing drill: 20 passes each side with a partner.", "Wrap-around: practise running around after you pass.", "Dummy pass: fake a pass, then run!", "Play a mini game of 2-v-1 in the backyard."]}]);

/* ---- v3: everything uses what's already at home (no baking / shopping), + daily Jobs ---- */
(function (C) {
  const drop = { creative: ['c3', 'c6', 'c12', 'c13', 'c16', 'c17', 'c18', 'c21', 'c22'], build: ['b2', 'b4', 'b8'], outdoorHome: ['o6', 'o11', 'o16'] };
  Object.keys(drop).forEach(k => { C[k] = C[k].filter(x => !drop[k].includes(x.id)); });
  C.heart.L = C.heart.L.filter(x => x.id !== 'hl6');
  C.kidTasks.ruby.interest = C.kidTasks.ruby.interest.filter(x => x.title !== 'Healthy snack inventor');
  const fix = (pool, id, patch) => { const t = C[pool].find(x => x.id === id); if (t) Object.assign(t, patch); };
  fix('creative', 'c2', { materials: ['Old socks', 'Paper for eyes', 'Tape', 'Pencils or markers'] });
  fix('creative', 'c9', { materials: ['Cardboard (cereal box)', 'Pencils or sticks', 'Tape', 'A torch', 'A sheet or white wall'] });
  fix('creative', 'c11', { materials: ['6–10 empty plastic bottles', 'A small ball', 'Pencils or markers'] });
  fix('outdoorHome', 'o7', { steps: ['Stand in the same spot at 9am, 12pm and 3pm.', 'Have someone mark the end of your shadow with a stick or stone each time.', 'Measure each shadow with big steps or a tape measure.', 'Why did it change? Write your idea.'] });
  fix('outdoorHome', 'o14', { steps: ['Use a towel, bucket or washing basket as targets: near = 10 points, far = 50 points.', 'Throw rolled-up socks from a line.', 'Add up your score after 10 throws.', 'Move the line back and try again.'] });

  // Daily jobs. Kids choose their extra job; shared jobs can only be claimed by one kid per day.
  C.chores = {
    must: {
      both: [{ id: 'bed', icon: '🛏️', label: 'Make your bed & tidy your bedroom' }],
      oscar: [{ id: 'dogam', icon: '🐶', label: 'Feed Perry (morning)' }, { id: 'dogpm', icon: '🌙', label: 'Feed Perry (night)', optional: true }]
    },
    menu: [
      { id: 'dishwasher', icon: '🍽️', label: 'Empty the dishwasher', shared: true },
      { id: 'settable', icon: '🍴', label: 'Set the table for dinner', shared: true },
      { id: 'wipetable', icon: '🧽', label: 'Clear & wipe the table after a meal', shared: true },
      { id: 'washing', icon: '👕', label: 'Fold & put away your clean clothes' },
      { id: 'socks', icon: '🧦', label: 'Match the socks from the washing' },
      { id: 'lounge', icon: '🛋️', label: '5-minute lounge room tidy-up' },
      { id: 'shoes', icon: '👟', label: 'Line up the shoes at the front door' },
      { id: 'plants', icon: '🪴', label: 'Water the plants' },
      { id: 'perrywater', icon: '💧', label: 'Fill Perry\'s water bowl', who: 'ruby' },
      { id: 'recycling', icon: '♻️', label: 'Take out the recycling', who: 'oscar' },
      { id: 'sink', icon: '🚰', label: 'Wipe the bathroom sink' }
    ]
  };
})(window.HQ_CONTENT);
window.HQ_CONTENT.version = 'v3-home-only';

/* ---- v4: built from Oscar's and Ruby's onboarding answers (7 Dec) ---- */
(function (C, D) {
  C.kidTasks.oscar.interest.push(...D.oscar_interest);
  C.kidTasks.oscar.outdoorHome = D.oscar_scav;
  C.kidTasks.ruby.interest.push(...D.ruby_interest);
  C.sciencePaper = { L: D.sci, U: D.sci };
  // Ruby asked to see where her elves moved: optional bonus each home day until Christmas Eve
  C.bonusDaily = { ruby: [{ key: 'elf', title: 'Elf watch 🧝', from: '2026-12-01', until: '2026-12-24', mins: 10, steps: ['Look around: where did your elves move to overnight? 👀', 'Draw or write where they are now.', 'Guess what mischief they were up to!', 'Rate their hiding spot out of 5 stars ⭐'] }] };
})(window.HQ_CONTENT, {"oscar_interest": [{"title": "Fossil detective 🦖", "mins": 30, "steps": ["Ask Ruby or a grown-up to hide 8 \"bones\" in the backyard (sticks, or paper bones you cut out).", "Dig around and find them all. Time yourself!", "Lay them out and build a skeleton on the grass or on paper.", "Name your new dinosaur and write 3 facts: what it ate, how big it was, when it lived."]}, {"title": "Deep-sea creature designer 🌊", "mins": 30, "steps": ["The ocean has zones: sunlight (top), twilight (middle) and midnight (deep and totally dark).", "Invent a creature that lives in the MIDNIGHT zone.", "Draw it and label 4 adaptations, e.g. glowing lure, huge eyes, no eyes, stretchy stomach.", "Give it a scientific-sounding name and present it to the family."], "materials": ["Paper", "Pencils"]}, {"title": "Backyard bug safari 🐞", "mins": 30, "steps": ["Spend 15 minutes looking under leaves, rocks and pots (gently put things back!).", "Make a tally chart of every bug you find.", "Draw 3 of them and count their legs. 6 legs = insect, 8 legs = spider family.", "Which bug was the most common? Make a bar graph."], "materials": ["Paper", "Pencils"]}, {"title": "Volcano cross-section 🌋", "mins": 30, "steps": ["Draw a giant volcano cut in half so you can see inside.", "Label: magma chamber, vent, crater, lava flow, ash cloud.", "Write 4 steps explaining what happens when it erupts.", "Bonus: build a cardboard model of your cross-section."], "materials": ["Paper", "Pencils", "Cardboard (optional)"]}, {"title": "Heart rate scientist ❤️", "mins": 30, "steps": ["Find your pulse on your wrist or neck (ask a grown-up to help).", "Count beats for 15 seconds and multiply by 4 = beats per minute. Write it down.", "Do 30 star jumps, then measure again. Then rest 2 minutes and measure again.", "Make a table and a bar graph. Why does your heart speed up?"]}, {"title": "Passport challenge 🌏", "mins": 30, "steps": ["Pick a country you'd love to visit.", "Make a passport page: draw its flag, write the capital, language and 3 cool facts.", "With a grown-up, find it on a map. Roughly how far is it from Brisbane?", "Stamp it with your own drawn passport stamp!"], "materials": ["Paper", "Pencils"]}, {"title": "Time capsule 2026 ⏳", "mins": 30, "steps": ["Write a letter to yourself to open in 2036.", "List your favourites right now: food, game, song, book, best friend, what you want to be.", "Draw your bedroom and your family (Perry too!).", "Seal it in an envelope or box and ask a grown-up to hide it somewhere safe."], "materials": ["Paper", "Pencils", "An envelope or box"]}, {"title": "Simple machines hunt ⚙️", "mins": 30, "steps": ["There are 6 simple machines: lever, wheel & axle, pulley, ramp, screw, wedge.", "Hunt the house and yard for examples (e.g. scissors = 2 levers, a door handle = wheel & axle).", "Make a table and sketch one example of each.", "Which machine did you find the most of?"], "materials": ["Paper", "Pencils"]}, {"title": "Fix-it inventor 💡", "mins": 30, "steps": ["Find a small problem at home (e.g. cords always tangled, shoes everywhere).", "Sketch 2 ideas to solve it and label the parts.", "Build a prototype of the best one from recycling and tape.", "Test it, then write: what worked, what would you change?"], "materials": ["Recycling", "Tape", "Paper"]}, {"title": "Maze master 🧩", "mins": 30, "steps": ["Draw a big maze on paper with ONE correct path and lots of dead ends.", "Hide a tiny drawing (treasure) at the end.", "Time Ruby or a grown-up solving it.", "Make a harder version 2 with traps and secret doors!"], "materials": ["Paper", "Pencils"]}, {"title": "Draw animals with shapes 🎨", "mins": 30, "steps": ["Pick 3 animals (a shark, a dinosaur, a bug?).", "Start each one with simple shapes: circles, ovals, triangles.", "Add details, shading and a background.", "Make a mini gallery on the wall with titles."], "materials": ["Paper", "Pencils"]}, {"title": "Paper tower engineer 🏗️", "mins": 30, "steps": ["Challenge: using only 10 sheets of paper and some tape, build a tower that holds a book on top.", "Plan first: rolled tubes? folded columns?", "Test it! Does it hold the book for 10 seconds?", "Improve it and test again. How high can you go and still hold the book?"], "materials": ["10 sheets of paper", "Tape", "A book"]}, {"title": "Sink or float lab 🧪", "mins": 30, "steps": ["Collect 10 small objects (spoon, cork, coin, Lego, leaf, apple…).", "Predict: sink or float? Write your guesses in a table.", "Test each one in the sink or a tub of water.", "How many predictions were right? What do floaters have in common?"], "materials": ["10 small objects", "Sink or tub of water", "Paper"]}, {"title": "Clue hunt for Ruby 🗺️", "mins": 30, "steps": ["Write 6 riddle clues that lead from one spot in the house to the next.", "Example: \"I keep things cold and have a light inside\" (fridge).", "Hide the clues in order, with a \"treasure\" at the end (a drawing or a note).", "Give Ruby clue 1 and watch her solve it!"], "materials": ["Paper", "Pencils"]}], "oscar_scav": [{"id": "os1", "title": "Indoor A–Z scavenger hunt", "mins": 40, "steps": ["Write A to Z down the side of a page.", "Find something in the house starting with each letter (A = apple, B = book…).", "You have 25 minutes! Which letters were hardest?", "Challenge a grown-up to beat your score."]}, {"id": "os2", "title": "Photo scavenger hunt 📸", "mins": 40, "steps": ["Use the iPad camera to find and photograph:", "Something older than you · a triangle · something rough · a number bigger than 100 · something that moves · a reflection · something tiny · a spiral · something living · your favourite thing.", "Make a collage of the photos, or show the family."]}, {"id": "os3", "title": "Backyard nature scavenger hunt", "mins": 40, "steps": ["Find: 3 different leaves, a feather, a bug (look, don't take!), something smooth, something sharp, a seed, something yellow, a Y-shaped stick.", "Tick each one off on paper.", "Lay your finds out as a pattern and take a photo.", "Put living things back where you found them."]}, {"id": "os4", "title": "Mystery bag scavenger hunt", "mins": 40, "steps": ["A grown-up writes 8 \"mystery descriptions\", e.g. \"something you use every morning\", \"something that makes noise\".", "Find an object that matches each one.", "Explain why your object fits.", "Swap: you write 8 for someone else!"]}], "ruby_interest": [{"title": "Weather reporter ☀️", "mins": 30, "steps": ["Look outside: is it sunny, cloudy, windy or rainy? How hot does it feel?", "Draw a weather chart for this week and fill in today with a symbol.", "Make a 1-minute TV weather report and present it to the family (record it on the iPad with a grown-up if you like!).", "Keep filling in your chart each day."], "materials": ["Paper", "Pencils"]}, {"title": "Under the sea layers 🐠", "mins": 30, "steps": ["Draw the ocean from top to bottom: sunny water at the top, dark and deep at the bottom.", "Add animals that live at each level (dolphins near the top, anglerfish deep down).", "Label each animal.", "Colour it in and write one fact about your favourite."], "materials": ["Paper", "Pencils"]}, {"title": "Dance choreographer 💃", "mins": 30, "steps": ["Pick a song you love.", "Make up a dance with 4 moves and give each move a name.", "Draw the moves like a comic so you remember them.", "Teach your dance to the family and perform it together!"]}, {"title": "Kitchen band 🥁", "mins": 30, "steps": ["With a grown-up, find things that make sounds: a pot and wooden spoon, a container of rice, two spoons.", "Make up a rhythm pattern: clap clap, tap-tap, clap.", "Play your rhythm on your instruments along to a song.", "Perform for the family. Can they copy your rhythm?"], "adult": true}, {"title": "Around the world passport 🌏", "mins": 30, "steps": ["Pick a country.", "Draw its flag and an animal that lives there.", "Find out how to say \"hello\" in that country's language.", "Write 3 facts and make a passport stamp for it!"], "materials": ["Paper", "Pencils"]}, {"title": "Animal trading cards 🐾", "mins": 30, "steps": ["Make 5 cards from paper.", "Each card: draw an animal and write its stats: size, speed, food, where it lives, special power.", "Rate each animal's \"cuteness\" and \"fierceness\" out of 10.", "Play a game: compare stats with someone. Highest number wins!"], "materials": ["Paper", "Pencils"]}, {"title": "Story mix-up 📖", "mins": 30, "steps": ["Write 6 characters, 6 places and 6 problems on little paper slips.", "Close your eyes and pick one of each.", "Write a story using all three. After each big moment, write how your character felt and what they did.", "Read it aloud in your big, clear storyteller voice!"], "materials": ["Paper", "Pencils"]}, {"title": "Perry in 3 styles 🐶", "mins": 30, "steps": ["Draw Perry three ways: as a cartoon, as realistic as you can, and made only of shapes.", "Which one looks most like him?", "Give each drawing a title and sign it like a real artist."], "materials": ["Paper", "Pencils"]}, {"title": "Wind detector 🌬️", "mins": 30, "steps": ["Cut 4 long paper strips and tape them to a stick, pencil or ruler.", "Take it outside. Which way do the strips blow?", "Rate the wind: 0 = still, 1 = gentle, 2 = strong, 3 = super windy.", "Check every day and add it to your weather chart!"], "materials": ["Paper", "Tape", "A stick or pencil"]}, {"title": "Window aquarium 🐟", "mins": 30, "steps": ["Draw and colour 6 sea creatures on paper.", "Cut them out.", "Tape them to a window to make an aquarium.", "Write a name tag for each creature!"], "materials": ["Paper", "Pencils", "Scissors", "Tape"]}], "sci": [{"id": "sl1", "title": "Ice melt race (science)", "mins": 30, "steps": ["Put 3 ice cubes on plates: one in the sun, one in the shade, one inside.", "Predict which melts first. Write your guess.", "Check every 5 minutes and write what you see.", "Which melted first? Why? (Heat from the sun!)"]}, {"id": "sl2", "title": "Magnet hunt (science)", "mins": 30, "steps": ["Borrow a fridge magnet.", "Test 10 things: does the magnet stick? (spoon, foil, paper, door, coin, keys…)", "Make a table: sticks / doesn't stick.", "What do the \"sticks\" things have in common? (Most are metal with iron in them!)"]}, {"id": "sl3", "title": "Shadow tracing (science)", "mins": 30, "steps": ["Stand a toy outside on paper in the morning. Trace its shadow.", "Trace it again at lunchtime and in the afternoon (same spot!).", "How did the shadow change?", "Why? Because the Sun seems to move across the sky as Earth spins."]}, {"id": "sl4", "title": "Sink or float (science)", "mins": 30, "steps": ["Collect 8 small objects.", "Predict: sink or float? Write it down.", "Test them in the sink.", "Count how many predictions you got right!"]}, {"id": "sl5", "title": "Evaporation test (science)", "mins": 30, "steps": ["Wet two cloths or socks the same amount.", "Hang one in the sun and one in the shade.", "Feel them every 15 minutes. Which dries first?", "Where did the water go? (It evaporated into the air!)"]}, {"id": "sl6", "title": "Living or not? (science)", "mins": 30, "steps": ["Walk around the yard and house.", "Make two lists: living things and non-living things (find 6 of each).", "Living things grow, need food and water, and make more of themselves.", "Draw your favourite living thing and label what it needs."]}]});
window.HQ_CONTENT.version = 'v4-kids-answers';

/* ---- v5: kids can do everything without a parent guiding them; more ball games + marble run ---- */
(function (C) {
  const drop = (pool, ids) => { C[pool] = C[pool].filter(x => !ids.includes(x.id)); };
  drop('creative', ['c1', 'c9', 'c10', 'c14', 'c20']);
  drop('outdoorHome', ['o8', 'o12']);
  drop('outdoorAny', ['oa1']);
  const fix = (arr, key, val, patch) => { const t = arr.find(x => x[key] === val); if (t) Object.assign(t, patch); };
  fix(C.outdoorHome, 'id', 'o1', { steps: ['Find: something smooth, something rough, a feather, 3 different leaves, something yellow, a seed, something that smells nice.', 'Tick each off on paper.', 'Arrange your finds into a pattern on the grass and take a photo on your iPad.'] });
  fix(C.outdoorHome, 'id', 'o2', { steps: ['Use chairs, cushions, pool noodles or buckets to build a course.', 'Time each other with the iPad stopwatch, or count out loud.', 'Do it 3 times each and try to beat your time.', 'Write your times down. Who improved the most?'] });
  fix(C.car, 'id', 'car13', { steps: ['Look for road signs that are: triangles, circles, rectangles, diamonds and octagons.', 'Tally each shape.', 'Guess what each shape usually means, e.g. warning or rule.'] });
  fix(C.interestTemplates, 'title', 'Become a {t} expert', { steps: ['Write down everything you already know about {t}.', 'Find 3 new facts in a book at home or on a poster or game.', 'Draw a picture for your favourite fact.', 'Tell the family your best fact at lunch.'] });
  fix(C.interestTemplates, 'title', 'Teach a grown-up about {t}', { title: 'Teach the family about {t}', steps: ['Pick one thing about {t} you can explain.', 'Plan your lesson: 3 key points and a drawing.', 'Teach it at dinner in 3 minutes. Ask everyone 2 quiz questions at the end!'] });
  const O = C.kidTasks.oscar, R = C.kidTasks.ruby;
  O.interest = O.interest.filter(x => !['Secret binary messages'].includes(x.title));
  fix(O.interest, 'title', 'Disaster-proof shelter', { steps: ['Pick a disaster: bushfire, flood, cyclone or earthquake.', 'Sketch a shelter design and label 3 features that keep people safe.', 'Build a model from recycling.', 'Test it outside: blow on it hard, shake the ground, or sprinkle water from a cup. What would you improve?'] });
  fix(O.interest, 'title', 'Algorithm challenge', { steps: ['Write step-by-step instructions (an algorithm) for making a paper aeroplane.', 'Ruby must follow EXACTLY what you wrote, nothing more!', 'Laugh at the bugs, then fix your algorithm.', 'Try again. How many steps did you need in the end?'] });
  fix(O.interest, 'title', 'Fossil detective 🦖', { steps: ['Draw and cut out 8 paper "bones" (or use 8 sticks).', 'Ask Ruby to hide them in the backyard while you count to 100 inside.', 'Find them all, then build a skeleton on the grass.', 'Name your new dinosaur and write 3 facts: what it ate, how big it was, when it lived.'] });
  fix(O.interest, 'title', 'Heart rate scientist ❤️', { steps: ['Find your pulse: put 2 fingers on the inside of your wrist, below your thumb.', 'Count beats for 15 seconds (use the iPad stopwatch) and multiply by 4. Write it down.', 'Do 30 star jumps, then measure again. Rest 2 minutes and measure again.', 'Make a table and a bar graph. Why does your heart speed up?'] });
  fix(O.interest, 'title', 'Passport challenge 🌏', { steps: ['Pick a country you\'d love to visit.', 'Make a passport page: draw its flag and write 3 things you know about it.', 'Is it hot or cold? What animals live there? Guess, then check a book or atlas if you have one.', 'Stamp it with your own drawn passport stamp!'] });
  fix(O.interest, 'title', 'Time capsule 2026 ⏳', { steps: ['Write a letter to yourself to open in 2036.', 'List your favourites right now: food, game, song, book, best friend, what you want to be.', 'Draw your bedroom and your family (Perry too!).', 'Fold it up, write "Open in 2036" on it and hide it somewhere safe in your room.'] });
  fix(O.interest, 'title', 'Maze master 🧩', { steps: ['Draw a big maze on paper with ONE correct path and lots of dead ends.', 'Hide a tiny drawing (treasure) at the end.', 'Time Ruby solving it with the iPad stopwatch.', 'Make a harder version 2 with traps and secret doors!'] });
  fix(O.readingTasks, 'id', 'or3', { steps: ['Choose an exciting page.', 'Read it aloud to Ruby or anyone at home with expression: pause at full stops, change your voice for speech.', 'Read it a second time even better!'] });
  fix(O.outdoorHome, 'id', 'os1', { steps: ['Write A to Z down the side of a page.', 'Find something in the house starting with each letter (A = apple, B = book…).', 'You have 25 minutes! Which letters were hardest?', 'Compare with your brother or sister. Who found more?'] });
  fix(O.outdoorHome, 'id', 'os4', { title: 'Mystery description hunt', steps: ['Each of you secretly writes 4 "mystery descriptions", e.g. "something you use every morning", "something that makes noise".', 'Swap lists.', 'Find an object that matches each one.', 'Show each other: did you guess right?'] });
  R.interest = R.interest.filter(x => !['River time detective', 'Mini movie maker', 'Family history interview', 'Kitchen band 🥁'].includes(x.title));
  fix(R.interest, 'title', 'Weather reporter ☀️', { steps: ['Look outside: is it sunny, cloudy, windy or rainy? How hot does it feel?', 'Draw a weather chart for this week and fill in today with a symbol.', 'Make a 1-minute TV weather report. Record it on your iPad camera if you like!', 'Keep filling in your chart each day.'] });
  fix(R.interest, 'title', 'Robot code game', { steps: ['Oscar is the robot. He can only do what your code says!', 'Write code with arrows: ⬆️ 1 step, ⬅️ turn left, ➡️ turn right.', 'Guide your robot across the room to a "treasure".', 'Debug: if the robot goes wrong, fix your code and try again.'] });
  R.interest.push({ title: 'Body percussion band 👏', mins: 30, steps: ['Make sounds with just your body: clap, stomp, click, pat your knees.', 'Make up a rhythm pattern, e.g. stomp-stomp-clap, pat-pat-click.', 'Play it along to your favourite song.', 'Teach it to Oscar and perform it together!'] });
  fix(R.readingTasks, 'id', 'rr1', { steps: ['Ask Oscar or anyone at home to stand on the other side of the room.', 'Read a page aloud. They give a thumbs up when they can hear EVERY word.', 'Keep your voice big for the speech parts too!'] });
  fix(R.readingTasks, 'id', 'rr2', { adult: false, steps: ['Pretend you\'re on the radio.', 'Record yourself reading a page with your iPad camera.', 'Listen back: loud enough? clear enough? exciting enough?', 'Record one more time and hear how you improved!'] });

  // New: ball games and marble run (equipment they already have)
  C.outdoorHome.push(
    { id: 'o20', title: 'Basketball shooting challenge 🏀', mins: 40, steps: ['Pick 5 shooting spots around the hoop.', 'Take 10 shots from each spot and tally how many go in.', 'Which spot is your best? Work out your total out of 50.', 'Play HORSE together: make a shot, then the other person must copy it or get a letter.'] },
    { id: 'o21', title: 'Around the world basketball 🏀', mins: 40, steps: ['Mark 6 spots in a half-circle around the hoop (use shoes or sticks).', 'Shoot from spot 1. Score = move to the next spot. Miss = stay.', 'Take turns. First to make it all the way around and back wins!', 'Best of 3 games.'] },
    { id: 'o22', title: 'Handball tournament ✋', mins: 40, steps: ['Mark a court: 2 squares side by side (use the driveway, pavers or shoes for corners).', 'Hit the ball with your open hand so it bounces once in the other square.', 'First to 11 points wins a game. Play best of 5.', 'Invent one fun bonus rule each game (e.g. left hand only).'] },
    { id: 'o23', title: 'Wall handball challenge ✋', mins: 40, steps: ['Find a safe wall (not windows!).', 'Take turns hitting the ball against the wall with your hand. It can bounce once.', 'Count your longest rally together.', 'Try to beat your record 5 times.'] },
    { id: 'o24', title: 'Catch champions 🎾', mins: 40, steps: ['Stand 3 big steps apart and throw a ball to each other.', 'Count catches in a row without dropping it.', 'Every 10 catches, take one step back.', 'Try one-handed, behind-the-back and high-ball catches!'] }
  );
  C.build.push(
    { id: 'b10', title: 'Marble run engineer 🔴', mins: 50, materials: ['Your marble run set'], steps: ['Build a marble run with at least 3 turns and 1 drop.', 'Time the marble from top to bottom with the iPad stopwatch.', 'Change one thing to make it SLOWER. Can you get it over 10 seconds?', 'Draw your best design so you can build it again.'] },
    { id: 'b11', title: 'Marble run race 🏁', mins: 50, materials: ['Your marble run set'], steps: ['Split the pieces in half: one pile each.', 'Each build a run in 15 minutes.', 'Race your marbles. Whose run is fastest? Whose is the longest?', 'Join both runs into one MEGA run!'] },
    { id: 'b12', title: 'Chain reaction 🧱', mins: 50, materials: ['Blocks, books, toy cars, your marble run'], steps: ['Build a chain reaction: one thing knocks over the next.', 'Use at least 5 steps, e.g. marble → block domino line → toy car → book.', 'Test and fix until it works start to finish.', 'Film it on your iPad!'] }
  );
  C.creative.push(
    { id: 'c30', title: 'Marble run designer 🔴', mins: 45, materials: ['Your marble run set', 'Paper', 'Pencils'], steps: ['Draw a plan for a marble run on paper first.', 'Build it exactly like your plan.', 'Does it work? Fix anything that goes wrong.', 'Give it a name and test it 5 times.'] },
    { id: 'c31', title: 'Comic book creator', mins: 45, materials: ['Paper', 'Pencils'], steps: ['Fold 2 sheets in half to make a 4-page comic.', 'Invent a hero and a villain.', 'Draw your story in boxes with speech bubbles.', 'Make a cover and swap comics with each other!'] },
    { id: 'c32', title: 'Imaginary island map', mins: 45, materials: ['Paper', 'Pencils'], steps: ['Draw an island shape that fills the page.', 'Add mountains, rivers, a volcano, a hidden treasure and a village.', 'Give every place a name and add a map key.', 'Write 3 clues so someone could find the treasure.'] }
  );
})(window.HQ_CONTENT);
window.HQ_CONTENT.version = 'v5-no-parent-needed';

/* ---- v6: Uno games + library reading ---- */
(function (C) {
  const uno1 = { id: 'u1', title: 'Uno tournament 🃏', mins: 30, materials: ['Uno cards'], steps: ['Play best of 5 games of Uno.', 'Keep a score sheet: write the winner of each game.', 'Remember to shout UNO when you have one card left!', 'Champion picks the first game tomorrow.'] };
  const uno2 = { id: 'u2', title: 'Uno maths challenge 🃏', mins: 30, materials: ['Uno cards', 'Paper', 'Pencil'], steps: ['Play Uno as normal.', 'When someone wins, everyone else adds up the numbers on the cards left in their hand (action cards = 10).', 'Write the totals down. Lowest total after 4 games wins!', 'Check each other\'s adding.'] };
  const uno3 = { id: 'u3', title: 'Uno rule-maker 🃏', mins: 30, materials: ['Uno cards', 'Paper'], steps: ['Each of you invents ONE new house rule (e.g. play a 7 = swap hands).', 'Write your rules down so they\'re fair.', 'Play 3 games with the new rules.', 'Vote: which rule was the best? Keep it for next time!'] };
  C.build.push(uno1, uno2, uno3);
  C.awayCreative.push(Object.assign({}, uno1, { id: 'u4' }));
  C.readingTasks.forEach(r => { r.steps = r.steps.map(x => x.replace(/your book/g, 'your library book').replace(/^Read for 15 minutes\.?/, 'Read your library book for 15 minutes.')); });
})(window.HQ_CONTENT);
window.HQ_CONTENT.version = 'v6-uno-library';

/* ---- v7: Elf watch for Oscar too ---- */
window.HQ_CONTENT.bonusDaily.oscar = window.HQ_CONTENT.bonusDaily.ruby.map(b => Object.assign({}, b));
window.HQ_CONTENT.version = 'v7-elf-both';

/* ---- v8: set daily together-jobs, weekly room jobs, daily dog walk ---- */
(function (C) {
  C.chores.must.both = [
    { id: 'bed', icon: '🛏️', label: 'Make your bed' },
    { id: 'dishwasher', icon: '🍽️', label: 'Empty the dishwasher', together: true },
    { id: 'couch', icon: '🛋️', label: 'Vacuum the couch & under the cushions', together: true }
  ];
  C.chores.weekly = [
    { id: 'tidyroom', icon: '🧺', label: 'Tidy your bedroom properly (floor, desk, put everything away)' },
    { id: 'vacroom', icon: '🧹', label: 'Vacuum your bedroom' }
  ];
  C.chores.weeklyDueDow = 5; // Friday
  C.chores.menu = C.chores.menu.filter(m => m.id !== 'dishwasher');
  C.walk = { title: 'Walk Perry together 🐕', steps: ['Tell a grown-up you\'re going for the walk.', 'Clip on Perry\'s lead together.', 'Walk once around the block. Take turns holding the lead.', 'Stay on the footpath and stop and look at every driveway and road.', 'Give Perry a drink of water when you get home.'] };
})(window.HQ_CONTENT);
window.HQ_CONTENT.version = 'v8-set-jobs';
