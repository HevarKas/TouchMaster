const LESSONS_DATA = [
  {
    id: 1, stage: 1, stageName: "Home Row",
    title: "F and J — Your Anchor Keys",
    subtitle: "Left & Right Index Fingers",
    description: "These are your two anchor keys. Your left index finger rests on F, your right index finger rests on J. Notice the small raised bumps — they help you find position without looking.",
    newKeys: ["f", "j"],
    fingerGuide: [
      { finger: "Left Index",  keys: ["F"], color: "#f59e0b", hand: "left"  },
      { finger: "Right Index", keys: ["J"], color: "#ef4444", hand: "right" }
    ],
    instructions: [
      "Place your LEFT index finger on the F key",
      "Place your RIGHT index finger on the J key",
      "Feel the raised bumps on F and J — they are your guides",
      "Keep your wrists lightly elevated above the desk",
      "Always return both fingers to F and J after each keystroke"
    ],
    exercises: [
      "f f f f f f f f f f",
      "j j j j j j j j j j",
      "f j f j f j f j f j",
      "j f j f j f j f j f",
      "ff jj ff jj ff jj",
      "fj jf fj jf fj jf",
      "fjfj jfjf fjfj jfjf"
    ]
  },

  {
    id: 2, stage: 1, stageName: "Home Row",
    title: "D and K — Middle Fingers",
    subtitle: "Left & Right Middle Fingers",
    description: "Extend your left middle finger one step left to D, and your right middle finger one step right to K. Keep your index fingers anchored on F and J.",
    newKeys: ["d", "k"],
    fingerGuide: [
      { finger: "Left Middle",  keys: ["D"], color: "#10b981", hand: "left"  },
      { finger: "Right Middle", keys: ["K"], color: "#ec4899", hand: "right" }
    ],
    instructions: [
      "LEFT middle finger presses D",
      "RIGHT middle finger presses K",
      "Keep index fingers resting on F and J while reaching",
      "Return all fingers to home position after every keystroke"
    ],
    exercises: [
      "d d d d d d d d d d",
      "k k k k k k k k k k",
      "d k d k d k d k d k",
      "dd kk dd kk dd kk",
      "df jk df jk df jk",
      "dk kd fj jf dk kd",
      "fdjk kjdf fdjk kjdf",
      "dkfj fjkd dkfj fjkd"
    ]
  },

  {
    id: 3, stage: 1, stageName: "Home Row",
    title: "S and L — Ring Fingers",
    subtitle: "Left & Right Ring Fingers",
    description: "Your ring fingers extend outward to cover S (left) and L (right). Three fingers on each hand are now active.",
    newKeys: ["s", "l"],
    fingerGuide: [
      { finger: "Left Ring",  keys: ["S"], color: "#3b82f6", hand: "left"  },
      { finger: "Right Ring", keys: ["L"], color: "#06b6d4", hand: "right" }
    ],
    instructions: [
      "LEFT ring finger presses S",
      "RIGHT ring finger presses L",
      "Keep all other fingers on their home keys",
      "Build a smooth rhythm: s-d-f then f-d-s"
    ],
    exercises: [
      "s s s s s s s s s s",
      "l l l l l l l l l l",
      "s l s l s l s l s l",
      "ss ll ss ll ss ll",
      "sdf jkl sdf jkl",
      "sl ls df kj sl ls",
      "sdfjkl lkjfds sdfjkl",
      "ssl kll sdf jkl ssl kll"
    ]
  },

  {
    id: 4, stage: 1, stageName: "Home Row",
    title: "A and ; — Pinky Fingers",
    subtitle: "Left & Right Pinky Fingers",
    description: "Complete the home row with your pinky fingers. Left pinky covers A, right pinky covers the semicolon (;). All eight home-row keys are now mapped!",
    newKeys: ["a", ";"],
    fingerGuide: [
      { finger: "Left Pinky",  keys: ["A"], color: "#8b5cf6", hand: "left"  },
      { finger: "Right Pinky", keys: [";"], color: "#6366f1", hand: "right" }
    ],
    instructions: [
      "LEFT pinky finger presses A",
      "RIGHT pinky finger presses ; (semicolon)",
      "Pinky fingers are naturally weaker — practice slowly",
      "Keep your hands flat and relaxed on the desk"
    ],
    exercises: [
      "a a a a a a a a a a",
      "; ; ; ; ; ; ; ; ; ;",
      "a ; a ; a ; a ; a ;",
      "aa ;; aa ;; aa ;;",
      "asdf jkl; asdf jkl;",
      "a; ;a asdf jkl;",
      "asdfjkl; ;lkjfdsa",
      "asdf jkl; asdf jkl; asdf jkl;"
    ]
  },

  {
    id: 5, stage: 1, stageName: "Home Row",
    title: "G and H — Index Stretch",
    subtitle: "Home Row Complete!",
    description: "Stretch your index fingers inward: left index reaches right to G, right index reaches left to H. You now know the complete home row — the foundation of touch typing!",
    newKeys: ["g", "h"],
    fingerGuide: [
      { finger: "Left Index",  keys: ["F", "G"], color: "#f59e0b", hand: "left"  },
      { finger: "Right Index", keys: ["J", "H"], color: "#ef4444", hand: "right" }
    ],
    instructions: [
      "LEFT index finger stretches right to press G",
      "RIGHT index finger stretches left to press H",
      "Return index fingers to F and J after pressing G or H",
      "You now know the full home row — great work!"
    ],
    exercises: [
      "f g f g f g f g f g",
      "j h j h j h j h j h",
      "gh hg gh hg gh hg",
      "asdfgh hjkl; asdfgh",
      "flash half ask has",
      "fall all shall hall",
      "sad gash dash lash",
      "ask has fall flash hall shall sad gash"
    ]
  },

  {
    id: 6, stage: 2, stageName: "Top Row",
    title: "R and U — Index Fingers Up",
    subtitle: "Reaching to the Top Row",
    description: "Now we climb to the top row! Left index finger stretches up-right from F to R. Right index finger stretches up-left from J to U.",
    newKeys: ["r", "u"],
    fingerGuide: [
      { finger: "Left Index",  keys: ["F", "G", "R"], color: "#f59e0b", hand: "left"  },
      { finger: "Right Index", keys: ["J", "H", "U"], color: "#ef4444", hand: "right" }
    ],
    instructions: [
      "LEFT index finger reaches up from F to R",
      "RIGHT index finger reaches up from J to U",
      "Always return to F and J after pressing a top-row key",
      "Keep your wrists stable as you reach upward"
    ],
    exercises: [
      "f r f r f r f r f r",
      "j u j u j u j u j u",
      "ru ur ru ur ru ur",
      "fur rush lush gush",
      "hurl slur surf slug",
      "rush gush lush flush",
      "harsh shrug lurk rusk",
      "fur rush surf gush hurl slur harsh"
    ]
  },

  {
    id: 7, stage: 2, stageName: "Top Row",
    title: "E and I — Middle Fingers Up",
    subtitle: "The Most Common Vowels",
    description: "Middle fingers reach up. Left middle goes from D up to E. Right middle goes from K up to I. E and I are two of the most used letters in English.",
    newKeys: ["e", "i"],
    fingerGuide: [
      { finger: "Left Middle",  keys: ["D", "E"], color: "#10b981", hand: "left"  },
      { finger: "Right Middle", keys: ["K", "I"], color: "#ec4899", hand: "right" }
    ],
    instructions: [
      "LEFT middle finger stretches up from D to E",
      "RIGHT middle finger stretches up from K to I",
      "E is the most common letter — practice it well"
    ],
    exercises: [
      "d e d e d e d e d e",
      "k i k i k i k i k i",
      "ei ie ei ie ei ie",
      "fire hire sire side",
      "ride hide guide field",
      "rise ride hire fire",
      "she he is fish dish",
      "fish dish rise ride hire fire side guide"
    ]
  },

  {
    id: 8, stage: 2, stageName: "Top Row",
    title: "W and O — Ring Fingers Up",
    subtitle: "Two More Vowels",
    description: "Ring fingers extend upward. Left ring finger reaches from S up to W. Right ring finger reaches from L up to O.",
    newKeys: ["w", "o"],
    fingerGuide: [
      { finger: "Left Ring",  keys: ["S", "W"], color: "#3b82f6", hand: "left"  },
      { finger: "Right Ring", keys: ["L", "O"], color: "#06b6d4", hand: "right" }
    ],
    instructions: [
      "LEFT ring finger reaches up from S to W",
      "RIGHT ring finger reaches up from L to O",
      "Maintain home row as your base at all times"
    ],
    exercises: [
      "s w s w s w s w s w",
      "l o l o l o l o l o",
      "wo ow wo ow wo ow",
      "work word wore world",
      "show slow glow flow",
      "word work wore show",
      "wish fish dish wore",
      "show slow word work flow glow shore wore"
    ]
  },

  {
    id: 9, stage: 2, stageName: "Top Row",
    title: "Q and P — Pinky Fingers Up",
    subtitle: "The Far Reaches",
    description: "The longest reach! Pinky fingers extend up to the far ends of the top row. Left pinky reaches Q, right pinky reaches P.",
    newKeys: ["q", "p"],
    fingerGuide: [
      { finger: "Left Pinky",  keys: ["A", "Q"], color: "#8b5cf6", hand: "left"  },
      { finger: "Right Pinky", keys: [";", "P"], color: "#6366f1", hand: "right" }
    ],
    instructions: [
      "LEFT pinky stretches up-left from A to Q",
      "RIGHT pinky stretches up from ; to P",
      "Q is rarely used — P is much more common",
      "Relax your pinky — these are long reaches"
    ],
    exercises: [
      "a q a q a q a q a q",
      "; p ; p ; p ; p ; p",
      "pq qp pq qp pq qp",
      "push pull poll pool",
      "help ship shop drip",
      "poll pool spool drip",
      "ship shop push pull",
      "ship shop push pull help poll pool spool"
    ]
  },

  {
    id: 10, stage: 2, stageName: "Top Row",
    title: "T and Y — Index Stretch Up",
    subtitle: "Top Row Complete!",
    description: "The final top-row keys! T is pressed by the left index stretching right, Y by the right index stretching left. The full top row is now yours!",
    newKeys: ["t", "y"],
    fingerGuide: [
      { finger: "Left Index",  keys: ["F", "G", "R", "T"], color: "#f59e0b", hand: "left"  },
      { finger: "Right Index", keys: ["J", "H", "U", "Y"], color: "#ef4444", hand: "right" }
    ],
    instructions: [
      "LEFT index stretches up-right from R to T",
      "RIGHT index stretches up-left from U to Y",
      "The entire top row is now complete!"
    ],
    exercises: [
      "f t f t f t f t f t",
      "j y j y j y j y j y",
      "ty yt ty yt ty yt",
      "they there their this",
      "the try type style",
      "today pretty little",
      "they the type style today",
      "the type style today they try pretty little"
    ]
  },

  {
    id: 11, stage: 3, stageName: "Bottom Row",
    title: "V and M — Index Fingers Down",
    subtitle: "Reaching to the Bottom Row",
    description: "Now we go below the home row. Left index stretches down-right from F to V. Right index stretches down-left from J to M.",
    newKeys: ["v", "m"],
    fingerGuide: [
      { finger: "Left Index",  keys: ["F", "G", "R", "T", "V"], color: "#f59e0b", hand: "left"  },
      { finger: "Right Index", keys: ["J", "H", "U", "Y", "M"], color: "#ef4444", hand: "right" }
    ],
    instructions: [
      "LEFT index finger stretches down from F to V",
      "RIGHT index finger stretches down from J to M",
      "Keep other fingers at home while reaching down"
    ],
    exercises: [
      "f v f v f v f v f v",
      "j m j m j m j m j m",
      "vm mv vm mv vm mv",
      "move give live",
      "very every have",
      "move very every live",
      "give move very live",
      "move give live very every have"
    ]
  },

  {
    id: 12, stage: 3, stageName: "Bottom Row",
    title: "C and , — Middle Fingers Down",
    subtitle: "Comma and C",
    description: "Middle fingers reach below. Left middle goes from D down to C. Right middle goes from K down to the comma (,).",
    newKeys: ["c", ","],
    fingerGuide: [
      { finger: "Left Middle",  keys: ["D", "E", "C"], color: "#10b981", hand: "left"  },
      { finger: "Right Middle", keys: ["K", "I", ","], color: "#ec4899", hand: "right" }
    ],
    instructions: [
      "LEFT middle finger reaches down from D to C",
      "RIGHT middle finger reaches down from K to comma (,)",
      "Comma is very common — practice it in context"
    ],
    exercises: [
      "d c d c d c d c d c",
      "k , k , k , k , k ,",
      "come, code, cake,",
      "race, pace, face,",
      "music, comic, magic,",
      "cool, calm, clear,",
      "come, race, music, cool, comic,",
      "the cat, dog, fish, cake, move, come,"
    ]
  },

  {
    id: 13, stage: 3, stageName: "Bottom Row",
    title: "X and . — Ring Fingers Down",
    subtitle: "Period and X",
    description: "Ring fingers reach downward. Left ring stretches from S down to X. Right ring stretches from L down to the period (.). Every sentence ends with a period — practice it well.",
    newKeys: ["x", "."],
    fingerGuide: [
      { finger: "Left Ring",  keys: ["S", "W", "X"], color: "#3b82f6", hand: "left"  },
      { finger: "Right Ring", keys: ["L", "O", "."], color: "#06b6d4", hand: "right" }
    ],
    instructions: [
      "LEFT ring finger reaches down from S to X",
      "RIGHT ring finger reaches down from L to period (.)",
      "Period ends sentences — use your right ring finger"
    ],
    exercises: [
      "s x s x s x s x s x",
      "l . l . l . l . l .",
      "fox mix fix six tax",
      "extra expect export",
      "the dog. the cat. the fish.",
      "he came. she left. they moved.",
      "mix fix fox six extra.",
      "the fox. fix it. mix well. extra work. export files."
    ]
  },

  {
    id: 14, stage: 3, stageName: "Bottom Row",
    title: "Z and / — Pinky Fingers Down",
    subtitle: "Rare but Important",
    description: "Pinky fingers reach to the lowest corners. Left pinky stretches down from A to Z. Right pinky reaches down from ; to slash (/).",
    newKeys: ["z", "/"],
    fingerGuide: [
      { finger: "Left Pinky",  keys: ["A", "Q", "Z"], color: "#8b5cf6", hand: "left"  },
      { finger: "Right Pinky", keys: [";", "P", "/"], color: "#6366f1", hand: "right" }
    ],
    instructions: [
      "LEFT pinky stretches down-left from A to Z",
      "RIGHT pinky stretches down from ; to /",
      "Z is rare in English — focus on getting it right"
    ],
    exercises: [
      "a z a z a z a z a z",
      "; / ; / ; / ; / ; /",
      "zero zoom zero zoom",
      "fizz jazz fuzz daze",
      "zip zap zoom size gaze",
      "quiz daze gaze faze",
      "fizz jazz zero quiz zoom size",
      "zero zoom zip zap jazz fizz quiz daze gaze"
    ]
  },

  {
    id: 15, stage: 3, stageName: "Bottom Row",
    title: "B and N — Index Stretch Down",
    subtitle: "All 26 Letters Complete!",
    description: "The final two letters! B is pressed by the left index stretching down-right, N by the right index stretching down-left. You now have all 26 letters of the alphabet!",
    newKeys: ["b", "n"],
    fingerGuide: [
      { finger: "Left Index",  keys: ["F", "G", "R", "T", "V", "B"], color: "#f59e0b", hand: "left"  },
      { finger: "Right Index", keys: ["J", "H", "U", "Y", "M", "N"], color: "#ef4444", hand: "right" }
    ],
    instructions: [
      "LEFT index stretches down from V to B",
      "RIGHT index stretches down from M to N",
      "N is one of the most common letters — practice it well",
      "Congratulations — you now know the full keyboard!"
    ],
    exercises: [
      "f b f b f b f b f b",
      "j n j n j n j n j n",
      "bn nb bn nb bn nb",
      "born bone bind band",
      "when then been seen",
      "number between begin",
      "born bind band bone when then been",
      "when born between begin number then been seen band"
    ]
  },

  {
    id: 16, stage: 4, stageName: "Words",
    title: "Common Short Words",
    subtitle: "3–4 Letter Words",
    description: "Now that you know every key, practice common short English words. Focus entirely on accuracy — speed will come naturally with time.",
    newKeys: [],
    fingerGuide: [],
    instructions: [
      "Type each word carefully and deliberately",
      "Focus on accuracy, not speed",
      "Use proper finger placement for every letter",
      "Press Space with your thumb between words"
    ],
    exercises: [
      "the and for are but not",
      "you all can her was one",
      "our out day get has him",
      "his how man new now old",
      "see two way who did its",
      "let put say she too use",
      "the and for you all can her was one",
      "the cat sat the dog ran the fish swam"
    ]
  },

  {
    id: 17, stage: 4, stageName: "Words",
    title: "Common Medium Words",
    subtitle: "5–7 Letter Words",
    description: "Practice longer everyday words. Smooth finger transitions between letters are the key to building speed.",
    newKeys: [],
    fingerGuide: [],
    instructions: [
      "Longer words need smooth finger transitions",
      "Build a steady rhythm as you type",
      "Do not pause between letters of the same word"
    ],
    exercises: [
      "about after again along among",
      "before being below comes could",
      "every found great group house",
      "large light might never other",
      "place right small still their",
      "think those three under where",
      "about after every great house place right",
      "before being could found never other still think"
    ]
  },

  {
    id: 18, stage: 4, stageName: "Words",
    title: "Mixed Word Practice",
    subtitle: "Varied Word Lengths",
    description: "A natural mix of short and long words to help you build real typing rhythm.",
    newKeys: [],
    fingerGuide: [],
    instructions: [
      "Flow smoothly between short and long words",
      "Maintain a consistent typing rhythm throughout",
      "Accuracy first — speed will follow"
    ],
    exercises: [
      "the quick brown fox",
      "a bright new day begins",
      "simple words build skill",
      "practice makes perfect typing",
      "every keystroke builds muscle memory",
      "keep your eyes on the screen not the keyboard",
      "the quick brown fox jumps over",
      "practice every day to improve your typing speed and accuracy"
    ]
  },

  {
    id: 19, stage: 5, stageName: "Sentences",
    title: "Simple Sentences",
    subtitle: "Your First Sentences",
    description: "Type complete sentences. Pay attention to spaces after periods and the flow from word to word.",
    newKeys: [],
    fingerGuide: [],
    instructions: [
      "Sentences end with a period — right ring finger",
      "Keep a smooth flow from word to word",
      "Do not look at the keyboard",
      "Focus on rhythm and accuracy"
    ],
    exercises: [
      "the cat sat on the mat.",
      "the fish swims in the water.",
      "she has a big red dog.",
      "they went to the store.",
      "he can run very fast.",
      "the sun rises in the east.",
      "the cat sat on the mat. the fish swims in the water.",
      "she has a big red dog. they went to the store. he can run very fast."
    ]
  },

  {
    id: 20, stage: 5, stageName: "Sentences",
    title: "Medium Sentences",
    subtitle: "Building Fluency",
    description: "Longer sentences to build typing fluency and a natural pace. Try to read slightly ahead as you type.",
    newKeys: [],
    fingerGuide: [],
    instructions: [
      "Read ahead in the text as you type",
      "Maintain a consistent typing rhythm",
      "Keep your fingers on the home row",
      "Do not stop to correct — keep moving forward"
    ],
    exercises: [
      "practice makes perfect when you work hard every day.",
      "the best way to learn typing is to type every day.",
      "good typing skills will help you in school and work.",
      "keep your fingers on the home row at all times.",
      "the quick brown fox jumps over the lazy dog.",
      "she sells seashells by the seashore every morning.",
      "practice makes perfect when you work hard every day.",
      "the best way to learn typing is to practice every single day."
    ]
  },

  {
    id: 21, stage: 5, stageName: "Sentences",
    title: "Complex Sentences",
    subtitle: "Advanced Fluency",
    description: "More complex sentences with commas and varied structure. This mirrors real-world typing.",
    newKeys: [],
    fingerGuide: [],
    instructions: [
      "Commas and periods are important — practice them",
      "Try to reach 30 WPM with high accuracy",
      "Your fingers should flow naturally between keys"
    ],
    exercises: [
      "although it was raining, they went for a walk in the park.",
      "she worked hard every day, and her skills improved greatly.",
      "typing is a skill that takes time, practice, and patience.",
      "the more you practice, the better you will become at typing.",
      "with proper finger placement, you can type fast and accurately.",
      "good posture and relaxed hands will help you type better.",
      "although it was raining, they went for a walk. she worked hard every day.",
      "typing is a skill that takes time, practice, and patience to master well."
    ]
  },

  {
    id: 22, stage: 6, stageName: "Paragraphs",
    title: "Short Paragraphs",
    subtitle: "Extended Practice",
    description: "Type short paragraphs to build endurance and fluency. Aim for smooth, uninterrupted typing.",
    newKeys: [],
    fingerGuide: [],
    instructions: [
      "Type at a comfortable, consistent pace",
      "Accuracy is more important than speed",
      "Keep your eyes on the text, not the keyboard"
    ],
    exercises: [
      "learning to type is one of the most useful skills you can develop. with practice, you will be able to type without looking at the keyboard. this is called touch typing.",
      "the home row keys are the foundation of touch typing. your fingers rest on these keys and return to them after every keystroke. this keeps your hands in the right position.",
      "good typing habits take time to develop. you must practice every day to build muscle memory. over time, your fingers will know where each key is without thinking about it."
    ]
  },

  {
    id: 23, stage: 6, stageName: "Paragraphs",
    title: "Medium Paragraphs",
    subtitle: "Building Endurance",
    description: "Longer paragraphs to challenge your typing endurance. Maintain your pace through the whole text.",
    newKeys: [],
    fingerGuide: [],
    instructions: [
      "Maintain proper posture throughout",
      "Take a short break if your fingers feel tired",
      "Try to keep a consistent speed"
    ],
    exercises: [
      "touch typing is the ability to type using all ten fingers without looking at the keyboard. it is an essential skill for anyone who works with computers. by learning proper finger placement and practicing regularly, you can significantly increase your typing speed and accuracy.",
      "the keyboard layout used today is called qwerty, named after the first six letters on the top row. this layout was designed in the 1870s for typewriters. despite being old, it remains the most widely used keyboard layout in the english-speaking world.",
      "when you first start learning to type, it may feel slow and awkward. this is completely normal. your fingers need time to build muscle memory. with consistent practice, the movements will become automatic and you will type faster without even thinking about it."
    ]
  },

  {
    id: 24, stage: 6, stageName: "Paragraphs",
    title: "Full Paragraphs",
    subtitle: "Master Typist",
    description: "The final lesson. Long paragraphs representing real-world typing. Aim for 40+ WPM with 95%+ accuracy!",
    newKeys: [],
    fingerGuide: [],
    instructions: [
      "This is the final lesson — show everything you have learned",
      "Aim for consistent speed and high accuracy",
      "Focus on smooth, fluid, confident typing"
    ],
    exercises: [
      "becoming a skilled typist requires dedication and consistent practice. when you first begin, focus entirely on accuracy rather than speed. speed will naturally develop as your fingers learn the positions of each key. many experts suggest practicing for at least fifteen minutes every day to build strong typing habits.",
      "the benefits of touch typing extend far beyond simple data entry. when you can type without looking at the keyboard, you can focus your attention on the content you are creating rather than the mechanics of typing. this leads to better writing, faster work, and less mental fatigue during long typing sessions.",
      "every great typist started exactly where you are now, learning the basics of finger placement and practicing simple exercises. the journey from beginner to skilled typist takes time, but each practice session brings you closer to your goal. keep your fingers on the home row, maintain good posture, and type every single day."
    ]
  }

];

const FINGER_COLORS = {
  "left-pinky":   "#8b5cf6",
  "left-ring":    "#3b82f6",
  "left-middle":  "#10b981",
  "left-index":   "#f59e0b",
  "right-index":  "#ef4444",
  "right-middle": "#ec4899",
  "right-ring":   "#06b6d4",
  "right-pinky":  "#6366f1",
  "thumb":        "#94a3b8"
};

const KEYBOARD_LAYOUT = [
  [
    { key: "`",         display: "`~",    finger: "left-pinky"  },
    { key: "1",         display: "1",     finger: "left-pinky"  },
    { key: "2",         display: "2",     finger: "left-ring"   },
    { key: "3",         display: "3",     finger: "left-middle" },
    { key: "4",         display: "4",     finger: "left-index"  },
    { key: "5",         display: "5",     finger: "left-index"  },
    { key: "6",         display: "6",     finger: "right-index" },
    { key: "7",         display: "7",     finger: "right-index" },
    { key: "8",         display: "8",     finger: "right-middle"},
    { key: "9",         display: "9",     finger: "right-ring"  },
    { key: "0",         display: "0",     finger: "right-pinky" },
    { key: "-",         display: "-",     finger: "right-pinky" },
    { key: "=",         display: "=",     finger: "right-pinky" },
    { key: "Backspace", display: "⌫",     finger: "right-pinky", wide: "bksp" }
  ],
  [
    { key: "Tab",       display: "Tab",   finger: "left-pinky",  wide: "tab"   },
    { key: "q",         display: "Q",     finger: "left-pinky"  },
    { key: "w",         display: "W",     finger: "left-ring"   },
    { key: "e",         display: "E",     finger: "left-middle" },
    { key: "r",         display: "R",     finger: "left-index"  },
    { key: "t",         display: "T",     finger: "left-index"  },
    { key: "y",         display: "Y",     finger: "right-index" },
    { key: "u",         display: "U",     finger: "right-index" },
    { key: "i",         display: "I",     finger: "right-middle"},
    { key: "o",         display: "O",     finger: "right-ring"  },
    { key: "p",         display: "P",     finger: "right-pinky" },
    { key: "[",         display: "[",     finger: "right-pinky" },
    { key: "]",         display: "]",     finger: "right-pinky" },
    { key: "\\",        display: "\\",    finger: "right-pinky", wide: "bksl"  }
  ],
  [
    { key: "CapsLock",  display: "Caps",  finger: "left-pinky",  wide: "caps"  },
    { key: "a",         display: "A",     finger: "left-pinky"  },
    { key: "s",         display: "S",     finger: "left-ring"   },
    { key: "d",         display: "D",     finger: "left-middle" },
    { key: "f",         display: "F",     finger: "left-index",  home: true    },
    { key: "g",         display: "G",     finger: "left-index"  },
    { key: "h",         display: "H",     finger: "right-index" },
    { key: "j",         display: "J",     finger: "right-index", home: true    },
    { key: "k",         display: "K",     finger: "right-middle"},
    { key: "l",         display: "L",     finger: "right-ring"  },
    { key: ";",         display: ";",     finger: "right-pinky" },
    { key: "'",         display: "'",     finger: "right-pinky" },
    { key: "Enter",     display: "Enter", finger: "right-pinky", wide: "enter" }
  ],
  [
    { key: "ShiftLeft", display: "Shift", finger: "left-pinky",  wide: "shiftl"},
    { key: "z",         display: "Z",     finger: "left-pinky"  },
    { key: "x",         display: "X",     finger: "left-ring"   },
    { key: "c",         display: "C",     finger: "left-middle" },
    { key: "v",         display: "V",     finger: "left-index"  },
    { key: "b",         display: "B",     finger: "left-index"  },
    { key: "n",         display: "N",     finger: "right-index" },
    { key: "m",         display: "M",     finger: "right-index" },
    { key: ",",         display: ",",     finger: "right-middle"},
    { key: ".",         display: ".",     finger: "right-ring"  },
    { key: "/",         display: "/",     finger: "right-pinky" },
    { key: "ShiftRight",display: "Shift", finger: "right-pinky", wide: "shiftr"}
  ],
  [
    { key: " ",         display: "Space", finger: "thumb",       wide: "space" }
  ]
];

const ACHIEVEMENTS = [
  {
    id: "beginner",
    title: "Beginner",
    description: "Complete your first lesson",
    icon: "🌱",
    condition: (data) => data.completedLessons.length >= 1
  },
  {
    id: "homerow_master",
    title: "Home Row Master",
    description: "Complete all Home Row lessons",
    icon: "🏠",
    condition: (data) => [1,2,3,4,5].every(id => data.completedLessons.includes(id))
  },
  {
    id: "keyboard_explorer",
    title: "Keyboard Explorer",
    description: "Unlock the Top Row lessons",
    icon: "🗺️",
    condition: (data) => data.completedLessons.includes(5)
  },
  {
    id: "fast_learner",
    title: "Fast Learner",
    description: "Reach 30 WPM in any lesson",
    icon: "⚡",
    condition: (data) => (data.bestWpm || 0) >= 30
  },
  {
    id: "accuracy_expert",
    title: "Accuracy Expert",
    description: "Achieve 98% accuracy in any lesson",
    icon: "🎯",
    condition: (data) => (data.bestAccuracy || 0) >= 98
  },
  {
    id: "touch_typist",
    title: "Touch Typist",
    description: "Complete all 24 lessons",
    icon: "🏆",
    condition: (data) => data.completedLessons.length >= 24
  }
];
