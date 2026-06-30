// src/data/drugData.ts

export interface DrugInfo {
  id: string;
  name: string;
  category: string;
  indications: string[];
  dosage: string;
  sideEffects: string[];
  contraindications: string[];
}

export const DRUG_DATA: DrugInfo[] = [
  {
    id: 'd1',
    name: 'Amoxicillin',
    category: 'Antibiotic (Penicillin)',
    indications: ['Dental abscess', 'Periapical infection', 'Prophylaxis for infective endocarditis'],
    dosage: 'Adults: 500 mg every 8 hours for 5-7 days. Prophylaxis: 2g single dose 1 hr before procedure.',
    sideEffects: ['Nausea', 'Vomiting', 'Diarrhea', 'Rash'],
    contraindications: ['Penicillin allergy', 'History of anaphylaxis to beta-lactams'],
  },
  {
    id: 'd2',
    name: 'Ibuprofen',
    category: 'NSAID (Analgesic/Anti-inflammatory)',
    indications: ['Mild to moderate dental pain', 'Post-operative inflammation'],
    dosage: 'Adults: 400-600 mg every 6-8 hours. Max 3200 mg/day.',
    sideEffects: ['GI upset', 'Heartburn', 'Increased bleeding risk'],
    contraindications: ['Active peptic ulcer', 'History of GI bleeding', 'Severe renal impairment', 'Third trimester of pregnancy', 'NSAID hypersensitivity'],
  },
  {
    id: 'd3',
    name: 'Chlorhexidine Gluconate 0.12%',
    category: 'Antimicrobial Rinse',
    indications: ['Gingivitis', 'Periodontitis maintenance', 'Post-surgical healing'],
    dosage: 'Rinse with 15 mL for 30 seconds twice daily after brushing.',
    sideEffects: ['Tooth staining', 'Altered taste sensation', 'Increased calculus formation'],
    contraindications: ['Hypersensitivity to chlorhexidine'],
  }
];
