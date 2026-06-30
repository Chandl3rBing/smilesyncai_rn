// services/aiService.ts
// Gemini AI service for orthodontic insights

const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY || '';
const MODEL = 'gemini-1.5-flash';
const BASE_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`;

const isConfigured = (API_KEY as string) !== 'YOUR_GEMINI_API_KEY' && API_KEY.length > 0;

async function generate(prompt: string, fallback: string): Promise<string> {
  if (!isConfigured) {
    await new Promise(res => setTimeout(res, 800));
    return fallback;
  }
  try {
    const response = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    });
    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!text) return fallback;
    return text;
  } catch (e) {
    console.error('AiService error:', e);
    return fallback;
  }
}

export const AiService = {
  isConfigured,

  getSmileAnalysis: () =>
    generate(
      `You are an expert orthodontic AI assistant for the SmileSync app.
A patient has completed 82% of their orthodontic treatment and is in the "Alignment Phase".
Their smile score is 82/100 based on weekly progress photos.
Write a warm, encouraging 2-3 sentence analysis of their smile progress.
Be specific, professional, and motivating. No bullet points — flowing prose only.`,
      'Your smile is progressing beautifully! At 82% completion, your teeth alignment has improved significantly. Keep wearing your aligners consistently for optimal results.',
    ),

  getDailyTip: () =>
    generate(
      `You are an expert orthodontic AI assistant for the SmileSync app.
A patient is in the "Alignment Phase" of their orthodontic treatment with clear aligners.
Generate ONE specific, actionable daily care tip for today.
Be concise (2-3 sentences max), warm, and practical. No bullet points.`,
      'Clean your aligners with a soft-bristled brush and lukewarm water every morning — never hot water, as it can warp the plastic. After meals, rinse your mouth before reinserting aligners to prevent staining and bacteria buildup.',
    ),

  getTreatmentSummary: () =>
    generate(
      `You are an expert orthodontic AI assistant for the SmileSync app.
A patient details:
- Treatment stage: Alignment Phase
- Progress: 45% complete
- Smile score: 82/100
- Next appointment: June 28 (Orthodontic Review)
- Instructions: Wear elastics 22 hours/day, brush after every meal

Write a concise, friendly treatment summary (2-3 sentences) that highlights their progress
and what to focus on before the next appointment. No bullet points, flowing prose only.`,
      'You are making excellent progress at 45% through your treatment plan! Your smile score of 82 reflects consistent effort with your aligners. Before your June 28 review, focus on wearing your elastics for the full 22 hours daily.',
    ),
};
