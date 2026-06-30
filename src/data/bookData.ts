// src/data/bookData.ts

export type StudyYear = 'BDS Year 1' | 'BDS Year 2' | 'BDS Year 3' | 'BDS Year 4' | 'MDS';

export interface BookInfo {
  id: string;
  title: string;
  author: string;
  subject: string;
  year: StudyYear;
  coverColor: string;
}

export const BOOK_LIBRARY: BookInfo[] = [
  // BDS Year 1
  { id: 'b1', title: 'Human Anatomy', author: 'B.D. Chaurasia', subject: 'General Anatomy', year: 'BDS Year 1', coverColor: '#E0F2FE' },
  { id: 'b2', title: 'Textbook of Physiology', author: 'Guyton & Hall', subject: 'General Physiology', year: 'BDS Year 1', coverColor: '#FFEDD5' },
  { id: 'b3', title: 'Dental Anatomy, Physiology and Occlusion', author: 'Wheeler', subject: 'Dental Anatomy', year: 'BDS Year 1', coverColor: '#DCFCE7' },
  { id: 'b4', title: 'Textbook of Biochemistry', author: 'U. Satyanarayana', subject: 'Biochemistry', year: 'BDS Year 1', coverColor: '#FEE2E2' },
  
  // BDS Year 2
  { id: 'b5', title: 'Essentials of Medical Pharmacology', author: 'K.D. Tripathi', subject: 'Pharmacology', year: 'BDS Year 2', coverColor: '#E0E7FF' },
  { id: 'b6', title: 'Textbook of Pathology', author: 'Harsh Mohan', subject: 'General Pathology', year: 'BDS Year 2', coverColor: '#FCE7F3' },
  { id: 'b7', title: 'Textbook of Microbiology', author: 'Ananthnarayan', subject: 'Microbiology', year: 'BDS Year 2', coverColor: '#FEF3C7' },
  { id: 'b8', title: "Phillips' Science of Dental Materials", author: 'Kenneth J. Anusavice', subject: 'Dental Materials', year: 'BDS Year 2', coverColor: '#CCFBF1' },
  
  // BDS Year 3
  { id: 'b9', title: 'Davidson’s Principles and Practice of Medicine', author: 'Stanley Davidson', subject: 'General Medicine', year: 'BDS Year 3', coverColor: '#E0F2FE' },
  { id: 'b10', title: 'Bailey & Love’s Short Practice of Surgery', author: 'Bailey & Love', subject: 'General Surgery', year: 'BDS Year 3', coverColor: '#FFEDD5' },
  { id: 'b11', title: 'Shafer’s Textbook of Oral Pathology', author: 'R. Rajendran', subject: 'Oral Pathology', year: 'BDS Year 3', coverColor: '#F3E8FF' },
  
  // BDS Year 4
  { id: 'b12', title: 'Orthodontics: The Art and Science', author: 'S.I. Bhalajhi', subject: 'Orthodontics', year: 'BDS Year 4', coverColor: '#FEE2E2' },
  { id: 'b13', title: "Carranza's Clinical Periodontology", author: 'Michael G. Newman', subject: 'Periodontics', year: 'BDS Year 4', coverColor: '#DCFCE7' },
  { id: 'b14', title: 'Textbook of Oral and Maxillofacial Surgery', author: 'S.M. Balaji', subject: 'Oral Surgery', year: 'BDS Year 4', coverColor: '#FFEDD5' },
  { id: 'b15', title: 'Pediatric Dentistry', author: 'Shobha Tandon', subject: 'Pedodontics', year: 'BDS Year 4', coverColor: '#E0E7FF' },
  { id: 'b16', title: 'Sturdevant’s Art & Science of Operative Dentistry', author: 'Theodore Roberson', subject: 'Conservative Dentistry', year: 'BDS Year 4', coverColor: '#FCE7F3' },
  
  // MDS
  { id: 'b17', title: 'Contemporary Orthodontics', author: 'William R. Proffit', subject: 'Advanced Orthodontics', year: 'MDS', coverColor: '#E0F2FE' },
  { id: 'b18', title: 'Pathways of the Pulp', author: 'Stephen Cohen', subject: 'Endodontics', year: 'MDS', coverColor: '#FEF3C7' },
  { id: 'b19', title: 'Clinical Periodontology and Implant Dentistry', author: 'Jan Lindhe', subject: 'Advanced Periodontics', year: 'MDS', coverColor: '#CCFBF1' },
];
