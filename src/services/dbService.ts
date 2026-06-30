// src/services/dbService.ts

import { BOOK_LIBRARY, BookInfo } from '../data/bookData';
import { QUIZ_QUESTIONS, QuizQuestion } from '../data/quizQuestions';

/**
 * MOCK FIREBASE FIRESTORE SERVICE
 * This service mimics the asynchronous nature of a real Firebase backend.
 * Once the real Firebase project is connected, these functions can be swapped 
 * 1-to-1 with actual `firestore().collection(...)` calls.
 */

// Simulated Network Latency
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export interface LeaderboardUser {
  id: string;
  name: string;
  score: number;
  rank: number;
  avatarColor: string;
}

export interface ClinicalCase {
  id: string;
  title: string;
  patientInfo: string;
  symptoms: string;
  correctDiagnosis: string;
}

export const DbService = {
  // Books Collection
  async getBooksByYear(year: string): Promise<BookInfo[]> {
    await delay(600); // Simulate network fetch
    return BOOK_LIBRARY.filter(book => book.year === year);
  },

  // Quizzes Collection
  async getQuizzesByYear(year: string): Promise<QuizQuestion[]> {
    await delay(700);
    return QUIZ_QUESTIONS.filter(q => q.year === year);
  },

  // Leaderboard Collection
  async getGlobalLeaderboard(): Promise<LeaderboardUser[]> {
    await delay(800);
    return [
      { id: '1', name: 'Dr. Sarah Jenkins', score: 2450, rank: 1, avatarColor: '#FEE2E2' },
      { id: '2', name: 'You', score: 2120, rank: 2, avatarColor: '#DCFCE7' },
      { id: '3', name: 'Michael Chang', score: 1890, rank: 3, avatarColor: '#E0F2FE' },
      { id: '4', name: 'Aisha Patel', score: 1750, rank: 4, avatarColor: '#FCE7F3' },
    ];
  },

  // Clinical Cases Collection
  async getCaseOfTheDay(): Promise<ClinicalCase> {
    await delay(500);
    return {
      id: 'c1',
      title: 'Case #402 - Emergency',
      patientInfo: '32-year-old male, no known medical allergies.',
      symptoms: 'Patient presents with severe, spontaneous, lingering pain in the lower right quadrant. The pain wakes him up at night and is exacerbated by hot and cold stimuli. Radiograph shows a deep carious lesion on tooth 46 approaching the pulp chamber, with slight widening of the PDL space apically.',
      correctDiagnosis: 'Irreversible Pulpitis',
    };
  }
};
