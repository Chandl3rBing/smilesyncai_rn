// src/data/quizQuestions.ts

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface QuizQuestion {
  id: string;
  topic: string;
  difficulty: Difficulty;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // Easy
  {
    id: 'q1',
    topic: 'Anatomy',
    difficulty: 'Easy',
    question: 'How many primary (deciduous) teeth does a typical human child have?',
    options: ['20', '24', '28', '32'],
    correctAnswerIndex: 0,
    explanation: 'A child typically has 20 primary teeth, which are eventually replaced by 32 permanent teeth.',
  },
  {
    id: 'q2',
    topic: 'Anatomy',
    difficulty: 'Easy',
    question: 'Which of the following is the hardest substance in the human body?',
    options: ['Bone', 'Dentin', 'Enamel', 'Cementum'],
    correctAnswerIndex: 2,
    explanation: 'Tooth enamel is the hardest and most highly mineralized substance in the human body.',
  },
  // Medium
  {
    id: 'q3',
    topic: 'Pathology',
    difficulty: 'Medium',
    question: 'The bacteria most commonly associated with the initiation of dental caries is:',
    options: ['Staphylococcus aureus', 'Streptococcus mutans', 'Escherichia coli', 'Porphyromonas gingivalis'],
    correctAnswerIndex: 1,
    explanation: 'Streptococcus mutans is a major contributor to tooth decay (dental caries).',
  },
  {
    id: 'q4',
    topic: 'Periodontics',
    difficulty: 'Medium',
    question: 'Which structure attaches the tooth to the alveolar bone?',
    options: ['Gingiva', 'Periodontal ligament', 'Cementum', 'Alveolar mucosa'],
    correctAnswerIndex: 1,
    explanation: 'The periodontal ligament (PDL) connects the cementum of the tooth to the alveolar bone.',
  },
  // Hard
  {
    id: 'q5',
    topic: 'Pharmacology',
    difficulty: 'Hard',
    question: 'A patient with a history of anaphylaxis to penicillin requires antibiotic prophylaxis. Which is the drug of choice?',
    options: ['Amoxicillin', 'Cephalexin', 'Clindamycin', 'Azithromycin'],
    correctAnswerIndex: 2,
    explanation: 'For patients with a history of anaphylaxis (Type I hypersensitivity) to penicillins, Clindamycin (or sometimes a macrolide) is typically used, as cephalosporins carry a cross-reactivity risk.',
  },
  {
    id: 'q6',
    topic: 'Endodontics',
    difficulty: 'Hard',
    question: 'Which of the following describes a tooth with irreversible pulpitis?',
    options: [
      'Lingering pain to cold stimulus',
      'Pain that stops immediately when cold is removed',
      'No response to thermal testing',
      'Radiographic evidence of apical radiolucency only'
    ],
    correctAnswerIndex: 0,
    explanation: 'Lingering, spontaneous, or referred pain often indicates irreversible pulpitis.',
  }
];
