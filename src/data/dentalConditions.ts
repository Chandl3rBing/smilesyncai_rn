// src/data/dentalConditions.ts

export interface DentalCondition {
  id: string;
  name: string;
  category: 'Disease' | 'Anatomy' | 'Procedure';
  shortDescription: string;
  causes: string[];
  symptoms: string[];
  treatments: string[];
}

export const DENTAL_CONDITIONS: DentalCondition[] = [
  {
    id: 'c1',
    name: 'Dental Caries (Cavities)',
    category: 'Disease',
    shortDescription: 'Permanently damaged areas in the hard surface of your teeth that develop into tiny openings or holes.',
    causes: ['Plaque formation', 'Frequent snacking', 'Sugary drinks', 'Inadequate brushing'],
    symptoms: ['Toothache', 'Tooth sensitivity', 'Visible holes or pits', 'Pain when eating sweet, hot or cold'],
    treatments: ['Fluoride treatments', 'Fillings', 'Crowns', 'Root canals', 'Tooth extractions'],
  },
  {
    id: 'c2',
    name: 'Gingivitis',
    category: 'Disease',
    shortDescription: 'A common and mild form of gum disease that causes irritation, redness and swelling (inflammation) of your gingiva.',
    causes: ['Poor oral hygiene', 'Plaque buildup on teeth'],
    symptoms: ['Swollen gums', 'Dark red gums', 'Bleeding easily when brushing', 'Bad breath'],
    treatments: ['Professional dental cleaning', 'Improved daily oral care', 'Antibacterial mouthwashes'],
  },
  {
    id: 'c3',
    name: 'Periodontitis',
    category: 'Disease',
    shortDescription: 'A serious gum infection that damages the soft tissue and destroys the bone that supports your teeth.',
    causes: ['Untreated gingivitis', 'Plaque hardening into tartar under gumline'],
    symptoms: ['Swollen, puffy gums', 'Purplish gums', 'Gums pulling away from teeth', 'Pus between teeth and gums', 'Loose teeth'],
    treatments: ['Scaling', 'Root planing', 'Antibiotics', 'Flap surgery', 'Bone grafts'],
  },
  {
    id: 'c4',
    name: 'Malocclusion (Misaligned Teeth)',
    category: 'Anatomy',
    shortDescription: 'Imperfect positioning of the teeth when the jaws are closed.',
    causes: ['Genetics', 'Childhood habits (thumb sucking)', 'Extra or lost teeth', 'Abnormally shaped teeth'],
    symptoms: ['Improper alignment of teeth', 'Alteration in appearance', 'Biting inner cheeks or tongue', 'Discomfort when chewing'],
    treatments: ['Braces', 'Clear aligners', 'Removal of teeth', 'Orthognathic surgery (jaw surgery)'],
  }
];
