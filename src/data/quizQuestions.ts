// src/data/quizQuestions.ts

export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type StudyYear = 'BDS Year 1' | 'BDS Year 2' | 'BDS Year 3' | 'BDS Year 4' | 'MDS';

export interface QuizQuestion {
  id: string;
  topic: string;
  year: StudyYear;
  difficulty: Difficulty;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // Year 1
  {
    id: 'q1', topic: 'Anatomy', year: 'BDS Year 1', difficulty: 'Easy',
    question: 'Which of the following is the hardest substance in the human body?',
    options: ['Bone', 'Dentin', 'Enamel', 'Cementum'],
    correctAnswerIndex: 2,
    explanation: 'Tooth enamel is the hardest and most highly mineralized substance in the human body.',
  },
  {
    id: 'q2', topic: 'Dental Anatomy', year: 'BDS Year 1', difficulty: 'Medium',
    question: 'At what age does the first permanent molar typically erupt?',
    options: ['4-5 years', '6-7 years', '9-10 years', '11-12 years'],
    correctAnswerIndex: 1,
    explanation: 'The first permanent molars erupt behind the primary molars around age 6 to 7.',
  },
  
  // Year 2
  {
    id: 'q3', topic: 'Pharmacology', year: 'BDS Year 2', difficulty: 'Hard',
    question: 'A patient with a history of anaphylaxis to penicillin requires antibiotic prophylaxis. Which is the drug of choice?',
    options: ['Amoxicillin', 'Cephalexin', 'Clindamycin', 'Azithromycin'],
    correctAnswerIndex: 2,
    explanation: 'For Type I hypersensitivity to penicillins, Clindamycin is typically used, as cephalosporins carry a cross-reactivity risk.',
  },
  {
    id: 'q4', topic: 'Pathology', year: 'BDS Year 2', difficulty: 'Medium',
    question: 'The most common benign epithelial tumor of the oral cavity is:',
    options: ['Fibroma', 'Squamous papilloma', 'Lipoma', 'Hemangioma'],
    correctAnswerIndex: 1,
    explanation: 'Squamous papilloma is the most common benign epithelial neoplasm of the oral cavity, often associated with HPV.',
  },
  {
    id: 'q5', topic: 'Dental Materials', year: 'BDS Year 2', difficulty: 'Medium',
    question: 'Which component in amalgam alloy reduces gamma-2 phase formation?',
    options: ['Silver', 'Tin', 'Copper', 'Zinc'],
    correctAnswerIndex: 2,
    explanation: 'High copper alloys (>6%) eliminate or greatly reduce the weak and corrosion-prone gamma-2 phase (Sn8Hg).',
  },

  // Year 3
  {
    id: 'q6', topic: 'Oral Pathology', year: 'BDS Year 3', difficulty: 'Hard',
    question: 'A "cotton-wool" appearance on a skull radiograph is characteristic of which disease?',
    options: ['Fibrous dysplasia', 'Paget\'s disease of bone', 'Osteosarcoma', 'Cherubism'],
    correctAnswerIndex: 1,
    explanation: 'Paget\'s disease (osteitis deformans) typically presents with a cotton-wool radiopaque appearance in later stages due to irregular bone remodeling.',
  },
  {
    id: 'q7', topic: 'General Medicine', year: 'BDS Year 3', difficulty: 'Hard',
    question: 'A patient presents with a fasting blood glucose of 140 mg/dL and an HbA1c of 7.5%. What is the diagnosis?',
    options: ['Normal', 'Prediabetes', 'Diabetes Mellitus', 'Hypoglycemia'],
    correctAnswerIndex: 2,
    explanation: 'Diabetes is diagnosed when fasting blood glucose is ≥126 mg/dL or HbA1c is ≥6.5%.',
  },

  // Year 4
  {
    id: 'q8', topic: 'Endodontics', year: 'BDS Year 4', difficulty: 'Hard',
    question: 'Which of the following describes a tooth with irreversible pulpitis?',
    options: ['Lingering pain to cold stimulus', 'Pain that stops immediately when cold is removed', 'No response to thermal testing', 'Radiographic evidence of apical radiolucency only'],
    correctAnswerIndex: 0,
    explanation: 'Lingering, spontaneous, or referred pain often indicates irreversible pulpitis.',
  },
  {
    id: 'q9', topic: 'Periodontics', year: 'BDS Year 4', difficulty: 'Medium',
    question: 'The primary etiologic factor for periodontal disease is:',
    options: ['Calculus', 'Dental Plaque Biofilm', 'Trauma from occlusion', 'Smoking'],
    correctAnswerIndex: 1,
    explanation: 'While calculus and smoking are contributing risk factors, bacterial plaque biofilm is the primary etiologic agent initiating periodontal disease.',
  },
  {
    id: 'q10', topic: 'Oral Surgery', year: 'BDS Year 4', difficulty: 'Hard',
    question: 'Which nerve is most at risk of injury during the extraction of an impacted mandibular third molar?',
    options: ['Lingual nerve', 'Inferior alveolar nerve', 'Mental nerve', 'Buccal nerve'],
    correctAnswerIndex: 1,
    explanation: 'The roots of the mandibular third molar are often closely related to the inferior alveolar canal, putting the IAN at risk during extraction.',
  }
];
