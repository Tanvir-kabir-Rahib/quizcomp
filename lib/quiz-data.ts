export interface QuizQuestion {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    correctAnswer: 2,
    explanation: "Paris is the capital and largest city of France, located in the north-central part of the country.",
  },
  {
    id: 2,
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctAnswer: 1,
    explanation:
      "Mars is often called the Red Planet because of its reddish appearance due to iron oxide on its surface.",
  },
  {
    id: 3,
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    correctAnswer: 3,
    explanation: "The Pacific Ocean is the largest ocean, covering an area of about 165.2 million square kilometers.",
  },
  {
    id: 4,
    question: "In what year did the Titanic sink?",
    options: ["1912", "1915", "1918", "1920"],
    correctAnswer: 0,
    explanation: "The RMS Titanic sank on April 15, 1912, after hitting an iceberg during its maiden voyage.",
  },
  {
    id: 5,
    question: 'Who wrote "Romeo and Juliet"?',
    options: ["Jane Austen", "William Shakespeare", "Mark Twain", "Charles Dickens"],
    correctAnswer: 1,
    explanation:
      'William Shakespeare wrote "Romeo and Juliet," one of the most famous tragedies in English literature.',
  },
  {
    id: 6,
    question: "What is the smallest prime number?",
    options: ["0", "1", "2", "3"],
    correctAnswer: 2,
    explanation: "The number 2 is the smallest prime number as it is only divisible by 1 and itself.",
  },
  {
    id: 7,
    question: 'Which element has the chemical symbol "Au"?',
    options: ["Silver", "Aluminum", "Gold", "Argon"],
    correctAnswer: 2,
    explanation: 'Gold has the chemical symbol "Au" and is a highly valued precious metal.',
  },
  {
    id: 8,
    question: "How many continents are there?",
    options: ["5", "6", "7", "8"],
    correctAnswer: 2,
    explanation:
      "There are typically 7 continents: Africa, Antarctica, Asia, Europe, North America, Oceania, and South America.",
  },
  {
    id: 9,
    question: "What is the most spoken language in the world by native speakers?",
    options: ["English", "Spanish", "Mandarin Chinese", "Hindi"],
    correctAnswer: 2,
    explanation: "Mandarin Chinese is the most spoken language by native speakers with over 900 million speakers.",
  },
  {
    id: 10,
    question: "In what year did the Berlin Wall fall?",
    options: ["1987", "1988", "1989", "1990"],
    correctAnswer: 2,
    explanation: "The Berlin Wall fell on November 9, 1989, marking a significant event in world history.",
  },
]
