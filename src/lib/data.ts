export type Lesson = {
  id: string;
  title: string;
  category: string;
  content: string;
  malayalamContent?: string;
  imageUrl?: string;
};

export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
};

export type Quiz = {
  id: string;
  lessonId: string;
  title: string;
  questions: QuizQuestion[];
};

export const lessons: Lesson[] = [
  {
    id: 'l1',
    category: 'The Basics',
    title: 'Greetings',
    content: 'Learn common greetings in Malayalam.',
    malayalamContent: 'നമസ്കാരം (namaskāram) - Hello\nസുഖമാണോ? (sukhamāṇēā?) - How are you?\nഎന്തൊക്കെയുണ്ട് വിശേഷം? (entokkeyuṇṭ viśēṣaṁ?) - What\'s up?',
    imageUrl: 'kerala-backwaters',
  },
  {
    id: 'l2',
    category: 'The Basics',
    title: 'Introductions',
    content: 'Introduce yourself and others.',
    malayalamContent: 'എന്റെ പേര്... (enṟe pērŭ...) - My name is...\nനിങ്ങളുടെ പേരെന്താണ്? (niṅṅaḷuṭe pērentāṇ?) - What is your name?',
  },
  {
    id: 'l3',
    category: 'Alphabet',
    title: 'Vowels (സ്വരങ്ങൾ)',
    content: 'Learn the 15 vowels of the Malayalam alphabet.',
    malayalamContent: 'അ, ആ, ഇ, ഈ, ഉ, ഊ, ഋ, ൠ, ഌ, ൡ, എ, ഏ, ഐ, ഒ, ഓ, ഔ, അം, അഃ',
    imageUrl: 'malayalam-script',
  },
  {
    id: 'l4',
    category: 'Alphabet',
    title: 'Consonants (വ്യഞ്ജനങ്ങൾ)',
    content: 'An introduction to the consonants.',
    malayalamContent: 'ക, ഖ, ഗ, ഘ, ങ, ച, ഛ, ജ, ത്സ, ഞ...',
  },
  {
    id: 'l5',
    category: 'Culture',
    title: 'Kathakali',
    content: 'Kathakali is a major form of classical Indian dance. It is a "story play" genre of art, but one distinguished by the elaborately colorful make-up, costumes and face masks that the traditionally male actor-dancers wear.',
    imageUrl: 'kathakali-dancer',
  },
];

export const quizzes: Quiz[] = [
  {
    id: 'q1',
    lessonId: 'l1',
    title: 'Greetings Quiz',
    questions: [
      {
        id: 'q1q1',
        question: 'How do you say "Hello" in Malayalam?',
        options: ['സുഖമാണോ? (sukhamāṇēā?)', 'നമസ്കാരം (namaskāram)', 'വിട (viṭa)'],
        correctAnswer: 'നമസ്കാരം (namaskāram)',
      },
      {
        id: 'q1q2',
        question: 'What does "സുഖമാണോ? (sukhamāṇēā?)" mean?',
        options: ['What is your name?', 'Goodbye', 'How are you?'],
        correctAnswer: 'How are you?',
      },
    ],
  },
  {
    id: 'q2',
    lessonId: 'l3',
    title: 'Vowels Quiz',
    questions: [
      {
        id: 'q2q1',
        question: 'Which of these is the first vowel in the Malayalam alphabet?',
        options: ['ആ', 'അ', 'ഇ'],
        correctAnswer: 'അ',
      },
    ],
  },
];

export const userProgress = {
  name: 'Alex',
  email: 'alex@example.com',
  dailyStreak: 5,
  lessonsCompleted: 2,
  totalLessons: lessons.length,
};
